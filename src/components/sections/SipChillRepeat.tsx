"use client";

import { useStickyProgress } from "@/lib/scroll";

// ─── Word config ─────────────────────────────────────────────────────────────
// progress 0→0.33 → SIP dominant
// progress 0.33→0.66 → CHILL dominant
// progress 0.66→1.0 → REPEAT dominant

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.min(1, Math.max(0, t));
}

function wordState(progress: number, start: number, peak: number, end: number) {
  // opacity: ramp up then ramp down
  const opacity =
    progress < start
      ? lerp(0, 1, (progress - (start - 0.08)) / 0.08)
      : progress < peak
      ? 1
      : lerp(1, 0.18, (progress - peak) / (end - peak));

  // scale: 0.7 → 1 as it enters, then 1 → 0.85 as it exits
  const scale =
    progress < start
      ? lerp(0.72, 1, (progress - (start - 0.1)) / 0.1)
      : progress < peak
      ? 1
      : lerp(1, 0.88, (progress - peak) / (end - peak));

  // Y translation: enters from below, exits slightly upward
  const translateY =
    progress < start
      ? lerp(60, 0, (progress - (start - 0.12)) / 0.12)
      : progress < peak
      ? 0
      : lerp(0, -28, (progress - peak) / (end - peak));

  return { opacity: Math.min(1, Math.max(0, opacity)), scale: Math.max(0.6, scale), translateY };
}

export function SipChillRepeat() {
  const { ref, progress } = useStickyProgress<HTMLDivElement>();

  const sip    = wordState(progress, 0.0,  0.12, 0.38);
  const chill  = wordState(progress, 0.30, 0.50, 0.72);
  const repeat = wordState(progress, 0.62, 0.82, 1.0);

  // Background: shifts from near-black → very dark espresso → near-black
  const bgL = Math.round(lerp(7, 11, Math.sin(progress * Math.PI)));

  // Horizontal line accent: expands as scroll progresses
  const lineW = `${lerp(0, 100, Math.min(1, progress * 1.6))}%`;

  // Ambient image parallax — the cup photo drifts slowly
  const imgY = lerp(-40, 40, progress);

  return (
    // Outer container: scroll height gives the "sticky scroll" travel distance
    // 300vh = user scrolls through 3 screen heights to see all three words
    <section
      id="story"
      className="relative"
      aria-label="Tappino story — Sip. Chill. Repeat."
      style={{ height: "300vh" }}
    >
      {/* Sticky viewport */}
      <div
        ref={ref}
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden"
        style={{ backgroundColor: `rgb(${bgL}, ${bgL - 2}, ${bgL - 4})` }}
        aria-hidden="true"
      >
        {/* Background coffee image — parallax drift */}
        <div
          className="pointer-events-none absolute inset-0 select-none"
          style={{ transform: `translateY(${imgY}px)`, willChange: "transform" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/gallery-2.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-20"
            aria-hidden="true"
          />
          {/* vignette */}
          <div className="absolute inset-0 bg-radial-[ellipse_at_center] from-transparent via-ink/60 to-ink/95" />
        </div>

        {/* ── Word stack ───────────────────────────────────────────── */}
        <div className="relative z-10 flex w-full flex-col items-center px-5 text-center">

          {/* Eyebrow */}
          <p
            className="mb-8 font-sans text-[10px] tracking-[0.5em] text-cream/30 uppercase"
            style={{ opacity: Math.min(1, progress * 8) }}
          >
            The Tappino Way
          </p>

          {/* SIP */}
          <div
            style={{
              opacity: sip.opacity,
              transform: `scale(${sip.scale}) translateY(${sip.translateY}px)`,
              willChange: "opacity, transform",
              transition: "none",
              lineHeight: 0.88,
            }}
          >
            <span className="block font-display text-[clamp(5rem,22vw,16rem)] tracking-[0.04em] text-cream uppercase">
              SIP.
            </span>
          </div>

          {/* CHILL */}
          <div
            style={{
              opacity: chill.opacity,
              transform: `scale(${chill.scale}) translateY(${chill.translateY}px)`,
              willChange: "opacity, transform",
              transition: "none",
              lineHeight: 0.88,
              marginTop: "-0.05em",
            }}
          >
            <span className="block font-display text-[clamp(5rem,22vw,16rem)] tracking-[0.04em] text-cream/90 uppercase italic">
              CHILL.
            </span>
          </div>

          {/* REPEAT */}
          <div
            style={{
              opacity: repeat.opacity,
              transform: `scale(${repeat.scale}) translateY(${repeat.translateY}px)`,
              willChange: "opacity, transform",
              transition: "none",
              lineHeight: 0.88,
              marginTop: "-0.05em",
            }}
          >
            <span className="block font-display text-[clamp(5rem,22vw,16rem)] tracking-[0.04em] text-burgundy uppercase">
              REPEAT.
            </span>
          </div>

          {/* Horizontal rule — draws across as scroll progresses */}
          <div className="mt-10 h-px w-full max-w-2xl overflow-hidden bg-cream/10">
            <div
              className="h-full bg-cream/40 transition-none"
              style={{ width: lineW, willChange: "width" }}
            />
          </div>

          {/* Sub-caption fades in at the end */}
          <p
            className="mt-6 font-sans text-xs tracking-[0.35em] text-cream/50 uppercase"
            style={{
              opacity: Math.max(0, (progress - 0.75) * 4),
              transform: `translateY(${lerp(12, 0, Math.max(0, (progress - 0.75) * 4))}px)`,
              willChange: "opacity, transform",
            }}
          >
            Premium Coffee Culture
          </p>
        </div>

        {/* Progress indicator — thin bottom line */}
        <div className="absolute bottom-0 left-0 h-[2px] bg-burgundy/60 transition-none" style={{ width: `${progress * 100}%` }} />
      </div>

      {/* Screen-reader text (not hidden from AT) */}
      <p className="sr-only">Sip. Chill. Repeat. — The Tappino Way.</p>
    </section>
  );
}
