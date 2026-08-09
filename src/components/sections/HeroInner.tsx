"use client";

import { useParallax } from "@/lib/scroll";

export function HeroInner() {
  const { ref, offsetY } = useParallax<HTMLDivElement>(0.3);

  return (
    <div
      ref={ref}
      className="absolute inset-0 scale-[1.12]"
      style={{
        transform: `scale(1.12) translateY(${offsetY}px)`,
        willChange: "transform",
      }}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero.jpg"
        alt=""
        className="h-full w-full object-cover object-center"
        fetchPriority="high"
      />
    </div>
  );
}
