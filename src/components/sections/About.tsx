"use client";

import Image from "next/image";
import { useScrollReveal, useStaggerReveal } from "@/lib/scroll";
import { cn } from "@/lib/cn";

const stats = [
  { label: "Founded", value: "2024" },
  { label: "Drinks",  value: "11" },
  { label: "Vibe",    value: "100%" },
];

const paragraphs = [
  "We started with a simple idea: great coffee shouldn't feel pretentious. No jargon, no attitude — just bold flavors, fair prices, and a space that feels like yours.",
  "From our signature CCC to slow-brewed filter coffee, every drink is crafted with intention. Whether you're grabbing a quick iced caramel on the go or settling in with a hot vanilla, Tappino is where premium meets approachable.",
];

export function About() {
  // Image wipe reveal
  const { ref: imgRef, isVisible: imgVisible } = useScrollReveal<HTMLDivElement>(0.1, "0px 0px -80px 0px");

  // Text stagger
  const { ref: textRef, visibleCount } = useStaggerReveal<HTMLDivElement>(
    5, // heading parts + paragraphs + stats
    110,
    0.08,
  );

  return (
    <section
      id="about"
      className="bg-ink py-20 sm:py-28"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* ── Image — clip-path wipe from bottom ── */}
          <div
            ref={imgRef}
            className="relative aspect-[4/5] overflow-hidden"
            data-cursor="view"
          >
            <div
              className="absolute inset-0 transition-[clip-path] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                clipPath: imgVisible
                  ? "inset(0% 0% 0% 0%)"
                  : "inset(0% 0% 100% 0%)",
              }}
            >
              <Image
                src="/images/about.jpg"
                alt="Tappino coffee crafted with intention"
                fill
                className="object-cover transition-transform duration-[1400ms] ease-out"
                style={{ transform: imgVisible ? "scale(1)" : "scale(1.08)" }}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute inset-0 border border-cream/10 pointer-events-none" aria-hidden="true" />
          </div>

          {/* ── Text ── */}
          <div ref={textRef}>

            {/* Section label */}
            <p
              className="font-sans text-xs tracking-[0.35em] text-burgundy uppercase transition-all duration-700"
              style={{
                opacity: visibleCount >= 1 ? 1 : 0,
                transform: visibleCount >= 1 ? "none" : "translateY(16px)",
              }}
            >
              02 — About
            </p>

            {/* Heading */}
            <div className="overflow-hidden mt-4">
              <h2
                id="about-heading"
                className="font-display text-4xl leading-[1.05] text-cream sm:text-5xl lg:text-6xl transition-all duration-700"
                style={{
                  opacity: visibleCount >= 2 ? 1 : 0,
                  transform: visibleCount >= 2 ? "translateY(0)" : "translateY(40px)",
                  transitionDelay: "60ms",
                }}
              >
                Born for the Chill
              </h2>
            </div>

            {/* Body paragraphs */}
            <div className="mt-8 space-y-5">
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="font-sans text-base leading-relaxed text-beige/75 transition-all duration-700"
                  style={{
                    opacity: visibleCount >= i + 3 ? 1 : 0,
                    transform: visibleCount >= i + 3 ? "none" : "translateY(20px)",
                    transitionDelay: `${(i + 2) * 80}ms`,
                  }}
                >
                  {p}
                </p>
              ))}
            </div>

            {/* Stats */}
            <dl
              className={cn(
                "mt-10 grid grid-cols-3 gap-6 border-t border-cream/10 pt-10 transition-all duration-700",
              )}
              style={{
                opacity: visibleCount >= 5 ? 1 : 0,
                transform: visibleCount >= 5 ? "none" : "translateY(16px)",
                transitionDelay: "320ms",
              }}
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-sans text-xs tracking-[0.25em] text-beige/50 uppercase">
                    {s.label}
                  </dt>
                  <dd className="mt-2 font-display text-2xl text-cream">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
