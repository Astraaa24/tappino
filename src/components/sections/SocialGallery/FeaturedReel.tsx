"use client";

import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { type SocialMediaAsset } from "@/data/socialMedia";

interface FeaturedReelProps {
  asset: Extract<SocialMediaAsset, { type: "video" }>;
  className?: string;
}

export function FeaturedReel({ asset, className }: FeaturedReelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  // Scroll reveal + autoplay
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          const video = videoRef.current;
          if (!video) return;
          if (video.readyState >= 2) {
            video.play().catch(() => {});
          } else {
            video.load();
          }
        } else {
          videoRef.current?.pause();
        }
      },
      { rootMargin: "200px 0px 200px 0px", threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className={cn(
        "group relative overflow-hidden rounded-[3px]",
        "cursor-pointer select-none",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={asset.alt}
      role="img"
    >
      {/* Clip-path reveal animation */}
      <div
        style={{
          clipPath: isRevealed ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
          transition: "clip-path 1.1s cubic-bezier(0.16,1,0.3,1) 0.1s",
          height: "100%",
        }}
      >
        {/* Poster while loading */}
        {!hasLoaded && (
          <div
            className="absolute inset-0"
            aria-hidden="true"
            style={{
              backgroundImage: `url(${asset.poster})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        )}

        <video
          ref={videoRef}
          src={asset.url}
          poster={asset.poster}
          muted
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => {
            setHasLoaded(true);
            videoRef.current?.play().catch(() => {});
          }}
          aria-label={asset.alt}
          className="w-full h-full object-cover"
          style={{
            transform: isHovered ? "scale(1.03)" : "scale(1)",
            filter: isHovered ? "brightness(1.1)" : "brightness(1)",
            transition:
              "transform 700ms cubic-bezier(0.16,1,0.3,1), filter 500ms ease",
          }}
        />

        {/* Gradient overlay — more dramatic for featured */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(to top, rgba(13,11,10,0.85) 0%, rgba(13,11,10,0.25) 40%, transparent 70%)",
          }}
        />

        {/* FEATURED label */}
        <div
          className="absolute top-4 left-4 pointer-events-none"
          aria-hidden="true"
        >
          <span
            className={cn(
              "inline-flex items-center gap-1.5 px-2.5 py-1",
              "bg-burgundy/90 backdrop-blur-sm",
              "font-sans text-[8px] tracking-[0.3em] text-cream uppercase"
            )}
          >
            <span className="block h-1.5 w-1.5 rounded-full bg-cream animate-pulse" />
            Featured Reel
          </span>
        </div>

        {/* Play indicator on hover */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center pointer-events-none",
            "transition-opacity duration-400",
            isHovered ? "opacity-100" : "opacity-0"
          )}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-3">
            <div
              className={cn(
                "flex h-16 w-16 items-center justify-center rounded-full",
                "border-2 border-cream/60 bg-ink/40 backdrop-blur-sm",
                "transition-transform duration-300",
                isHovered ? "scale-100" : "scale-90"
              )}
            >
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
                <path d="M4 2.5L13 8L4 13.5V2.5Z" fill="white" />
              </svg>
            </div>
            <span className="font-sans text-[10px] tracking-[0.35em] text-cream/90 uppercase">
              Play Reel
            </span>
          </div>
        </div>

        {/* Bottom caption */}
        <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                className="text-cream/70 shrink-0"
              >
                <rect
                  x="2"
                  y="2"
                  width="20"
                  height="20"
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <span className="font-sans text-[9px] tracking-[0.2em] text-cream/70 uppercase">
                @officialtappino
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
