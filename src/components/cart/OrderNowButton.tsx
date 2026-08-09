"use client";

import { cn } from "@/lib/cn";
import { useCart } from "@/context/CartContext";

interface OrderNowButtonProps {
  className?: string;
  variant?: "light" | "dark";
}

export function OrderNowButton({
  className,
  variant = "light",
}: OrderNowButtonProps) {
  const { openCart, itemCount } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-sans text-xs font-medium tracking-[0.2em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        variant === "light"
          ? "border border-cream/30 px-8 py-4 text-sm tracking-[0.25em] text-cream hover:border-cream hover:bg-cream/5 focus-visible:ring-cream focus-visible:ring-offset-ink"
          : "bg-burgundy px-6 py-3 text-cream hover:bg-burgundy-dark focus-visible:ring-burgundy",
        className
      )}
    >
      Order Now
      {itemCount > 0 && (
        <span className="inline-flex h-5 min-w-5 items-center justify-center bg-cream/20 px-1.5 text-[10px] tracking-normal">
          {itemCount}
        </span>
      )}
    </button>
  );
}
