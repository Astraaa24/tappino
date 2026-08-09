"use client";

import { useRef, useState, useCallback } from "react";
import type { MenuProduct } from "@/data/menu";
import { MenuProductCard } from "./MenuProductCard";
import { cn } from "@/lib/cn";

interface CategoryTrackProps {
  products: MenuProduct[];
  onOpenDetail: (product: MenuProduct) => void;
}

export function CategoryTrack({ products, onOpenDetail }: CategoryTrackProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft,  setCanScrollLeft]  = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -el.clientWidth * 0.75 : el.clientWidth * 0.75, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {/* Fade edges */}
      <div
        className={cn(
          "pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent transition-opacity duration-300",
          canScrollLeft ? "opacity-100" : "opacity-0",
        )}
        aria-hidden="true"
      />
      <div
        className={cn(
          "pointer-events-none absolute top-0 bottom-0 right-0 z-10 w-28 bg-gradient-to-l from-ink to-transparent transition-opacity duration-300",
          canScrollRight ? "opacity-100" : "opacity-0",
        )}
        aria-hidden="true"
      />

      {/* Arrow buttons — desktop only */}
      {canScrollLeft && (
        <button
          type="button"
          onClick={() => scroll("left")}
          className="absolute top-1/2 left-3 z-20 hidden -translate-y-1/2 h-10 w-10 items-center justify-center border border-cream/20 bg-ink/80 text-cream backdrop-blur-sm transition-colors hover:bg-cream/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy lg:flex"
          aria-label="Scroll left"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
      {canScrollRight && (
        <button
          type="button"
          onClick={() => scroll("right")}
          className="absolute top-1/2 right-3 z-20 hidden -translate-y-1/2 h-10 w-10 items-center justify-center border border-cream/20 bg-ink/80 text-cream backdrop-blur-sm transition-colors hover:bg-cream/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy lg:flex"
          aria-label="Scroll right"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      {/* Scrollable track */}
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="menu-track flex gap-4 overflow-x-auto px-5 pb-4 sm:gap-5 sm:px-8 lg:px-10"
        role="list"
      >
        <div className="hidden shrink-0 lg:block lg:w-2" aria-hidden="true" />
        {products.map((product, i) => (
          <div key={product.id} role="listitem">
            <MenuProductCard product={product} index={i} onOpenDetail={onOpenDetail} />
          </div>
        ))}
        <div className="w-5 shrink-0 sm:w-8 lg:w-10" aria-hidden="true" />
      </div>
    </div>
  );
}
