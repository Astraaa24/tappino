"use client";

import { useRef, useEffect, useState, type ReactNode, type CSSProperties } from "react";
import React from "react";
import { cn } from "@/lib/cn";

type RevealVariant =
  | "fade-up"       // translate Y + opacity
  | "fade-in"       // opacity only
  | "slide-left"    // from right
  | "slide-right"   // from left
  | "clip-up"       // clip-path wipe from bottom
  | "clip-down"     // clip-path wipe from top
  | "scale-up";     // subtle scale + opacity

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;       // ms
  duration?: number;    // ms
  threshold?: number;   // 0–1
  rootMargin?: string;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

const INITIAL: Record<RevealVariant, CSSProperties> = {
  "fade-up":    { opacity: 0, transform: "translateY(40px)" },
  "fade-in":    { opacity: 0 },
  "slide-left": { opacity: 0, transform: "translateX(48px)" },
  "slide-right":{ opacity: 0, transform: "translateX(-48px)" },
  "clip-up":    { clipPath: "inset(100% 0% 0% 0%)", opacity: 1 },
  "clip-down":  { clipPath: "inset(0% 0% 100% 0%)", opacity: 1 },
  "scale-up":   { opacity: 0, transform: "scale(0.94)" },
};

const VISIBLE: Record<RevealVariant, CSSProperties> = {
  "fade-up":    { opacity: 1, transform: "translateY(0px)" },
  "fade-in":    { opacity: 1 },
  "slide-left": { opacity: 1, transform: "translateX(0px)" },
  "slide-right":{ opacity: 1, transform: "translateX(0px)" },
  "clip-up":    { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 },
  "clip-down":  { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 },
  "scale-up":   { opacity: 1, transform: "scale(1)" },
};

export function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 700,
  threshold = 0.12,
  rootMargin = "0px 0px -50px 0px",
  className,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const style: CSSProperties = {
    ...(visible ? VISIBLE[variant] : INITIAL[variant]),
    transitionProperty: "opacity, transform, clip-path",
    transitionDuration: `${duration}ms`,
    transitionDelay: `${delay}ms`,
    transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
    willChange: "opacity, transform",
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const AnyTag = Tag as any;
  return <AnyTag ref={ref} className={className} style={style}>{children}</AnyTag>;
}
