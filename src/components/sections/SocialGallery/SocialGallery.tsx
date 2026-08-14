"use client";

import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { useStaggerReveal } from "@/lib/scroll";
import { siteConfig } from "@/lib/config";
import { socialMediaAssets } from "@/data/socialMedia";
import { FeaturedReel } from "./FeaturedReel";
import { SocialMediaCard } from "./SocialMediaCard";

// Pull featured and supporting assets from data config
const featuredAsset = socialMediaAssets.find(
  (a) => a.featured && a.type === "video"
) as Extract<(typeof socialMediaAssets)[0], { type: "video" }>;

// All non-featured assets in order (6 total)
const supportingAssets = socialMediaAssets.filter((a) => !a.featured);

// Split supporting into: top row (2 right), bottom row (remaining)
// Desktop: [ featured left ] [ col2 ] [ col3 ]
//          [ featured left ] [ col2 ] [ col3 ]
//                            [ bottom cards... ]
const topRowAssets = supportingAssets.slice(0, 4); // 2 rows × 2 cols on the right
const bottomRowAssets = supportingAssets.slice(4);  // 2 more cards in bottom row

export function SocialGallery() {
  const { ref: topRef, visibleCount: topVisible } = useStaggerReveal(
    topRowAssets.length,
    80,
    0.06,
    "0px 0px -30px 0px"
  );
  const { ref: bottomRef, visibleCount: bottomVisible } = useStaggerReveal(
    bottomRowAssets.length,
    80,
    0.06,
    "0px 0px -30px 0px"
  );

  return (
    <section
      id="instagram"
      className="bg-espresso py-20 sm:py-28 overflow-hidden"
      aria-labelledby="instagram-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* ── Section header ── */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end mb-12 sm:mb-16">
          <div>
            <Reveal variant="fade-up" delay={0}>
              <p className="font-sans text-xs tracking-[0.35em] text-beige/45 uppercase">
                06 — From Our Instagram
              </p>
            </Reveal>

            <Reveal variant="clip-up" delay={80}>
              <h2
                id="instagram-heading"
                className="mt-4 font-display text-4xl text-cream sm:text-5xl lg:text-6xl"
              >
                From Our{" "}
                <span className="italic text-burgundy-light">Instagram</span>
              </h2>
            </Reveal>

            <Reveal variant="fade-up" delay={180}>
              <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-beige/55">
                Fresh pours, real moments, straight from Tappino.
              </p>
            </Reveal>
          </div>

          {/* Instagram handle CTA */}
          <Reveal variant="fade-in" delay={260}>
            <Link
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group shrink-0 inline-flex items-center gap-2 border border-burgundy/50 px-5 py-3 font-sans text-xs tracking-[0.2em] text-cream uppercase transition-all duration-300 hover:border-burgundy hover:bg-burgundy/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
              aria-label="Follow Tappino on Instagram"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                className="text-cream/70 group-hover:text-cream transition-colors"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              @officialtappino
            </Link>
          </Reveal>
        </div>

        {/* ── EDITORIAL GALLERY ── */}
        {/*
          Desktop (lg):
            [  FEATURED  ] [ card ] [ card ]
            [  FEATURED  ] [ card ] [ card ]
            [ card ] [ card ] (bottom row — spans all 3 cols evenly)

          Tablet (sm–lg):
            [  FEATURED  ] [ card ]
            [ card ] [ card ]
            [ card ] [ card ]

          Mobile (< sm):
            Featured → full width
            Cards → single column
        */}

        {/* Top block: featured + 4 supporting (2×2) */}
        <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

          {/* FEATURED — spans 2 rows on lg, full width on mobile */}
          {featuredAsset && (
            <div className="sm:row-span-2 lg:row-span-2">
              <FeaturedReel
                asset={featuredAsset}
                className="h-full min-h-[420px] sm:min-h-[500px] lg:min-h-[640px]"
              />
            </div>
          )}

          {/* Top-right 4 cards (2 per row on all breakpoints with featured) */}
          <div ref={topRef} className="contents">
            {topRowAssets.map((asset, i) => (
              <div
                key={asset.id}
                style={{
                  opacity: topVisible > i ? 1 : 0,
                  transform:
                    topVisible > i
                      ? "translateY(0) scale(1)"
                      : "translateY(28px) scale(0.96)",
                  transition: `opacity 0.65s cubic-bezier(0.16,1,0.3,1) ${i * 65}ms, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${i * 65}ms`,
                }}
              >
                <SocialMediaCard
                  asset={asset}
                  className={`
                    w-full min-h-[260px] sm:min-h-[300px]
                    ${asset.type === "image" ? "" : ""}
                  `}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row — remaining cards spanning full width */}
        {bottomRowAssets.length > 0 && (
          <div
            ref={bottomRef}
            className="mt-3 sm:mt-4 grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2"
          >
            {bottomRowAssets.map((asset, i) => (
              <div
                key={asset.id}
                style={{
                  opacity: bottomVisible > i ? 1 : 0,
                  transform:
                    bottomVisible > i
                      ? "translateY(0) scale(1)"
                      : "translateY(28px) scale(0.96)",
                  transition: `opacity 0.65s cubic-bezier(0.16,1,0.3,1) ${i * 80}ms, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${i * 80}ms`,
                }}
              >
                <SocialMediaCard
                  asset={asset}
                  className="w-full min-h-[260px] sm:min-h-[300px]"
                />
              </div>
            ))}
          </div>
        )}

        {/* ── Bottom CTAs ── */}
        <div className="mt-14 sm:mt-16 flex flex-col items-center gap-5 text-center">
          <Reveal variant="fade-up" delay={0}>
            <p className="font-sans text-sm text-beige/50 tracking-[0.05em]">
              Your coffee is one DM away.
            </p>
          </Reveal>

          <Reveal variant="clip-up" delay={80}>
            <p className="font-display text-2xl sm:text-3xl text-cream italic">
              Follow{" "}
              <span className="not-italic font-sans text-lg sm:text-xl tracking-[0.12em] text-burgundy-light uppercase">
                @officialtappino
              </span>
            </p>
          </Reveal>

          <Reveal variant="scale-up" delay={160}>
            <Link
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-burgundy px-8 py-4 font-sans text-sm tracking-[0.25em] text-cream uppercase transition-all duration-300 hover:bg-burgundy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2 focus-visible:ring-offset-espresso"
              aria-label="Visit Tappino Instagram"
            >
              Visit Instagram
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </Reveal>

          <Reveal variant="fade-in" delay={240}>
            <Link
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs tracking-[0.2em] text-beige/40 uppercase underline underline-offset-4 transition-colors hover:text-beige/70 focus-visible:outline-none"
              aria-label="Order Tappino coffee on Instagram"
            >
              Order on Instagram →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
