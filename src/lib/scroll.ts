"use client";

import { useEffect, useRef, useState, useCallback } from "react";

// ─── useScrollReveal ─────────────────────────────────────────────────────────
// Returns ref + isVisible. Once visible, stays visible. Respects reduced-motion.

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.15,
  rootMargin = "0px 0px -60px 0px"
) {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, isVisible };
}

// ─── useStaggerReveal ────────────────────────────────────────────────────────
// Like useScrollReveal but increments visibleCount by 1 every staggerMs.

export function useStaggerReveal<T extends HTMLElement = HTMLDivElement>(
  count: number,
  staggerMs = 100,
  threshold = 0.1,
  rootMargin = "0px 0px -40px 0px"
) {
  const ref = useRef<T>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleCount(count);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let i = 0;
        const tick = () => {
          i++;
          setVisibleCount(i);
          if (i < count) setTimeout(tick, staggerMs);
        };
        tick();
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [count, staggerMs, threshold, rootMargin]);

  return { ref, visibleCount };
}

// ─── useParallax ─────────────────────────────────────────────────────────────
// Returns offsetY (px) driven by scroll. speed 0.25 = gentle drift.

export function useParallax<T extends HTMLElement = HTMLDivElement>(
  speed = 0.25
) {
  const ref = useRef<T>(null);
  const [offsetY, setOffsetY] = useState(0);
  const rafRef = useRef<number | null>(null);

  const handleScroll = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const centerOffset = rect.top + rect.height / 2 - viewH / 2;
      setOffsetY(centerOffset * speed);
    });
  }, [speed]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleScroll]);

  return { ref, offsetY };
}

// ─── useStickyProgress ───────────────────────────────────────────────────────
// For sticky scroll-storytelling. Returns 0→1 as user scrolls through container.
// Container must be taller than 100vh.

export function useStickyProgress<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  const handleScroll = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const scrollable = el.offsetHeight - viewH;
      if (scrollable <= 0) { setProgress(0); return; }
      const raw = -rect.top / scrollable;
      setProgress(Math.min(1, Math.max(0, raw)));
    });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleScroll]);

  return { ref, progress };
}
