"use client";

import { useState } from "react";
import type { MenuProduct } from "@/data/menu";
import { formatPrice } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/cn";

interface ProductCardProps {
  product: MenuProduct;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    addItem(product, quantity);
    setQuantity(1);
  };

  return (
    <article
      className={cn(
        "group flex flex-col border border-espresso/10 bg-cream p-5 transition-colors hover:border-burgundy/30 sm:p-6",
        className
      )}
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl text-espresso sm:text-2xl">
            {product.name}
          </h3>
          {product.description && (
            <p className="mt-1 font-sans text-sm leading-relaxed text-espresso/60">
              {product.description}
            </p>
          )}
        </div>
        <span className="shrink-0 font-sans text-lg font-medium text-burgundy">
          {formatPrice(product.price)}
        </span>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <div
          className="flex items-center border border-espresso/15"
          role="group"
          aria-label={`Quantity for ${product.name}`}
        >
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-11 w-11 items-center justify-center font-sans text-lg text-espresso transition-colors hover:bg-espresso/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span
            className="flex h-11 w-11 items-center justify-center font-sans text-sm font-medium text-espresso"
            aria-live="polite"
            aria-label={`Quantity: ${quantity}`}
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="flex h-11 w-11 items-center justify-center font-sans text-lg text-espresso transition-colors hover:bg-espresso/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 bg-espresso px-4 py-3 font-sans text-xs font-medium tracking-[0.2em] text-cream uppercase transition-colors hover:bg-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
