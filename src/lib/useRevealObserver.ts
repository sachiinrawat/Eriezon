"use client";

import { useEffect, useRef, useCallback } from "react";

/**
 * Lightweight IntersectionObserver hook for one-shot scroll-reveal animations.
 * Replaces scroll event listeners that trigger layout thrashing.
 */
export function useRevealObserver(visibleClass: string) {
  const refs = useRef<(Element | null)[]>([]);

  const addRef = useCallback((el: Element | null) => {
    if (el && !refs.current.includes(el)) {
      refs.current.push(el);
    }
  }, []);

  useEffect(() => {
    const elements = refs.current.filter(Boolean) as Element[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add(visibleClass);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visibleClass]);

  return addRef;
}
