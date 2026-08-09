"use client";

import Image from "next/image";
import Link from "next/link";
import { useStaggerReveal } from "@/lib/scroll";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/config";

const instagramPosts = [
  { src: "/images/instagram-1.jpg", alt: "Tappino Instagram — iced coffee" },
  { src: "/images/instagram-2.jpg", alt: "Tappino Instagram — menu special" },
  { src: "/images/instagram-3.jpg", alt: "Tappino Instagram — cafe vibes" },
  { src: "/images/instagram-4.jpg", alt: "Tappino Instagram — coffee pour" },
];

export function Instagram() {
  const { ref, visibleCount } = useStaggerReveal<HTMLDivElement>(
    instagramPosts.length, 80, 0.08
  );

  return (
    <section
      id="instagram"
      className="bg-espresso py-20 sm:py-28"
      aria-labelledby="instagram-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal variant="fade-up" delay={0}>
              <p className="font-sans text-xs tracking-[0.35em] text-beige/50 uppercase">
                05 — Social
              </p>
            </Reveal>
            <Reveal variant="clip-up" delay={80}>
              <h2
                id="instagram-heading"
                className="mt-4 font-display text-4xl text-cream sm:text-5xl lg:text-6xl"
              >
                Follow the Vibe
              </h2>
            </Reveal>
            <Reveal variant="fade-up" delay={160}>
              <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-beige/60">
                Daily pours, mood boards, and behind-the-bar moments.
              </p>
            </Reveal>
          </div>

          <Reveal variant="fade-in" delay={200}>
            <Link
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 border border-cream/25 px-6 py-3 font-sans text-xs tracking-[0.2em] text-cream uppercase transition-colors hover:border-cream hover:bg-cream/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              {siteConfig.instagramHandle}
            </Link>
          </Reveal>
        </div>

        <div
          ref={ref}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {instagramPosts.map((post, i) => (
            <Link
              key={post.src}
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-espresso"
              style={{
                clipPath: visibleCount > i ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
                transition: `clip-path 0.75s cubic-bezier(0.16,1,0.3,1) ${i * 70}ms`,
              }}
              data-cursor="view"
            >
              <Image
                src={post.src}
                alt={post.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              <div
                className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/35"
                aria-hidden="true"
              />
              {/* Instagram icon on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="1.5" />
                  <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="1.5" />
                  <circle cx="17.5" cy="6.5" r="1" fill="white" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
