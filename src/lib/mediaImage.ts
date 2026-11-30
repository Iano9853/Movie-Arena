/**
 * Media Image URL Resolver
 * Supports TMDB bare paths (/abc.jpg), full HTTPS URLs (Metahub, TVMaze, AniList, YouTube),
 * local static assets (/movie_arena_192.png, etc.), and data URIs without broken prefixes.
 */

const LOCAL_ASSET_PREFIXES = [
  "/movie_arena_",
  "/favicon",
  "/apple-touch-icon",
  "/images/",
  "/assets/",
  "/icons/",
  "/posters/",
];

import type { CSSProperties } from "react";

const GRADIENT_PALETTE = [
  "linear-gradient(135deg, rgba(120, 53, 15, 0.92) 0%, #18181b 55%, #000000 100%)",
  "linear-gradient(135deg, rgba(49, 46, 129, 0.92) 0%, #0f172a 55%, #000000 100%)",
  "linear-gradient(135deg, rgba(136, 19, 55, 0.92) 0%, #18181b 55%, #000000 100%)",
  "linear-gradient(135deg, rgba(6, 78, 59, 0.92) 0%, #0f172a 55%, #000000 100%)",
  "linear-gradient(135deg, rgba(22, 78, 99, 0.92) 0%, #18181b 55%, #000000 100%)",
  "linear-gradient(135deg, rgba(88, 28, 135, 0.92) 0%, #18181b 55%, #000000 100%)",
];

export function resolvePosterUrl(
  path?: string | null,
  tmdbSize: string = "w342"
): string | null {
  if (!path || typeof path !== "string") return null;
  const trimmed = path.trim();
  if (!trimmed || trimmed === "null" || trimmed === "undefined") return null;

  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("blob:")
  ) {
    return trimmed;
  }

  if (LOCAL_ASSET_PREFIXES.some((prefix) => trimmed.startsWith(prefix))) {
    return trimmed;
  }

  const normalized = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `https://image.tmdb.org/t/p/${tmdbSize}${normalized}`;
}

export function resolveBackdropUrl(
  path?: string | null,
  tmdbSize: string = "w1280"
): string | null {
  return resolvePosterUrl(path, tmdbSize);
}

export function getPosterFallbackGradient(seed?: string | number | null): CSSProperties {
  const str = String(seed || "Movie Arena");
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0;
  }
  return {
    backgroundImage: GRADIENT_PALETTE[Math.abs(hash) % GRADIENT_PALETTE.length],
  };
}
