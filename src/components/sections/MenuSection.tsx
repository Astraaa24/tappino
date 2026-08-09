"use client";

import { useState } from "react";
import { menuCategories, type MenuProduct } from "@/data/menu";
import { CategoryTrack } from "@/components/menu/CategoryTrack";
import { ProductDetailSheet } from "@/components/menu/ProductDetailSheet";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const TAB_LABELS: Record<string, string> = {
  specials: "Tappino Specials",
  iced:     "Iced Coffee",
  hot:      "Hot Coffee",
};

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<string>("specials");
  const [detailProduct, setDetailProduct]   = useState<MenuProduct | null>(null);
  const [sheetOpen, setSheetOpen]           = useState(false);

  const currentCategory = menuCategories.find((c) => c.id === activeCategory)!;

  const handleOpenDetail = (product: MenuProduct) => {
    setDetailProduct(product);
    setSheetOpen(true);
  };

  return (
    <>
      <section
        id="menu"
        className="bg-ink py-20 sm:py-28"
        aria-labelledby="menu-heading"
      >
        {/* ── Header ── */}
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal variant="fade-up">
            <p className="font-sans text-[10px] tracking-[0.45em] text-burgundy uppercase">
              01 — Menu
            </p>
          </Reveal>
          <Reveal variant="clip-up" delay={80}>
            <h2
              id="menu-heading"
              className="mt-4 font-display text-[clamp(2.5rem,8vw,5rem)] leading-[0.95] tracking-[0.03em] text-cream uppercase"
            >
              Crafted to Order
            </h2>
          </Reveal>
          <Reveal variant="fade-up" delay={160}>
            <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-beige/55">
              Every cup made fresh. Pick your vibe.
            </p>
          </Reveal>

          {/* ── Category tabs ── */}
          <Reveal variant="fade-up" delay={220}>
            <div
              className="mt-10 flex gap-0 border-b border-cream/10"
              role="tablist"
              aria-label="Menu categories"
            >
              {menuCategories.map((cat) => {
                const isActive = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`panel-${cat.id}`}
                    onClick={() => setActiveCategory(cat.id)}
                    className={cn(
                      "relative pb-4 pr-6 font-sans text-xs tracking-[0.2em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy",
                      isActive ? "text-cream" : "text-cream/35 hover:text-cream/60",
                    )}
                  >
                    {TAB_LABELS[cat.id]}
                    {/* Active underline */}
                    <span
                      className="absolute inset-x-0 bottom-0 h-px transition-all duration-300"
                      style={{ background: isActive ? "var(--burgundy)" : "transparent" }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* ── Product track ── */}
        <div
          id={`panel-${currentCategory.id}`}
          role="tabpanel"
          aria-label={TAB_LABELS[activeCategory]}
          className="mt-10"
        >
          <CategoryTrack
            products={currentCategory.products}
            onOpenDetail={handleOpenDetail}
          />
        </div>

        {/* ── Category count ── */}
        <div className="mx-auto mt-6 max-w-7xl px-5 sm:px-8 lg:px-10">
          <p className="font-sans text-[10px] tracking-[0.3em] text-cream/25 uppercase">
            {currentCategory.products.length} drinks in this category
          </p>
        </div>
      </section>

      {/* Product detail sheet */}
      <ProductDetailSheet
        product={detailProduct}
        isOpen={sheetOpen}
        onClose={() => setSheetOpen(false)}
      />
    </>
  );
}
