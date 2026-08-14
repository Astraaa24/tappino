"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { TAPPINO_LOGO_OPT } from "@/data/socialMedia";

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
      {/* Official Tappino logo — blurs in then sharpens */}
      <div
        className="loader-logo relative flex items-center justify-center"
        style={{
          width: "clamp(120px, 28vw, 200px)",
          height: "clamp(120px, 28vw, 200px)",
        }}
      >
        <Image
          src={TAPPINO_LOGO_OPT}
          alt="Tappino logo"
          fill
          priority
          className="object-contain"
          sizes="(max-width: 640px) 140px, 200px"
          style={{
            // Slight warm multiply to work on dark bg; logo is on light bg
            borderRadius: "50%",
            background: "rgba(245,240,232,0.04)",
          }}
        />
      </div>

      {/* Tagline — fades in after logo */}
      <p className="loader-tagline mt-6 font-sans text-[10px] tracking-[0.4em] text-beige/60 uppercase">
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
