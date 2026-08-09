"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { getProductById, formatPrice, type MenuProduct } from "@/data/menu";
import { cn } from "@/lib/cn";

// ─── Mood data ────────────────────────────────────────────────────────────────
// All product IDs are real IDs from menu.ts

type MoodId = "hot" | "cold" | "sweet" | "strong";

interface MoodRecommendation {
  productId: string;
  reason: string;
}

interface Mood {
  id: MoodId;
  label: string;
  sublabel: string;
  emoji: string;
  // Background gradient direction + colours
  bgFrom: string;
  bgTo: string;
  accentColor: string;
  recommendations: MoodRecommendation[];
}

const MOODS: Mood[] = [
  {
    id: "hot",
    label: "HOT & COMFORTING",
    sublabel: "Warm. Slow. Grounding.",
    emoji: "☕",
    bgFrom: "#1c0f08",
    bgTo: "#2c1810",
    accentColor: "#c9b8a4",
    recommendations: [
      { productId: "filter-coffee", reason: "South Indian slow brew. Every sip feels like home." },
      { productId: "hot-vanilla",   reason: "Warm vanilla laced through fresh espresso." },
      { productId: "hot-caramel",   reason: "Silky caramel that turns a cold day into a soft one." },
    ],
  },
  {
    id: "cold",
    label: "COLD & CHILL",
    sublabel: "Cool. Effortless. Refreshing.",
    emoji: "🧊",
    bgFrom: "#0d0b0a",
    bgTo: "#162030",
    accentColor: "#a8c8e8",
    recommendations: [
      { productId: "iced-vanilla",  reason: "Smooth, sweet, zero effort. Pure afternoon energy." },
      { productId: "ccc",           reason: "Our original cold classic. The one that started it all." },
      { productId: "iced-black",    reason: "Clean, crisp, no distractions. Coffee in its purest form." },
    ],
  },
  {
    id: "sweet",
    label: "SWEET & CREAMY",
    sublabel: "Indulgent. Rich. Treat yourself.",
    emoji: "🍮",
    bgFrom: "#1e0e14",
    bgTo: "#2a1020",
    accentColor: "#d4a0b0",
    recommendations: [
      { productId: "iced-caramel",  reason: "Rich caramel ribbons through cold brew. A mood in itself." },
      { productId: "iced-mocha",    reason: "Chocolate and espresso on ice — practically dessert." },
      { productId: "cc-special",    reason: "The full Tappino experience. Nothing held back." },
    ],
  },
  {
    id: "strong",
    label: "STRONG & BOLD",
    sublabel: "Focused. Intense. No compromise.",
    emoji: "⚡",
    bgFrom: "#0a0604",
    bgTo: "#1a0e08",
    accentColor: "#8b2635",
    recommendations: [
      { productId: "hot-black",     reason: "Pure espresso. Straight up. Zero apologies." },
      { productId: "cc-crush",      reason: "Crushed ice, bold coffee — the Tappino power move." },
      { productId: "iced-black",    reason: "Chilled and stripped back. Espresso with one job to do." },
    ],
  },
];

// Product image map (same as MenuProductCard)
const PRODUCT_IMAGE_MAP: Record<string, string> = {
  ccc:             "/images/product-ccc.jpg",
  "cc-crush":      "/images/product-cc-crush.jpg",
  "cc-special":    "/images/product-cc-special.jpg",
  "iced-vanilla":  "/images/product-iced-vanilla.jpg",
  "iced-caramel":  "/images/product-iced-caramel.jpg",
  "iced-black":    "/images/product-iced-black.jpg",
  "iced-mocha":    "/images/product-iced-mocha.jpg",
  "hot-black":     "/images/product-hot-black.jpg",
  "filter-coffee": "/images/product-filter-coffee.jpg",
  "hot-vanilla":   "/images/product-hot-vanilla.jpg",
  "hot-caramel":   "/images/product-hot-caramel.jpg",
};

function getImg(id: string) {
  return PRODUCT_IMAGE_MAP[id] ?? "/images/gallery-1.jpg";
}

// ─── Recommendation card ──────────────────────────────────────────────────────

interface RecoCardProps {
  rec: MoodRecommendation;
  index: number;
  accentColor: string;
  visible: boolean;
}

