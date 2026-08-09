import Link from "next/link";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/config";
import { OrderNowButton } from "@/components/cart/OrderNowButton";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CoffeeSteam } from "@/components/ui/CoffeeSteam";
import { HeroInner } from "./HeroInner";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink"
      aria-label="Hero"
    >
      {/* Parallax background image */}
      <HeroInner />

      {/* Overlays */}
      <div className="absolute inset-0 bg-ink/50 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent pointer-events-none" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8 sm:pb-28 lg:px-10 lg:pb-32">
        <div className="max-w-3xl">

          {/* Eyebrow */}
          <p
            className="hero-eyebrow mb-4 font-sans text-xs tracking-[0.4em] text-beige/70 uppercase"
            style={{ animationDelay: "300ms" }}
          >
            Premium Coffee Culture
          </p>

          {/* Wordmark — clips up from bottom */}
          <div className="overflow-hidden">
            <h1
              className="hero-title font-display text-[clamp(3.5rem,12vw,8rem)] leading-[0.9] tracking-[0.06em] text-cream uppercase"
              style={{ animationDelay: "450ms" }}
            >
              Tappino
            </h1>
          </div>

          {/* Script word — italic counterpoint, clips up */}
          <div className="overflow-hidden mt-1">
            <p
              className="hero-subtitle font-display text-[clamp(1.2rem,4vw,2.5rem)] italic text-beige/55"
              style={{ animationDelay: "600ms" }}
            >
              Coffee
            </p>
          </div>

          {/* Tagline */}
          <p
            className="hero-tagline mt-6 font-sans text-sm tracking-[0.45em] text-cream/80 uppercase"
            style={{ animationDelay: "750ms" }}
          >
            {siteConfig.tagline}
          </p>

          {/* CTAs — magnetic on desktop */}
          <div
            className="hero-cta mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4"
            style={{ animationDelay: "900ms" }}
          >
            <MagneticButton strength={14}>
              <Link
                href="#menu"
                className={cn(
                  "inline-flex w-full items-center justify-center bg-burgundy px-8 py-4 font-sans text-sm font-medium tracking-[0.25em] text-cream uppercase transition-colors hover:bg-burgundy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:w-auto",
                )}
                data-cursor="explore"
              >
                Explore Menu
              </Link>
            </MagneticButton>

            <MagneticButton strength={14}>
              <OrderNowButton className="w-full sm:w-auto" data-cursor="explore" />
            </MagneticButton>
          </div>
        </div>

        {/* Steam — sits above the cup imagery at bottom-right, desktop only */}
        <div
          className="hero-cta pointer-events-none absolute right-16 bottom-28 hidden lg:block"
          style={{ animationDelay: "1400ms" }}
          aria-hidden="true"
        >
          <CoffeeSteam count={3} color="rgba(245,240,232,0.18)" />
        </div>

        {/* Scroll hint */}
        <div
          className="hero-scroll-hint absolute right-5 bottom-8 hidden sm:right-8 sm:block lg:right-10"
          style={{ animationDelay: "1300ms" }}
          aria-hidden="true"
        >
          <p className="font-sans text-[10px] tracking-[0.3em] text-cream/40 uppercase [writing-mode:vertical-rl]">
            Scroll to explore
          </p>
        </div>
      </div>
    </section>
  );
}
