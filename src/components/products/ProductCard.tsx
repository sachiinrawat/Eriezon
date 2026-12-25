import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import { urlFor } from "@/sanity/lib/image";
import { Product } from "@/lib/types";
import styles from "./ProductCard.module.scss";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.productImage
    ? urlFor(product.productImage).width(640).height(640).fit("crop").auto("format").url()
    : "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=640&auto=format&fit=crop";

  return (
    <Link href={`/products/${product.slug}`} className={styles.card}>
      {/* Full-bleed Product Image Stage */}
      <div className={styles.imageArea}>
        {product.category && (
          <span className={styles.catTag}>{product.category}</span>
        )}
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 600px) 88vw, (max-width: 1023px) 46vw, 380px"
          className={styles.productImg}
        />
      </div>

      {/* Bottom panel transforms to KarrasAgro #1f4e3d overlay on hover */}
      <div className={styles.capsule}>
        <div className={styles.capsuleInfo}>
          <h3 className={styles.title}>{product.name}</h3>
          <p className={styles.technical}>
            {product.activeIngredient || product.category || "Crop Protection"}
          </p>
        </div>
        <div className={styles.plusBtn} aria-hidden="true">
          <Plus size={16} strokeWidth={2.5} />
        </div>
      </div>
    </Link>
  );
}
