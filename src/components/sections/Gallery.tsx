"use client";

import { useState } from "react";
import Image from "next/image";
import { useStaggerReveal } from "@/lib/scroll";
import { cn } from "@/lib/cn";

const galleryImages = [
  { src: "/images/gallery-1.jpg", alt: "Tappino iced coffee with branded cup" },
  { src: "/images/gallery-2.jpg", alt: "Tappino coffee — cinematic pour" },
  { src: "/images/gallery-3.jpg", alt: "Tappino menu board and drinks" },
  { src: "/images/gallery-4.jpg", alt: "Tappino coffee close-up" },
  { src: "/images/gallery-5.jpg", alt: "Tappino cafe atmosphere" },
];

// ─── Lightbox ─────────────────────────────────────────────────────────────────
function Lightbox({ index, onClose }: { index: number; onClose: () => void }) {
  const [current, setCurrent] = useState(index);
  const img = galleryImages[current];

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery lightbox"
      onClick={onClose}
    >
      {/* Main image */}
      <div
        className="relative max-h-[85vh] max-w-[90vw] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{ aspectRatio: "4/3" }}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="90vw"
          className="object-contain"
          priority
        />
      </div>

      {/* Close */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center border border-cream/20 text-cream transition-colors hover:bg-cream/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
        aria-label="Close lightbox"
      >
        <span className="relative block h-4 w-4">
          <span className="absolute inset-0 m-auto block h-px w-4 rotate-45 bg-current" />
          <span className="absolute inset-0 m-auto block h-px w-4 -rotate-45 bg-current" />
        </span>
      </button>

      {/* Prev */}
      {current > 0 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setCurrent((c) => c - 1); }}
          className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-cream/20 text-cream transition-colors hover:bg-cream/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          aria-label="Previous image"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M11 4L6 9l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      {/* Next */}
      {current < galleryImages.length - 1 && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setCurrent((c) => c + 1); }}
          className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-cream/20 text-cream transition-colors hover:bg-cream/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          aria-label="Next image"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      {/* Counter */}
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-sans text-xs tracking-[0.3em] text-cream/40 uppercase">
        {current + 1} / {galleryImages.length}
      </p>
    </div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { ref, visibleCount } = useStaggerReveal<HTMLDivElement>(
    galleryImages.length,
    90,
    0.05,
    "0px 0px -60px 0px"
  );

  return (
    <>
      <section
        id="gallery"
        className="bg-cream py-20 sm:py-28"
        aria-labelledby="gallery-heading"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          {/* Heading */}
          <header className="mb-14">
            <p className="font-sans text-xs tracking-[0.35em] text-burgundy uppercase">
              04 — Gallery
            </p>
            <h2
              id="gallery-heading"
              className="mt-4 font-display text-4xl text-espresso sm:text-5xl lg:text-6xl"
            >
              The Tappino Look
            </h2>
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-espresso/60">
              Cinematic sips, editorial moments. This is coffee culture done our way.
            </p>
          </header>

          {/* Grid */}
          <div
            ref={ref}
            className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[240px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[280px]"
          >
            {galleryImages.map((image, i) => {
              const isHero = i === 0;
              const visible = visibleCount > i;
              return (
                <figure
                  key={image.src}
                  className={cn(
                    "group relative cursor-pointer overflow-hidden",
                    isHero
                      ? "col-span-2 row-span-2 lg:col-span-2 lg:row-span-2"
                      : "col-span-1 row-span-1",
                  )}
                  style={{
                    clipPath: visible ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
                    transition: `clip-path 0.85s cubic-bezier(0.16,1,0.3,1) ${i * 80}ms`,
                  }}
                  onClick={() => setLightboxIndex(i)}
                  data-cursor="view"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    style={{
                      transform: visible ? "scale(1)" : "scale(1.08)",
                      transition: `transform 1.1s cubic-bezier(0.16,1,0.3,1) ${i * 80}ms`,
                    }}
                    sizes={isHero ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                  />

                  {/* Hover overlay + caption */}
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/40" aria-hidden="true" />
                  <figcaption className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-300 group-hover:translate-y-0">
                    <p className="font-sans text-xs tracking-[0.2em] text-cream/80 uppercase">
                      {image.alt}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox portal */}
      {lightboxIndex !== null && (
        <Lightbox index={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}
    </>
  );
}
