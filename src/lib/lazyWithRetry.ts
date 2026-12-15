import { lazy, ComponentType, LazyExoticComponent } from "react";

const RELOAD_STORAGE_KEY = "arena_chunk_recovery_ts";
const RELOAD_COOLDOWN_MS = 25_000;

export function isChunkLoadError(error: unknown): boolean {
  const msg = String(
    error && typeof error === "object" && "message" in error
      ? (error as { message?: unknown }).message
      : error || ""
  ).toLowerCase();
  const name = String(
    error && typeof error === "object" && "name" in error
      ? (error as { name?: unknown }).name
      : ""
  ).toLowerCase();

  return (
    name === "chunkloaderror" ||
    msg.includes("failed to fetch dynamically imported module") ||
    msg.includes("importing a module script failed") ||
    msg.includes("error loading dynamically imported module") ||
    msg.includes("loading chunk") ||
    msg.includes("unable to preload css") ||
    msg.includes("dynamically imported module")
  );
}

export async function purgeStalePwaCaches(): Promise<void> {
  try {
    if (typeof window !== "undefined" && "caches" in window) {
      const keys = await window.caches.keys();
      await Promise.all(keys.map((k) => window.caches.delete(k).catch(() => false)));
    }
    if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        await reg.update().catch(() => {});
        if (reg.waiting) {
          reg.waiting.postMessage({ type: "SKIP_WAITING" });
        }
      }
    }
  } catch {}
}

export function canTriggerChunkReload(): boolean {
  try {
    if (typeof window === "undefined") return false;
    const raw = window.sessionStorage.getItem(RELOAD_STORAGE_KEY);
    const lastTs = raw ? Number(raw) : 0;
    return !Number.isFinite(lastTs) || Date.now() - lastTs > RELOAD_COOLDOWN_MS;
  } catch {
    return false;
  }
}

export function markChunkReloadAttempt(): void {
  try {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(RELOAD_STORAGE_KEY, String(Date.now()));
    }
  } catch {}
}

export function clearChunkReloadAttempt(): void {
  try {
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(RELOAD_STORAGE_KEY);
    }
  } catch {}
}

export function triggerCleanChunkReload(): void {
  if (typeof window === "undefined") return;
  markChunkReloadAttempt();
  void purgeStalePwaCaches().finally(() => {
    window.location.reload();
  });
}

export function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>
): LazyExoticComponent<T> {
  return lazy(async () => {
    try {
      const mod = await importer();
      clearChunkReloadAttempt();
      return mod;
    } catch (firstError) {
      // Retry once after a short backoff in case of a transient network hiccup
      await new Promise((r) => setTimeout(r, 300));
      try {
        const mod = await importer();
        clearChunkReloadAttempt();
        return mod;
      } catch (secondError) {
        if (isChunkLoadError(secondError) && canTriggerChunkReload()) {
          triggerCleanChunkReload();
          // Hold Suspense spinner cleanly while the browser reloads fresh build assets
          return new Promise<{ default: T }>(() => {});
        }
        throw secondError;
      }
    }
  });
}
