"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { MenuProduct } from "@/data/menu";
import { formatPrice } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/cn";
import { getProductImage } from "./MenuProductCard";

interface ProductDetailSheetProps {
  product: MenuProduct | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductDetailSheet({
  product,
  isOpen,
  onClose,
}: ProductDetailSheetProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Reset quantity on open/close
  useEffect(() => {
    if (!isOpen) setQuantity(1);
  }, [isOpen]);

  // ESC to close
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const handleAddToOrder = () => {
    if (!product) return;
    addItem(product, quantity);
    onClose();
  };

  if (!product) return null;

  const imageSrc = getProductImage(product.id);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[80] flex items-end sm:items-center sm:justify-center",
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      )}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        className={cn(
          "absolute inset-0 bg-ink/80 backdrop-blur-sm transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} details`}
        className={cn(
          // Mobile: bottom sheet (full width, slides up from bottom)
          "relative w-full max-h-[85vh] overflow-hidden bg-cream transition-transform duration-500 ease-out",
          // Desktop: centered modal-like card
          "sm:max-w-4xl sm:max-h-[90vh] sm:shadow-2xl",
          // Animation
          isOpen
            ? "translate-y-0 sm:scale-100 opacity-100"
            : "translate-y-full sm:translate-y-0 sm:scale-95 opacity-0"
        )}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center bg-ink/60 text-cream backdrop-blur-sm transition-colors hover:bg-ink/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
          aria-label="Close detail"
        >
          <span className="relative block h-5 w-5">
            <span className="absolute top-1/2 left-0 block h-px w-5 -translate-y-1/2 rotate-45 bg-current" />
            <span className="absolute top-1/2 left-0 block h-px w-5 -translate-y-1/2 -rotate-45 bg-current" />
          </span>
        </button>

        <div className="overflow-y-auto max-h-[inherit]">
          <div className="flex flex-col sm:flex-row">
            {/* Left: Image */}
            <div className="relative aspect-[4/3] w-full sm:aspect-[3/4] sm:w-1/2 lg:w-2/5 bg-espresso">
              <Image
                src={imageSrc}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-contain object-center p-6"
                priority
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Right: Details */}
            <div className="flex flex-1 flex-col p-8 sm:p-10 lg:p-12">
              {/* Category badge */}
              <span className="inline-flex self-start bg-burgundy/10 px-3 py-1 font-sans text-[10px] tracking-[0.3em] text-burgundy uppercase">
                {product.category === "specials"
                  ? "Tappino Special"
                  : product.category === "iced"
                  ? "Iced Coffee"
                  : "Hot Coffee"}
              </span>

              {/* Name */}
              <h2 className="mt-4 font-display text-4xl leading-tight text-espresso sm:text-5xl lg:text-6xl">
                {product.name}
              </h2>

              {/* Price */}
              <p className="mt-3 font-display text-3xl text-burgundy">
                {formatPrice(product.price)}
              </p>

              {/* Description */}
              {product.description && (
                <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-espresso/70 sm:text-lg">
                  {product.description}
                </p>
              )}

              {/* Spacer */}
              <div className="flex-1" />

              {/* Quantity + Add to Order */}
              <div className="mt-8 space-y-4">
                {/* Quantity selector */}
                <div className="flex items-center gap-4">
                  <label
                    htmlFor={`quantity-${product.id}`}
                    className="font-sans text-sm tracking-widest text-espresso/60 uppercase"
                  >
                    Quantity
                  </label>
                  <div
                    className="flex items-center border border-espresso/15"
                    role="group"
                    aria-label={`Quantity for ${product.name}`}
                  >
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-12 w-12 items-center justify-center font-sans text-xl text-espresso transition-colors hover:bg-espresso/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span
                      id={`quantity-${product.id}`}
                      className="flex h-12 w-12 items-center justify-center font-sans text-base font-medium text-espresso"
                      aria-live="polite"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="flex h-12 w-12 items-center justify-center font-sans text-xl text-espresso transition-colors hover:bg-espresso/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Subtotal */}
                <div className="flex items-center justify-between border-t border-espresso/10 pt-4">
                  <span className="font-sans text-sm tracking-widest text-espresso/60 uppercase">
                    Subtotal
                  </span>
                  <span className="font-display text-2xl text-espresso">
                    {formatPrice(product.price * quantity)}
                  </span>
                </div>

                {/* CTA */}
                <button
                  type="button"
                  onClick={handleAddToOrder}
                  className="w-full bg-burgundy py-4 font-sans text-xs font-medium tracking-[0.25em] text-cream uppercase transition-colors hover:bg-burgundy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2"
                >
                  Add {quantity} to Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
