"use client";

import { cn } from "@/lib/cn";

interface CoffeeSteamProps {
  count?: 1 | 2 | 3;
  className?: string;
  /** Colour of the steam wisps — defaults to cream/30 */
  color?: string;
}

/**
 * Atmospheric coffee steam.
 * Uses CSS animations defined in globals.css (.steam-1 / .steam-2 / .steam-3).
 * Each wisp is a blurred ellipse that rises and fades.
 * SVG turbulence filter adds the organic waviness.
 */
export function CoffeeSteam({ count = 3, className, color = "rgba(245,240,232,0.28)" }: CoffeeSteamProps) {
  return (
    <div
      className={cn("pointer-events-none select-none", className)}
      aria-hidden="true"
    >
      {/* SVG filter for organic distortion */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <filter id="steam-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02 0.06"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="relative flex gap-3" style={{ filter: "url(#steam-blur)" }}>
        {/* Wisp 1 */}
        <div
          className="steam-1 h-12 w-3 rounded-full blur-sm"
          style={{ background: color, transformOrigin: "bottom center" }}
        />
        {/* Wisp 2 — only if count >= 2 */}
        {count >= 2 && (
          <div
            className="steam-2 h-10 w-2.5 rounded-full blur-sm"
            style={{ background: color, transformOrigin: "bottom center" }}
          />
        )}
        {/* Wisp 3 — only if count === 3 */}
        {count === 3 && (
          <div
            className="steam-3 h-11 w-3 rounded-full blur-sm"
            style={{ background: color, transformOrigin: "bottom center" }}
          />
        )}
      </div>
    </div>
  );
}
