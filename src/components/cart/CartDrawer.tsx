"use client";

import { useEffect, useRef } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/menu";
import { buildWhatsAppOrderUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/cn";

export function CartDrawer() {
  const {
    items,
    total,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, closeCart]);

  const whatsappUrl = buildWhatsAppOrderUrl(items, siteConfig.whatsappNumber);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[70]",
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      )}
      aria-hidden={!isOpen}
    >
      <div
        className={cn(
          "absolute inset-0 bg-ink/70 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0"
        )}
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={cn(
          "absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-espresso/10 px-6 py-5">
          <h2 className="font-display text-2xl text-espresso">Your Order</h2>
          <button
            type="button"
            onClick={closeCart}
            className="flex h-11 w-11 items-center justify-center text-espresso transition-colors hover:text-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            aria-label="Close cart"
          >
            <span className="relative block h-5 w-5">
              <span className="absolute top-1/2 left-0 block h-px w-5 -translate-y-1/2 rotate-45 bg-current" />
              <span className="absolute top-1/2 left-0 block h-px w-5 -translate-y-1/2 -rotate-45 bg-current" />
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-xl text-espresso/60">
                Your cart is empty
              </p>
              <p className="mt-2 font-sans text-sm text-espresso/50">
                Browse the menu and add your favorites.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-6 border border-espresso/20 px-6 py-3 font-sans text-xs tracking-[0.2em] text-espresso uppercase transition-colors hover:border-espresso hover:bg-espresso hover:text-cream"
              >
                Explore Menu
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.product.id}
                  className="flex gap-4 border-b border-espresso/10 pb-4"
                >
                  <div className="flex-1">
                    <h3 className="font-display text-lg text-espresso">
                      {item.product.name}
                    </h3>
                    <p className="font-sans text-sm text-espresso/60">
                      {formatPrice(item.product.price)} each
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <span className="font-sans text-sm font-medium text-burgundy">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>

                    <div className="flex items-center border border-espresso/15">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="flex h-9 w-9 items-center justify-center text-espresso hover:bg-espresso/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                        aria-label={`Decrease ${item.product.name} quantity`}
                      >
                        −
                      </button>
                      <span className="flex h-9 w-9 items-center justify-center font-sans text-sm text-espresso">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="flex h-9 w-9 items-center justify-center text-espresso hover:bg-espresso/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                        aria-label={`Increase ${item.product.name} quantity`}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.product.id)}
                      className="font-sans text-xs text-espresso/40 underline-offset-2 hover:text-burgundy hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-espresso/10 px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-sans text-sm tracking-widest text-espresso/60 uppercase">
                Total
              </span>
              <span className="font-display text-2xl text-espresso">
                {formatPrice(total)}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center bg-burgundy py-4 font-sans text-xs tracking-[0.2em] text-cream uppercase transition-colors hover:bg-burgundy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2"
            >
              Order via WhatsApp
            </a>

            <button
              type="button"
              onClick={clearCart}
              className="mt-3 w-full py-2 font-sans text-xs text-espresso/40 transition-colors hover:text-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            >
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
