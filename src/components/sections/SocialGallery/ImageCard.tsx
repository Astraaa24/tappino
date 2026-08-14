"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

interface ImageCardProps {
  url: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
}

export function ImageCard({ url, alt, className }: ImageCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden rounded-[3px] bg-espresso",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={url}
        alt={alt}
        fill
        className="object-cover"
        style={{
          transform: isHovered ? "scale(1.04)" : "scale(1)",
          filter: isHovered ? "brightness(1.1)" : "brightness(1)",
          transition:
            "transform 700ms cubic-bezier(0.16,1,0.3,1), filter 500ms ease",
        }}
        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
      />

      {/* Bottom gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(to top, rgba(13,11,10,0.65) 0%, transparent 55%)",
        }}
      />

      {/* Instagram hover overlay */}
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center pointer-events-none",
          "transition-opacity duration-300",
          isHovered ? "opacity-100" : "opacity-0"
        )}
        aria-hidden="true"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/60 bg-ink/40 backdrop-blur-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" stroke="white" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="1.5" />
            <circle cx="17.5" cy="6.5" r="1" fill="white" />
          </svg>
        </div>
      </div>

      {/* Post badge — bottom left */}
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
          Post
        </span>
      </div>
    </div>
  );
}