function RecoCard({ rec, index, accentColor, visible }: RecoCardProps) {
  const { addItem } = useCart();
  const product = getProductById(rec.productId);
  if (!product) return null;

  return (
    <article
      className="group relative flex flex-col overflow-hidden bg-ink/40 backdrop-blur-sm border border-cream/10 transition-all duration-300 hover:border-cream/25 hover:bg-ink/60"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(24px) scale(0.97)",
        transition: `opacity 0.5s cubic-bezier(0.16,1,0.3,1) ${index * 100 + 80}ms, transform 0.5s cubic-bezier(0.16,1,0.3,1) ${index * 100 + 80}ms`,
      }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden" data-cursor="view">
        <Image
          src={getImg(product.id)}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain object-center p-3 transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" aria-hidden="true" />

        {/* Price badge */}
        <span
          className="absolute top-3 right-3 px-2.5 py-1 font-display text-sm font-medium"
          style={{ background: `${accentColor}22`, color: accentColor, border: `1px solid ${accentColor}44` }}
        >
          {formatPrice(product.price)}
        </span>
      </div>

      {/* Text */}
      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-display text-xl text-cream sm:text-2xl">{product.name}</h4>
        <p className="mt-2 flex-1 font-sans text-xs leading-relaxed text-cream/55">{rec.reason}</p>

        {/* Order button */}
        <button
          type="button"
          onClick={() => addItem(product, 1)}
          className="mt-4 w-full py-3 font-sans text-[11px] font-medium tracking-[0.2em] text-cream uppercase transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          style={{
            background: accentColor,
            color: "#0d0b0a",
            focusVisibleRingColor: accentColor,
          } as React.CSSProperties}
          aria-label={`Order ${product.name}`}
          data-cursor="explore"
        >
          Order This
        </button>
      </div>
    </article>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────

