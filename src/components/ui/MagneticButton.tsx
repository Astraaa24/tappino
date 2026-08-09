"use client";

import { useRef, useState, type ReactNode } from "react";
import React from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number; // px pull strength, default 18
  as?: "div" | "span";
}

/**
 * Wraps its child in a container that follows the cursor magnetically on desktop.
 * The inner element translates toward the cursor; on leave it springs back.
 * Works purely via CSS transitions on inline transforms.
 */
export function MagneticButton({
  children,
  className,
  strength = 18,
  as: Tag = "div",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Disable on touch/coarse-pointer devices
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = ((e.clientX - cx) / rect.width)  * strength;
    const dy = ((e.clientY - cy) / rect.height) * strength;
    setTranslate({ x: dx, y: dy });
  };

  const handleLeave = () => {
    setTranslate({ x: 0, y: 0 });
  };

  const AnyTag = Tag as React.ElementType;

  return (
    <AnyTag
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div
        style={{
          transform: `translate(${translate.x}px, ${translate.y}px)`,
          transition: translate.x === 0 && translate.y === 0
            ? "transform 0.5s cubic-bezier(0.34,1.56,0.64,1)"
            : "transform 0.15s ease-out",
          willChange: "transform",
          display: "contents",
        }}
      >
        {children}
      </div>
    </AnyTag>
  );
}
