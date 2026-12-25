import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createClient } from "next-sanity";

const ROOT_DIR = process.cwd();
const args = process.argv.slice(2);
const DRY_RUN = args.includes("--dry-run");
const ALLOW_UPDATE = args.includes("--update");
const fileArg = args.find((arg) => !arg.startsWith("--")) || "products-import.json";
const INPUT_PATH = path.resolve(ROOT_DIR, fileArg);

function loadEnvFile(envPath) {
  const env = {};
  if (!fs.existsSync(envPath)) return env;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const eqIndex = trimmed.indexOf("=");
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^['"]|['"]$/g, "");
    env[key] = val;
  }
  return env;
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function randomKey() {
  return crypto.randomBytes(6).toString("hex");
}

function resolveFile(filePath) {
  if (!filePath || !String(filePath).trim()) return null;
  const resolved = path.resolve(ROOT_DIR, String(filePath).trim());
  if (!fs.existsSync(resolved)) {
    throw new Error(`File not found: ${filePath} (resolved to ${resolved})`);
  }
  return resolved;
}

async function main() {
  const env = { ...loadEnvFile(path.join(ROOT_DIR, ".env.local")), ...process.env };
  const projectId = env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = env.NEXT_PUBLIC_SANITY_DATASET;
  const token = env.SANITY_API_WRITE_TOKEN;

  if (!projectId || !dataset) {
    throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID or NEXT_PUBLIC_SANITY_DATASET in .env.local");
  }
  if (!token && !DRY_RUN) {
    throw new Error("Missing SANITY_API_WRITE_TOKEN in .env.local");
  }
  if (!fs.existsSync(INPUT_PATH)) {
    throw new Error(`Import file not found: ${INPUT_PATH}`);
  }

  const raw = JSON.parse(fs.readFileSync(INPUT_PATH, "utf8"));
  const items = Array.isArray(raw) ? raw : raw.products;
  if (!Array.isArray(items)) {
    throw new Error(`Expected "products" array in ${fileArg}`);
  }

  const activeItems = items.filter((item) => !item?._skip);
  console.log(`Loaded ${items.length} entries (${activeItems.length} active, ${items.length - activeItems.length} skipped via _skip).`);
  if (DRY_RUN) console.log("Mode: DRY RUN (no changes will be written to Sanity)\n");
  else console.log(`Mode: LIVE UPLOAD (existing slugs: ${ALLOW_UPDATE ? "UPDATE" : "SKIP"})\n`);

  if (activeItems.length === 0) {
    console.log("Nothing to import. Remove \"_skip\": true on products you want to upload.");
    return;
  }

  const client = createClient({
    projectId,
    dataset,
    token: token || undefined,
    apiVersion: "2024-05-01",
    useCdn: false,
  });

  const existingCategories = await client.fetch(
    '*[_type == "category"]{ _id, title, "slug": slug.current }'
  );
  const existingProducts = await client.fetch(
    '*[_type == "product"]{ _id, name, "slug": slug.current }'
  );

  const categoryMap = new Map();
  for (const cat of existingCategories) {
    if (cat.title) categoryMap.set(cat.title.toLowerCase().trim(), cat);
    if (cat.slug) categoryMap.set(cat.slug.toLowerCase().trim(), cat);
  }

  const productBySlug = new Map();
  for (const prod of existingProducts) {
    if (prod.slug && !prod._id.startsWith("drafts.")) {
      productBySlug.set(prod.slug.toLowerCase().trim(), prod);
    }
  }

  let created = 0;
  let updated = 0;
  let skipped = 0;
  let failed = 0;

  for (const [idx, item] of activeItems.entries()) {
    const label = `[${idx + 1}/${activeItems.length}] ${item?.name || "(unnamed)"}`;
    try {
      if (!item?.name?.trim()) throw new Error("Missing required field: name");
      if (!item?.category?.trim()) throw new Error("Missing required field: category");

      const slug = slugify(item.slug || item.name);
      if (!slug) throw new Error("Could not generate a valid slug");

      const imageFile = resolveFile(item.imagePath);
      const brochureFile = resolveFile(item.brochurePath);

      const existing = productBySlug.get(slug);
      if (existing && !ALLOW_UPDATE) {
        console.log(`SKIP    ${label} — slug "${slug}" already exists (${existing._id}). Use --update to overwrite.`);
        skipped++;
        continue;
      }

      const catKey = item.category.toLowerCase().trim();
      const catSlug = slugify(item.category);
      let categoryDoc = categoryMap.get(catKey) || categoryMap.get(catSlug);

      if (!categoryDoc) {
        if (DRY_RUN) {
          console.log(`DRY-CAT ${label} — would create category "${item.category.trim()}" (${catSlug})`);
          categoryDoc = { _id: `dry-cat-${catSlug}`, title: item.category.trim(), slug: catSlug };
        } else {
          categoryDoc = await client.create({
            _type: "category",
            title: item.category.trim(),
            slug: { _type: "slug", current: catSlug },
          });
          console.log(`CAT     Created category "${categoryDoc.title}" (${categoryDoc._id})`);
        }
        categoryMap.set(catKey, categoryDoc);
        categoryMap.set(catSlug, categoryDoc);
      }

      if (DRY_RUN) {
        const action = existing ? "WOULD UPDATE" : "WOULD CREATE";
        console.log(
          `${action} ${label} | slug: ${slug} | category: ${categoryDoc.title} | image: ${imageFile ? path.relative(ROOT_DIR, imageFile) : "none"} | brochure: ${brochureFile ? path.relative(ROOT_DIR, brochureFile) : "none"}`
        );
        if (existing) updated++;
        else created++;
        continue;
      }

      const doc = {
        _type: "product",
        name: item.name.trim(),
        slug: { _type: "slug", current: slug },
        category: { _type: "reference", _ref: categoryDoc._id },
      };

      if (item.description !== undefined && item.description !== "") {
        doc.description = String(item.description);
      }
      if (item.activeIngredient !== undefined && item.activeIngredient !== "") {
        doc.activeIngredient = String(item.activeIngredient);
      }
      if (item.modeOfAction !== undefined && item.modeOfAction !== "") {
        doc.modeOfAction = String(item.modeOfAction);
      }
      if (Array.isArray(item.packSizes)) {
        doc.packSizes = item.packSizes.map((s) => String(s).trim()).filter(Boolean);
      }
      if (Array.isArray(item.dosageTable)) {
        doc.dosageTable = item.dosageTable.map((row) => ({
          _key: randomKey(),
          _type: "object",
          crop: String(row?.crop || ""),
          pest: String(row?.pest || ""),
          dosage: String(row?.dosage || ""),
          water: String(row?.water || ""),
        }));
      }

      if (imageFile) {
        const imageAsset = await client.assets.upload(
          "image",
          fs.createReadStream(imageFile),
          { filename: path.basename(imageFile) }
        );
        doc.productImage = {
          _type: "image",
          asset: { _type: "reference", _ref: imageAsset._id },
        };
      }

      if (brochureFile) {
        const fileAsset = await client.assets.upload(
          "file",
          fs.createReadStream(brochureFile),
          { filename: path.basename(brochureFile) }
        );
        doc.brochure = {
          _type: "file",
          asset: { _type: "reference", _ref: fileAsset._id },
        };
      }

      if (existing) {
        await client.patch(existing._id).set(doc).commit();
        console.log(`UPDATE  ${label} (${existing._id})`);
        updated++;
      } else {
        const result = await client.create(doc);
        productBySlug.set(slug, { _id: result._id, name: doc.name, slug });
        console.log(`CREATE  ${label} (${result._id})`);
        created++;
      }
    } catch (err) {
      console.error(`ERROR   ${label} — ${err.message}`);
      failed++;
    }
  }

  console.log(`\nDone. Created: ${created}, Updated: ${updated}, Skipped: ${skipped}, Failed: ${failed}`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error("Fatal error:", err.message);
  process.exit(1);
});
