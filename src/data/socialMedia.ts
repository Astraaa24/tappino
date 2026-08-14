/**
 * Tappino Social Media Assets — Central Configuration
 *
 * All real Cloudinary-hosted assets for the Instagram gallery.
 * Add, remove, or reorder items here; the layout adjusts automatically.
 *
 * Cloudinary optimisation notes:
 *  • Images: append /f_auto,q_auto,w_<width>/ transformations via helper
 *  • Videos: delivered natively; posters generated via /so_0.0/
 */

export type SocialMediaAsset =
  | {
      id: string;
      type: "video";
      url: string;
      poster: string;
      alt: string;
      featured?: boolean;
      aspectRatio?: "9/16" | "16/9" | "1/1" | "4/5";
    }
  | {
      id: string;
      type: "image";
      url: string;
      alt: string;
      featured?: boolean;
      aspectRatio?: "9/16" | "16/9" | "1/1" | "4/5";
    };

/** Cloudinary base for this account */
const CLD_BASE = "https://res.cloudinary.com/dsqxboxoc";

/** Generate a Cloudinary image URL with responsive optimisations */
export function cldImage(
  path: string,
  { width = 800, quality = "auto", format = "auto" } = {}
): string {
  // path should be like "image/upload/v.../filename.jpg"
  const [prefix, ...rest] = path.split("/upload/");
  return `${prefix}/upload/f_${format},q_${quality},w_${width}/${rest.join(
    "/upload/"
  )}`;
}

/** Generate a video poster URL (first frame at 0s) */
function videoPoster(videoPath: string): string {
  // Convert video URL to image URL for poster
  const path = videoPath.replace(`${CLD_BASE}/video/upload/`, "");
  const baseName = path.replace(/\.[^.]+$/, ""); // strip extension
  return `${CLD_BASE}/video/upload/so_0.0,f_jpg,q_auto,w_800/${baseName}.jpg`;
}

// ─── Raw video paths (relative to Cloudinary base) ───────────────────────────
const V1 = `${CLD_BASE}/video/upload/v1786688513/nagpur__shahar_14050523_115005604_jsoffd.mp4`;
const V2 = `${CLD_BASE}/video/upload/v1786688506/officialtappino_14050523_114955418_denvp0.mp4`;
const V3 = `${CLD_BASE}/video/upload/v1786688505/sonnaaaa08.__14050523_115007134_rwozp3.mp4`;
const V5 = `${CLD_BASE}/video/upload/v1786688505/officialtappino_14050523_115001523_giidfa.mp4`;
const V6 = `${CLD_BASE}/video/upload/v1786688505/adilakhtar7.9_14050523_114956863_bq9ttf.mp4`;
const V7 = `${CLD_BASE}/video/upload/v1786688502/solankicine_14050523_115000081_vn5ahl.mp4`;

// ─── Raw image paths ─────────────────────────────────────────────────────────
const I4_RAW = `${CLD_BASE}/image/upload/v1786688505/officialtappino_14050523_115008693_xem4gl.jpg`;
const I4 = `${CLD_BASE}/image/upload/f_auto,q_auto,w_800/v1786688505/officialtappino_14050523_115008693_xem4gl.jpg`;

// ─── Official logo ────────────────────────────────────────────────────────────
export const TAPPINO_LOGO_URL =
  "https://res.cloudinary.com/dsqxboxoc/image/upload/v1786688501/officialtappino_14050523_114952927_q7nlwe.jpg";

/** Optimised logo — smaller, auto format */
export const TAPPINO_LOGO_OPT =
  "https://res.cloudinary.com/dsqxboxoc/image/upload/f_auto,q_auto,w_320/v1786688501/officialtappino_14050523_114952927_q7nlwe.jpg";

// ─── The gallery data ─────────────────────────────────────────────────────────
export const socialMediaAssets: SocialMediaAsset[] = [
  // MEDIA 01 — Featured video (Nagpur city reel)
  {
    id: "nagpur-city-reel",
    type: "video",
    url: V1,
    poster: videoPoster(V1),
    alt: "Tappino coffee — Nagpur city social reel",
    featured: true,
    aspectRatio: "9/16",
  },
  // MEDIA 02 — Official Tappino reel
  {
    id: "tappino-official-reel",
    type: "video",
    url: V2,
    poster: videoPoster(V2),
    alt: "Tappino coffee social media reel",
    aspectRatio: "9/16",
  },
  // MEDIA 03 — Customer reel
  {
    id: "customer-reel-1",
    type: "video",
    url: V3,
    poster: videoPoster(V3),
    alt: "Tappino coffee customer social media video",
    aspectRatio: "9/16",
  },
  // MEDIA 04 — Instagram image
  {
    id: "tappino-instagram-image",
    type: "image",
    url: I4,
    alt: "Tappino coffee Instagram post",
    aspectRatio: "4/5",
  },
  // MEDIA 05 — Official Tappino second reel
  {
    id: "tappino-official-reel-2",
    type: "video",
    url: V5,
    poster: videoPoster(V5),
    alt: "Tappino coffee social media video",
    aspectRatio: "9/16",
  },
  // MEDIA 06 — User reel
  {
    id: "user-reel-1",
    type: "video",
    url: V6,
    poster: videoPoster(V6),
    alt: "Tappino coffee social media video",
    aspectRatio: "9/16",
  },
  // MEDIA 07 — User reel
  {
    id: "user-reel-2",
    type: "video",
    url: V7,
    poster: videoPoster(V7),
    alt: "Tappino coffee social media video",
    aspectRatio: "9/16",
  },
];
