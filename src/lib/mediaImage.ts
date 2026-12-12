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

import type { CSSProperties, SyntheticEvent } from "react";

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

export function buildProxyMediaImageUrl(opts: {
  url?: string | null;
  path?: string | null;
  title?: string | null;
  mediaType?: "movie" | "tv" | string;
  id?: string | number | null;
  size?: string;
  kind?: "poster" | "backdrop";
}): string {
  const params = new URLSearchParams();
  if (opts.url && opts.url.startsWith("https://")) params.set("url", opts.url);
  if (opts.path && opts.path.startsWith("/")) params.set("path", opts.path);
  if (opts.size) params.set("size", opts.size);
  if (opts.title) params.set("title", opts.title);
  if (opts.mediaType) params.set("type", opts.mediaType);
  if (opts.id !== undefined && opts.id !== null) params.set("id", String(opts.id));
  if (opts.kind) params.set("kind", opts.kind);
  return `/api/media/image?${params.toString()}`;
}

export function handleMediaImageError(
  e: SyntheticEvent<HTMLImageElement>,
  opts?: {
    title?: string | null;
    mediaType?: "movie" | "tv" | string;
    id?: string | number | null;
    size?: string;
    kind?: "poster" | "backdrop";
    fallbackPath?: string | null;
  }
): void {
  const img = e.currentTarget;
  const currentSrc = img.getAttribute("src") || "";

  // First fallback: route through server /api/media/image proxy + TMDB title/id recovery
  if (!img.dataset.proxyTried) {
    img.dataset.proxyTried = "1";
    const proxyUrl = buildProxyMediaImageUrl({
      url: currentSrc.startsWith("https://") ? currentSrc : undefined,
      path: opts?.fallbackPath && opts.fallbackPath.startsWith("/") ? opts.fallbackPath : undefined,
      title: opts?.title || img.alt || "",
      mediaType: opts?.mediaType || "movie",
      id: opts?.id,
      size: opts?.size || (opts?.kind === "backdrop" ? "w780" : "w342"),
      kind: opts?.kind || "poster",
    });
    if (proxyUrl && proxyUrl !== currentSrc) {
      img.src = proxyUrl;
      return;
    }
  }

  // Second fallback: hide broken img so gradient card displays instead of Movie Arena logo
  img.style.display = "none";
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
