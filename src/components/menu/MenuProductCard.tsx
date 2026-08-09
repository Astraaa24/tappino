"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { MenuProduct } from "@/data/menu";
import { formatPrice } from "@/data/menu";
import { cn } from "@/lib/cn";

// Map product ids to their actual product images
const PRODUCT_IMAGE_MAP: Record<string, string> = {
  ccc:             "/images/product-ccc.jpg",
  "cc-crush":      "/images/product-cc-crush.jpg",
  "cc-special":    "/images/product-cc-special.jpg",
  "iced-vanilla":  "/images/product-iced-vanilla.jpg",
  "iced-caramel":  "/images/product-iced-caramel.jpg",
  "iced-black":    "/images/product-iced-black.jpg",
  "iced-mocha":    "/images/product-iced-mocha.jpg",
  "hot-black":     "/images/product-hot-black.jpg",
  "filter-coffee": "/images/product-filter-coffee.jpg",
  "hot-vanilla":   "/images/product-hot-vanilla.jpg",
  "hot-caramel":   "/images/product-hot-caramel.jpg",
};

export function getProductImage(id: string): string {
  return PRODUCT_IMAGE_MAP[id] ?? "/images/gallery-1.jpg";
}

interface MenuProductCardProps {
  product: MenuProduct;
  index: number;
  onOpenDetail: (product: MenuProduct) => void;
}

export function MenuProductCard({
  product,
  index,
  onOpenDetail,
}: MenuProductCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  // Subtle cursor-tracking tilt on desktop
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = ((e.clientX - cx) / rect.width) * 6; // max ±6deg
    const dy = ((e.clientY - cy) / rect.height) * -5;
    setTilt({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  const imageSrc = getProductImage(product.id);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onOpenDetail(product)}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      aria-label={`View ${product.name} — ${formatPrice(product.price)}`}
      className={cn(
        // Base: rigid card sizing for the horizontal track
        "group relative flex-shrink-0 overflow-hidden text-left",
        // Mobile: full width card in the swipe track
        "w-[76vw] max-w-[340px]",
        // Desktop: fixed width
        "sm:w-72 lg:w-80",
        // Focus
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        "transition-shadow duration-300",
        hovered && "shadow-[0_24px_64px_-8px_rgba(13,11,10,0.5)]"
      )}
      style={{
        transform: hovered
          ? `perspective(800px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) translateY(-4px)`
          : "perspective(800px) rotateY(0deg) rotateX(0deg) translateY(0px)",
        transition: "transform 0.2s ease-out, box-shadow 0.3s ease",
      }}
    >
      {/* Image */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-espresso/90">
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 76vw, (max-width: 1024px) 288px, 320px"
          className={cn(
            "object-contain object-center p-4 transition-transform duration-700 ease-out",
            hovered && "scale-[1.06]"
          )}
        />

        {/* Dark vignette — always */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent"
          aria-hidden="true"
        />

        {/* Hover overlay */}
        <div
          className={cn(
            "absolute inset-0 bg-ink/20 transition-opacity duration-300",
            hovered ? "opacity-0" : "opacity-100"
          )}
          aria-hidden="true"
        />

        {/* Index label top-left */}
        <span
          className="absolute top-4 left-4 font-sans text-[10px] tracking-[0.3em] text-cream/50 uppercase"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Price — becomes prominent on hover */}
        <span
          className={cn(
            "absolute top-4 right-4 font-display transition-all duration-300",
            hovered
              ? "text-2xl text-cream"
              : "text-base text-cream/60"
          )}
        >
          {formatPrice(product.price)}
        </span>

        {/* Bottom text block */}
        <div className="absolute inset-x-0 bottom-0 p-5">
          {/* Name */}
          <h3
            className={cn(
              "font-display leading-tight transition-transform duration-300",
              hovered
                ? "-translate-y-10 text-2xl text-cream"
                : "translate-y-0 text-xl text-cream"
            )}
          >
            {product.name}
          </h3>

          {/* Description — slides up on hover */}
          <p
            className={cn(
              "mt-1 font-sans text-xs leading-relaxed text-cream/70 transition-all duration-300",
              hovered
                ? "max-h-12 translate-y-0 opacity-100"
                : "max-h-0 translate-y-2 opacity-0"
            )}
            aria-hidden={!hovered}
          >
            {product.description}
          </p>

          {/* ADD TO ORDER CTA */}
          <div
            className={cn(
              "mt-3 transition-all duration-300",
              hovered
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            )}
            aria-hidden={!hovered}
          >
            <span className="inline-flex items-center gap-2 bg-burgundy px-4 py-2.5 font-sans text-[10px] tracking-[0.25em] text-cream uppercase">
              View &amp; Order
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 6h8M7 3l3 3-3 3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
