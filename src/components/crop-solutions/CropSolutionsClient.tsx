"use client";

import Link from "next/link";
import Image from "next/image";
import { Crop } from "@/lib/types";
import { useRevealObserver } from "@/lib/useRevealObserver";
import styles from "./CropSolutionsClient.module.scss";

interface Props {
  crops: Crop[];
  imageUrls: string[];
}

export default function CropSolutionsClient({ crops, imageUrls }: Props) {
  const addFade = useRevealObserver(styles.visible);

  return (
    <>
      {/* Intro */}
      <div className={`container ${styles.intro} ${styles.fadeUp}`} ref={addFade}>
        <h2>Select Your Crop</h2>
        <p>
          Click any crop to view its full seasonal protection calendar, common
          pest diagnostics, and Eriezon-recommended product solutions.
        </p>
      </div>

      {/* Alternating rows */}
      <section className={`container ${styles.cropList}`}>
        {crops.map((crop: Crop, index: number) => {
          const reversed = index % 2 !== 0;
          return (
            <div
              key={crop._id}
              className={`${styles.cropRow} ${reversed ? styles.reversed : ""} ${styles.fadeUp}`}
              ref={addFade}
              style={{ transitionDelay: `${Math.min(index * 0.05, 0.2)}s` }}
            >
              {/* Image pane */}
              <div className={styles.imagePane}>
                <span className={styles.indexBadge}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Image
                  src={imageUrls[index]}
                  alt={crop.name}
                  width={800}
                  height={560}
                  sizes="(max-width: 768px) 100vw, 42vw"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                  priority={index < 2}
                />
              </div>

              {/* Content pane */}
              <div className={styles.contentPane}>
                <div className={styles.accent} />
                <h3 className={styles.cropName}>{crop.name}</h3>
                {crop.scientificName && (
                  <p className={styles.scientificName}>{crop.scientificName}</p>
                )}
                <p className={styles.description}>
                  {crop.description ||
                    "Complete protection guide, seasonal calendar and recommended Eriezon products."}
                </p>

                {crop.commonPests && crop.commonPests.length > 0 && (
                  <div className={styles.pestTags}>
                    {crop.commonPests.slice(0, 3).map((pest, i) => (
                      <span key={i} className={styles.tag}>
                        {pest.name}
                      </span>
                    ))}
                  </div>
                )}

                <Link
                  href={`/crop-solutions/${crop.slug}`}
                  className={styles.viewLink}
                >
                  View Crop Schedule
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
