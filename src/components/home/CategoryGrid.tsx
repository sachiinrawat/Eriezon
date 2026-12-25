import Link from "next/link";
import styles from "./CategoryGrid.module.scss";

const categories = [
  {
    id: "herbicide",
    name: "Herbicides",
    desc: "Effective weed control solutions for better crop yield.",
    bg: "/crops/wheat.jpg"
  },
  {
    id: "insecticides",
    name: "Insecticides",
    desc: "Advanced protection against a wide range of crop pests.",
    bg: "/farm-lands.png"
  },
  {
    id: "fungicide",
    name: "Fungicides",
    desc: "Prevent and cure fungal diseases in major crops.",
    bg: "/garden.png"
  },
  {
    id: "plant-growth-regulator",
    name: "Plant Growth Regulators",
    desc: "Enhance crop growth, flowering, and overall yield.",
    bg: "/green-grass.avif"
  },
  {
    id: "seed-treatment",
    name: "Seed Treatment",
    desc: "Early-stage seed protection for uniform germination and strong roots.",
    bg: "/crops/rice.jpg"
  },
  {
    id: "silicon-based-regulator",
    name: "Silicon Based Regulators",
    desc: "Super spreaders and boosters to maximize spray coverage and uptake.",
    bg: "/garden.png"
  },
];

export default function CategoryGrid() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.headingBlock}>
          <span className={styles.subTitle}>Our Portfolio</span>
          <h2 className={styles.heading}>Our Product Categories</h2>
          <div className={styles.devider} aria-hidden="true" />
        </div>
        <div className={styles.grid}>
          {categories.map((cat) => (
            <Link
              href={`/products?category=${cat.id}`}
              key={cat.id}
              className={styles.card}
            >
              <div className={styles.thumbStage}>
                <div
                  className={styles.bgImage}
                  style={{ backgroundImage: `url(${cat.bg})` }}
                />
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{cat.name}</h3>
                <p className={styles.cardDesc}>{cat.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}


