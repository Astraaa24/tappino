"use client";

import { useEffect, useState } from "react";
import { CoffeeSteam } from "./CoffeeSteam";

export function LoadingScreen() {
  const [hidden, setHidden] = useState(false);

  // After 2.5s the CSS fade-out finishes; then we remove from DOM entirely
  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 2600);
    return () => clearTimeout(t);
  }, []);

  if (hidden) return null;

  return (
    <div
      className="loader-screen fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
      aria-hidden="true"
    >
      {/* Steam above the wordmark */}
      <div className="relative mb-6 flex justify-center">
        <CoffeeSteam count={3} className="absolute -top-14 left-1/2 -translate-x-1/2" />
      </div>

      {/* TAPPINO — clips in from left */}
      <p className="loader-wordmark font-display text-[clamp(3rem,14vw,7rem)] tracking-[0.18em] text-cream uppercase">
        Tappino
      </p>

      {/* Tagline — fades in after wordmark */}
      <p className="loader-tagline mt-4 font-sans text-[10px] tracking-[0.4em] text-beige/60 uppercase">
        Sip. Chill. Repeat.
      </p>

      {/* Thin burgundy progress line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden bg-cream/5">
        <div
          className="h-full bg-burgundy/60"
          style={{
            animation: "loader-clip-reveal 1.9s cubic-bezier(0.16,1,0.3,1) 0.1s both",
          }}
        />
      </div>
    </div>
  );
}