export function MoodSection() {
  const [activeMood, setActiveMood] = useState<MoodId | null>(null);
  const [recoVisible, setRecoVisible] = useState(false);
  const recoRef = useRef<HTMLDivElement>(null);
  const prevMoodRef = useRef<MoodId | null>(null);

  const mood = MOODS.find((m) => m.id === activeMood) ?? null;

  // When mood changes, hide recos briefly then show again (creates a cross-fade)
  useEffect(() => {
    if (!activeMood) { setRecoVisible(false); return; }

    if (prevMoodRef.current === activeMood) return;
    prevMoodRef.current = activeMood;

    setRecoVisible(false);
    const t = setTimeout(() => {
      setRecoVisible(true);
      // Scroll to recommendation panel on mobile
      if (window.innerWidth < 768) {
        recoRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }, 180);
    return () => clearTimeout(t);
  }, [activeMood]);

  return (
    <section
      id="mood"
      className="relative overflow-hidden py-24 sm:py-32 transition-colors duration-700"
      aria-labelledby="mood-heading"
      style={{
        background: mood
          ? `linear-gradient(160deg, ${mood.bgFrom} 0%, ${mood.bgTo} 100%)`
          : "linear-gradient(160deg, #0d0b0a 0%, #2c1810 100%)",
        transition: "background 0.8s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      {/* Subtle background texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "url('/images/hero.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* ── Heading ── */}
        <header className="mb-14 text-center sm:mb-16">
          <p className="font-sans text-[10px] tracking-[0.45em] text-cream/30 uppercase">
            03 — Mood
          </p>
          <h2
            id="mood-heading"
            className="mt-4 font-display text-[clamp(2.5rem,8vw,5rem)] leading-[0.95] tracking-[0.04em] text-cream uppercase"
          >
            What Are You
            <br />
            <span className="italic text-cream/70">Feeling?</span>
          </h2>
          <p className="mt-4 font-sans text-sm text-cream/40">
            Pick a vibe — we'll find your drink.
          </p>
        </header>

        {/* ── Mood picker ── */}
        <div
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          role="group"
          aria-label="Mood selection"
        >
          {MOODS.map((m) => {
            const isActive = activeMood === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveMood(isActive ? null : m.id)}
                aria-pressed={isActive}
                className={cn(
                  "group relative flex flex-col items-center gap-3 overflow-hidden border px-4 py-6 text-center transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:py-8",
                  isActive
                    ? "border-cream/30 bg-cream/10 shadow-[0_0_40px_-8px_rgba(245,240,232,0.15)]"
                    : "border-cream/10 bg-cream/5 hover:border-cream/20 hover:bg-cream/8",
                )}
                style={{
                  focusVisibleRingColor: m.accentColor,
                  transform: isActive ? "scale(1.02)" : "scale(1)",
                  transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s, background 0.3s, box-shadow 0.3s",
                } as React.CSSProperties}
              >
                {/* Active indicator line at top */}
                <span
                  className="absolute inset-x-0 top-0 h-[2px] transition-all duration-300"
                  style={{
                    background: isActive ? m.accentColor : "transparent",
                  }}
                  aria-hidden="true"
                />

                {/* Emoji */}
                <span
                  className="text-2xl transition-transform duration-300 sm:text-3xl"
                  style={{ transform: isActive ? "scale(1.2)" : "scale(1)" }}
                  aria-hidden="true"
                >
                  {m.emoji}
                </span>

                {/* Label */}
                <div>
                  <p
                    className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase transition-colors duration-300"
                    style={{ color: isActive ? m.accentColor : "rgba(245,240,232,0.75)" }}
                  >
                    {m.label}
                  </p>
                  <p className="mt-1 font-sans text-[10px] text-cream/35 hidden sm:block">
                    {m.sublabel}
                  </p>
                </div>

                {/* Selected checkmark */}
                {isActive && (
                  <span className="absolute top-3 right-3" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <circle cx="6" cy="6" r="5.5" stroke={m.accentColor} strokeOpacity="0.5" />
                      <path d="M3.5 6l2 2 3-3" stroke={m.accentColor} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ── Recommendation panel ── */}
        <div
          ref={recoRef}
          className="overflow-hidden"
          style={{
            maxHeight: activeMood ? "800px" : "0px",
            opacity: activeMood ? 1 : 0,
            transition: "max-height 0.7s cubic-bezier(0.16,1,0.3,1), opacity 0.4s ease",
            marginTop: activeMood ? "3rem" : "0",
            transitionProperty: "max-height, opacity, margin-top",
          }}
          aria-live="polite"
          aria-label={mood ? `Recommendations for ${mood.label}` : undefined}
        >
          {mood && (
            <div>
              {/* Panel header */}
              <div
                className="mb-8 flex items-end justify-between gap-4"
                style={{
                  opacity: recoVisible ? 1 : 0,
                  transform: recoVisible ? "none" : "translateY(12px)",
                  transition: "opacity 0.4s ease, transform 0.4s ease",
                }}
              >
                <div>
                  <p className="font-sans text-[10px] tracking-[0.35em] uppercase" style={{ color: mood.accentColor }}>
                    For this mood
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-cream sm:text-3xl">
                    We'd recommend
                  </h3>
                </div>
                <span className="font-sans text-xs text-cream/30" aria-hidden="true">
                  {mood.recommendations.length} drinks
                </span>
              </div>

              {/* Cards */}
              <div className="grid gap-4 sm:grid-cols-3">
                {mood.recommendations.map((rec, i) => (
                  <RecoCard
                    key={`${mood.id}-${rec.productId}`}
                    rec={rec}
                    index={i}
                    accentColor={mood.accentColor}
                    visible={recoVisible}
                  />
                ))}
              </div>

              {/* Full menu link */}
              <div
                className="mt-8 text-center"
                style={{
                  opacity: recoVisible ? 1 : 0,
                  transform: recoVisible ? "none" : "translateY(8px)",
                  transition: "opacity 0.5s ease 400ms, transform 0.5s ease 400ms",
                }}
              >
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.25em] uppercase transition-colors duration-200"
                  style={{ color: `${mood.accentColor}99` }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = mood.accentColor)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = `${mood.accentColor}99`)}
                >
                  See the full menu
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Idle state — subtle prompt when nothing selected */}
        {!activeMood && (
          <p
            className="mt-8 text-center font-sans text-xs text-cream/25"
            aria-hidden="true"
          >
            ↑ tap a mood to get your recommendation
          </p>
        )}
      </div>
    </section>
  );
}
