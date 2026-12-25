"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/lib/types";
import ProductCard from "../products/ProductCard";
import styles from "./FeaturedProducts.module.scss";

interface FeaturedProductsProps {
  products: Product[];
}

export default function FeaturedProducts({ products = [] }: FeaturedProductsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollRafRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const items = products.slice(0, 12);
  const total = items.length;

  const getStepSize = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 360;
    const firstSlide = track.firstElementChild as HTMLElement | null;
    if (!firstSlide) return 360;
    const gap = parseFloat(window.getComputedStyle(track).gap || "24");
    return firstSlide.offsetWidth + gap;
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || total === 0) return;
      const wrapped = ((index % total) + total) % total;
      const step = getStepSize();
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const target = Math.min(wrapped * step, maxScroll);
      track.scrollTo({ left: target, behavior: "smooth" });
      setActiveIndex(wrapped);
    },
    [getStepSize, total]
  );

  // Sync active dot on manual swipe/scroll (rAF-throttled for 60fps smoothness)
  const handleScroll = useCallback(() => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const track = trackRef.current;
      if (!track || total === 0) return;
      const step = getStepSize();
      if (step <= 0) return;
      const idx = Math.round(track.scrollLeft / step);
      setActiveIndex(Math.max(0, Math.min(total - 1, idx)));
    });
  }, [getStepSize, total]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  // Smooth auto-scroll (pauses on hover/focus/reduced-motion)
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 4) return;
      if (track.scrollLeft >= maxScroll - 8) {
        track.scrollTo({ left: 0, behavior: "smooth" });
        setActiveIndex(0);
      } else {
        const nextIdx = activeIndex + 1;
        track.scrollBy({ left: getStepSize(), behavior: "smooth" });
        setActiveIndex(Math.min(total - 1, nextIdx));
      }
    }, 3600);

    return () => window.clearInterval(timer);
  }, [activeIndex, getStepSize, isPaused, total]);

  if (total === 0) return null;

  return (
    <section
      className={styles.section}
      aria-label="Featured products"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="container">
        <div className={styles.header}>
          <div className={styles.titleArea}>
            <span className={styles.badge}>Featured Products</span>
            <h2 className={styles.heading}>Featured products</h2>
            <div className={styles.devider} aria-hidden="true" />
          </div>

          <div className={styles.headerActions}>
            {total > 1 && (
              <div className={styles.navButtons}>
                <button
                  type="button"
                  className={styles.navBtn}
                  aria-label="Previous product"
                  onClick={() => scrollToIndex(activeIndex - 1)}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className={styles.navBtn}
                  aria-label="Next product"
                  onClick={() => scrollToIndex(activeIndex + 1)}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
            <Link href="/products" className={styles.viewAllBtn}>
              <span>View all products</span>
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>

      {/* Full-bleed edge-peeking carousel track matching KarrasAgro container-stage */}
      <div className={styles.stageWrapper}>
        <div
          ref={trackRef}
          className={styles.track}
          onScroll={handleScroll}
        >
          {items.map((product) => (
            <div key={product._id} className={styles.slide}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* KarrasAgro hollow ring pagination dots */}
      {total > 1 && (
        <div className={styles.pagination} role="tablist" aria-label="Product slides">
          {items.map((product, idx) => (
            <button
              key={product._id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Show ${product.name}`}
              className={`${styles.bullet} ${idx === activeIndex ? styles.bulletActive : ""}`}
              onClick={() => scrollToIndex(idx)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
