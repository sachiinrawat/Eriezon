import { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { allCropsQuery } from "@/sanity/lib/queries";
import PageHero from "@/components/common/PageHero";
import { FALLBACK_CROPS, getCropImageUrl } from "@/lib/cropData";
import { Crop } from "@/lib/types";
import CropSolutionsClient from "@/components/crop-solutions/CropSolutionsClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Crop Solutions | Eriezon Crop Science India",
  description:
    "Explore scientific crop protection schedules, pest diagnostics, and seasonal calendars for major Indian crops.",
};

async function getCrops(): Promise<Crop[]> {
  try {
    const crops = await client.fetch<Crop[]>(allCropsQuery);
    return crops && crops.length > 0 ? crops : (FALLBACK_CROPS as Crop[]);
  } catch {
    return FALLBACK_CROPS as Crop[];
  }
}

export default async function CropSolutionsPage() {
  const crops = await getCrops();
  const imageUrls = crops.map((crop) => getCropImageUrl(crop, 800, 560));

  return (
    <>
      <PageHero
        title="Crop Solutions"
        subtitle="Science-backed protection calendars and pest guides for Indian agriculture."
        videoUrl="/2.mp4"
      />
      <CropSolutionsClient crops={crops} imageUrls={imageUrls} />
    </>
  );
}
