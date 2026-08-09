"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "view" | "explore" | "expand";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    // Only on pointer-fine devices (desktop)
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      // Determine mode from target
      const el = e.target as HTMLElement;
      const isImage = el.closest("[data-cursor='view']");
      const isProduct = el.closest("[data-cursor='explore']");
      const isButton = el.closest("button, a, [role='button']");

      if (isImage) setMode("view");
      else if (isProduct) setMode("explore");
      else if (isButton) setMode("expand");
      else setMode("default");
    };

    const onLeave = () => setVisible(false);

    // Smooth ring follows with lerp
    const animate = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (dot && ring) {
        // Dot snaps instantly
        dot.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;

        // Ring lags behind (lerp factor 0.12)
        ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
        ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
        ring.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [visible]);

  const ringSize = mode === "expand" ? 52 : mode === "default" ? 36 : 64;
  const label = mode === "view" ? "VIEW" : mode === "explore" ? "EXPLORE" : null;
  const showLabel = mode === "view" || mode === "explore";

  return (
    <>
      {/* Dot — snaps instantly */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[999] -translate-x-1/2 -translate-y-1/2"
        style={{ opacity: visible ? 1 : 0, transition: "opacity 0.2s" }}
        aria-hidden="true"
      >
        <div
          className="rounded-full bg-cream"
          style={{
            width: showLabel ? 0 : 6,
            height: showLabel ? 0 : 6,
            transition: "width 0.2s, height 0.2s",
          }}
        />
      </div>

      {/* Ring — lags behind */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[998] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        style={{
          opacity: visible ? 1 : 0,
          width: ringSize,
          height: ringSize,
          transition: "width 0.35s cubic-bezier(0.34,1.56,0.64,1), height 0.35s cubic-bezier(0.34,1.56,0.64,1), opacity 0.2s, background-color 0.2s",
          borderRadius: showLabel ? "2px" : "50%",
          border: showLabel ? "none" : `1px solid rgba(245,240,232,${mode === "expand" ? 0.5 : 0.35})`,
          backgroundColor: showLabel ? "rgba(139,38,53,0.85)" : "transparent",
          backdropFilter: showLabel ? "blur(4px)" : "none",
        }}
        aria-hidden="true"
      >
        {label && (
          <span
            className="font-sans text-[9px] font-medium tracking-[0.25em] text-cream uppercase"
            style={{ transition: "opacity 0.15s", opacity: showLabel ? 1 : 0 }}
          >
            {label}
          </span>
        )}
      </div>
    </>
  );
}
