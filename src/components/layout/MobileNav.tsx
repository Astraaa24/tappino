"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { useCart } from "@/context/CartContext";
import { TAPPINO_LOGO_OPT } from "@/data/socialMedia";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}

export function MobileNav({ open, onClose, links }: MobileNavProps) {
  const { openCart, itemCount } = useCart();

  const handleOrder = () => {
    onClose();
    openCart();
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] lg:hidden",
        open ? "pointer-events-auto" : "pointer-events-none"
      )}
      aria-hidden={!open}
    >
      <div
        className={cn(
          "absolute inset-0 bg-ink/80 transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      <nav
        className={cn(
          "absolute top-0 right-0 flex h-full w-full max-w-sm flex-col bg-ink px-8 py-24 transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full"
        )}
        aria-label="Mobile navigation"
        role="dialog"
        aria-modal="true"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center text-cream"
          aria-label="Close menu"
        >
          <span className="relative block h-5 w-5">
            <span className="absolute top-1/2 left-0 block h-px w-5 -translate-y-1/2 rotate-45 bg-cream" />
            <span className="absolute top-1/2 left-0 block h-px w-5 -translate-y-1/2 -rotate-45 bg-cream" />
          </span>
        </button>

        {/* Logo in mobile nav */}
        <div className="mb-8 flex items-center gap-3">
          <Image
            src={TAPPINO_LOGO_OPT}
            alt="Tappino logo"
            width={48}
            height={48}
            className="rounded-full object-contain ring-1 ring-cream/15"
            style={{ background: "rgba(245,240,232,0.05)" }}
          />
          <span className="font-display text-xl text-cream tracking-[0.1em] uppercase">
            Tappino
          </span>
        </div>

        <ul className="flex flex-col gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onClose}
                className="font-display text-3xl text-cream capitalize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleOrder}
          className="mt-auto flex w-full items-center justify-center gap-2 bg-burgundy py-4 font-sans text-xs tracking-[0.2em] text-cream uppercase"
        >
          Order Now
          {itemCount > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center bg-cream/20 px-1.5 text-[10px] tracking-normal">
              {itemCount}
            </span>
          )}
        </button>
      </nav>
    </div>
  );
}
