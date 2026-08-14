"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { cn } from "@/lib/cn";

interface VideoCardProps {
  url: string;
  poster: string;
  alt: string;
  className?: string;
  featured?: boolean;
  aspectRatio?: string;
}

export function VideoCard({
  url,
  poster,
  alt,
  className,
  featured = false,
}: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [srcLoaded, setSrcLoaded] = useState(false);

  // Intersection Observer for lazy src loading + playback control
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsInView(visible);

        const video = videoRef.current;
        if (!video) return;

        if (visible) {
          setSrcLoaded(true); // trigger src assignment
          if (video.readyState >= 2) {
            video.play().catch(() => {});
          } else {
            video.load();
          }
        } else {
          video.pause();
        }
      },
      {
        rootMargin: featured ? "200px 0px 200px 0px" : "80px 0px 80px 0px",
        threshold: 0.05,
      }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [featured]);

  const handleCanPlay = useCallback(() => {
    if (isInView) {
      videoRef.current?.play().catch(() => {});
    }
  }, [isInView]);

  return (
    <div
      ref={wrapRef}
      className={cn(
        "group relative w-full overflow-hidden rounded-[3px] bg-espresso",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="img"
      aria-label={alt}
    >
      {/* Poster shown until video can play */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: poster ? `url(${poster})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Lazy video */}
      <video
        ref={videoRef}
        src={srcLoaded ? url : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload={featured ? "metadata" : "none"}
        onCanPlay={handleCanPlay}
        aria-label={alt}
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          transform: isHovered ? "scale(1.03)" : "scale(1.0)",
          filter: isHovered ? "brightness(1.09)" : "brightness(1)",
          transition:
            "transform 700ms cubic-bezier(0.16,1,0.3,1), filter 500ms ease",
        }}
      />

      {/* Bottom gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to top, rgba(13,11,10,0.75) 0%, rgba(13,11,10,0.12) 45%, transparent 70%)",
        }}
      />

      {/* PLAY REEL hover overlay — desktop */}
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center pointer-events-none",
          "transition-opacity duration-300",
          isHovered ? "opacity-100" : "opacity-0"
        )}
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/60 bg-ink/40 backdrop-blur-sm">
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
              <path d="M4 2.5L13 8L4 13.5V2.5Z" fill="white" />
            </svg>
          </div>
          <span className="font-sans text-[9px] tracking-[0.28em] text-cream/90 uppercase">
            Play reel
          </span>
        </div>
      </div>

      {/* Instagram reel icon — bottom-left */}
      <div
        className="absolute bottom-3 left-3 flex items-center gap-1.5 pointer-events-none"
        aria-hidden="true"
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          className="text-cream/60"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
        <span className="font-sans text-[8px] tracking-[0.2em] text-cream/55 uppercase">
          Reel
        </span>
      </div>
    </div>
  );
}
