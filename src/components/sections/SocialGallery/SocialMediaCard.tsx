"use client";

import { type SocialMediaAsset } from "@/data/socialMedia";
import { VideoCard } from "./VideoCard";
import { ImageCard } from "./ImageCard";

interface SocialMediaCardProps {
  asset: SocialMediaAsset;
  className?: string;
}

/**
 * SocialMediaCard — delegates to VideoCard or ImageCard based on asset.type.
 * The parent controls sizing via className (min-h, aspect-ratio, etc.).
 */
export function SocialMediaCard({ asset, className }: SocialMediaCardProps) {
  if (asset.type === "video") {
    return (
      <VideoCard
        url={asset.url}
        poster={asset.poster}
        alt={asset.alt}
        featured={asset.featured}
        className={className}
      />
    );
  }

  return (
    <ImageCard
      url={asset.url}
      alt={asset.alt}
      className={className}
    />
  );
}
