import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { allProductsQuery, allCropsQuery } from "@/sanity/lib/queries";
import { FALLBACK_CROPS } from "@/lib/cropData";

const BASE_URL = "https://www.eriezon.in";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/products",
    "/crop-solutions",
    "/distributorship",
    "/distributorship/apply",
    "/contact",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/products" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/products" ? 0.9 : 0.8,
  }));

  let productRoutes: MetadataRoute.Sitemap = [];
  let cropRoutes: MetadataRoute.Sitemap = [];

  try {
    const products = await client.fetch<{ slug: string }[]>(allProductsQuery);
    productRoutes = (products || [])
      .filter((p) => p?.slug)
      .map((p) => ({
        url: `${BASE_URL}/products/${p.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      }));
  } catch {
    productRoutes = [];
  }

  try {
    const crops = await client.fetch<{ slug: string }[]>(allCropsQuery);
    const list = crops && crops.length > 0 ? crops : FALLBACK_CROPS;
    cropRoutes = list
      .filter((c) => c?.slug)
      .map((c) => ({
        url: `${BASE_URL}/crop-solutions/${c.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      }));
  } catch {
    cropRoutes = FALLBACK_CROPS.map((c) => ({
      url: `${BASE_URL}/crop-solutions/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    }));
  }

  return [...staticRoutes, ...productRoutes, ...cropRoutes];
}
