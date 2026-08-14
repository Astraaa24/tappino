"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { useCart } from "@/context/CartContext";
import { MobileNav } from "./MobileNav";
import { TAPPINO_LOGO_OPT } from "@/data/socialMedia";

const navLinks = [
  { href: "#home",    label: "Home" },
  { href: "#menu",    label: "Menu" },
  { href: "#about",   label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#find-us", label: "Find Us" },
];

export function Header() {
  const { openCart, itemCount } = useCart();
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prevCount, setPrevCount]   = useState(itemCount);
  const [bump, setBump]             = useState(false);
  const badgeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Spring-bump the badge when item count increases
  useEffect(() => {
    if (itemCount > prevCount) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 500);
      setPrevCount(itemCount);
      return () => clearTimeout(t);
    }
    setPrevCount(itemCount);
  }, [itemCount, prevCount]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled || mobileOpen
            ? "bg-ink/90 backdrop-blur-md shadow-[0_1px_0_rgba(245,240,232,0.06)]"
            : "bg-transparent",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between transition-all duration-500",
            "px-5 sm:px-8 lg:px-10",
            scrolled ? "py-3" : "py-5",
          )}
        >
          {/* Logo — real Cloudinary image, shrinks on scroll */}
          <Link
            href="#home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream shrink-0"
            aria-label="Tappino home"
          >
            <Image
              src={TAPPINO_LOGO_OPT}
              alt="Tappino logo"
              width={scrolled ? 44 : 54}
              height={scrolled ? 44 : 54}
              className={cn(
                "rounded-full object-contain transition-all duration-500",
                "ring-1 ring-cream/10",
                // On dark bg the logo light bg blends gently
                "mix-blend-normal",
              )}
              priority
              style={{
                background: "rgba(245,240,232,0.06)",
              }}
            />
          </Link>

          {/* Desktop nav */}
          <nav
            className={cn(
              "hidden items-center gap-8 lg:flex transition-opacity duration-300",
              scrolled ? "opacity-100" : "opacity-90",
            )}
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative font-sans text-xs tracking-[0.25em] text-cream/75 uppercase transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
              >
                {link.label}
                {/* Underline grow on hover */}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-burgundy transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openCart}
              className={cn(
                "relative hidden font-sans text-xs tracking-[0.2em] text-cream uppercase transition-colors hover:text-burgundy-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream sm:inline-flex sm:items-center sm:gap-2",
                scrolled && "border border-cream/20 px-4 py-2 hover:border-cream/50 hover:bg-cream/5",
              )}
              style={{ transition: "padding 0.4s, border 0.4s" }}
              aria-label={`Open cart${itemCount > 0 ? `, ${itemCount} items` : ""}`}
            >
              Order Now
              {itemCount > 0 && (
                <span
                  ref={badgeRef}
                  className={cn(
                    "inline-flex h-5 min-w-5 items-center justify-center bg-burgundy px-1.5 text-[10px] font-medium tracking-normal text-cream",
                    bump && "badge-bump",
                  )}
                  key={itemCount}
                >
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-11 w-11 items-center justify-center text-cream lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <span className="flex flex-col gap-[5px]">
                <span
                  className="block h-px bg-cream transition-all duration-300"
                  style={{ width: 22 }}
                />
                <span
                  className="block h-px bg-cream transition-all duration-300"
                  style={{ width: 14, marginLeft: "auto" }}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
      />
    </>
  );
}
