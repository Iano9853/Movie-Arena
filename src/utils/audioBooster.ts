// 🔊 Cinema Audio Booster & Dialogue Clarifier Engine
// Safely enhances same-origin / CORS-enabled media without muting cross-origin streams or iOS Safari HLS videos

import { isIosDevice } from "../lib/safeWeb";

let audioCtx: AudioContext | null = null;
let gainNode: GainNode | null = null;
let compressorNode: DynamicsCompressorNode | null = null;
let speechFilterNode: BiquadFilterNode | null = null;
const connectedElements = new WeakSet<HTMLMediaElement>();
let currentGainMultiplier = 1.0; // Safe 100% default until user enables boost explicitly
let isDialogueClarifierEnabled = false;

function canSafelyRouteThroughWebAudio(mediaElement: HTMLMediaElement): boolean {
  if (typeof window === "undefined") return false;
  // iOS/iPadOS WebKit notoriously mutes native HLS (<video>) when attached to createMediaElementSource
  if (isIosDevice() && mediaElement.tagName === "VIDEO") {
    return false;
  }

  const src = (mediaElement.currentSrc || mediaElement.src || "").trim();
  if (!src) return false;

  // blob:/data: and same-origin proxied paths (/api/...) are always safe
  if (src.startsWith("blob:") || src.startsWith("data:") || src.startsWith("/")) {
    return true;
  }

  try {
    const parsed = new URL(src, window.location.origin);
    if (parsed.origin === window.location.origin) {
      return true;
    }
    // External cross-origin streams without explicit CORS attribute would be zero-silenced by Web Audio API
    return mediaElement.crossOrigin === "anonymous";
  } catch {
    return false;
  }
}

export function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function ensureBoosterChain(ctx: AudioContext) {
  if (!speechFilterNode) {
    speechFilterNode = ctx.createBiquadFilter();
    speechFilterNode.type = "peaking";
    speechFilterNode.frequency.setValueAtTime(2800, ctx.currentTime);
    speechFilterNode.Q.setValueAtTime(1.2, ctx.currentTime);
    speechFilterNode.gain.setValueAtTime(isDialogueClarifierEnabled ? 6.0 : 0.0, ctx.currentTime);
  }
  if (!compressorNode) {
    compressorNode = ctx.createDynamicsCompressor();
    compressorNode.threshold.setValueAtTime(-20, ctx.currentTime);
    compressorNode.knee.setValueAtTime(25, ctx.currentTime);
    compressorNode.ratio.setValueAtTime(8, ctx.currentTime);
    compressorNode.attack.setValueAtTime(0.003, ctx.currentTime);
    compressorNode.release.setValueAtTime(0.2, ctx.currentTime);
  }
  if (!gainNode) {
    gainNode = ctx.createGain();
    gainNode.gain.value = currentGainMultiplier;
    speechFilterNode.connect(compressorNode);
    compressorNode.connect(gainNode);
    gainNode.connect(ctx.destination);
  }
}

// Global interaction listener ONLY resumes an already-active AudioContext without touching raw <audio>/<video> elements
if (typeof window !== "undefined") {
  const resumeActiveCtxOnly = () => {
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  };

  window.addEventListener("click", resumeActiveCtxOnly, { passive: true });
  window.addEventListener("touchstart", resumeActiveCtxOnly, { passive: true });
  window.addEventListener("keydown", resumeActiveCtxOnly, { passive: true });
}

/**
 * Connects a compatible HTMLMediaElement (video or audio) to our high-gain master chain.
 * Leaves cross-origin or iOS native video untouched so playback audio is never silenced.
 */
export function connectMediaElementToBooster(mediaElement: HTMLMediaElement) {
  try {
    mediaElement.volume = 1.0;

    if (!canSafelyRouteThroughWebAudio(mediaElement)) {
      return;
    }

    const ctx = getAudioContext();
    if (!ctx) return;

    if (connectedElements.has(mediaElement)) {
      return;
    }

    ensureBoosterChain(ctx);
    const source = ctx.createMediaElementSource(mediaElement);
    if (speechFilterNode) {
      source.connect(speechFilterNode);
    }

    connectedElements.add(mediaElement);
  } catch (err) {
    console.debug("[Audio Booster] Media connection notice:", err);
  }
}

/**
 * Set master gain volume multiplier (1.0 = 100%, 2.0 = 200%, 2.5 = 250%, 3.0 = 300%, 4.0 = 400%)
 */
export function setMasterAudioGain(multiplier: number) {
  try {
    currentGainMultiplier = Math.max(0.5, Math.min(4.0, multiplier));
    // If user keeps standard 1.0x gain without clarifier, do not create an AudioContext unnecessarily
    if (currentGainMultiplier <= 1.0 && !isDialogueClarifierEnabled && !audioCtx) {
      return;
    }
    const ctx = getAudioContext();
    if (!ctx) return;
    ensureBoosterChain(ctx);
    if (gainNode) {
      gainNode.gain.setTargetAtTime(currentGainMultiplier, ctx.currentTime, 0.05);
    }

    if (currentGainMultiplier > 1.0 && typeof document !== "undefined") {
      const mediaList = document.querySelectorAll<HTMLMediaElement>("video, audio");
      mediaList.forEach((el) => {
        try {
          el.volume = 1.0;
          connectMediaElementToBooster(el);
        } catch {}
      });
    }
  } catch (err) {
    console.warn("[Audio Booster] Gain set error:", err);
  }
}

/**
 * Toggle Dialogue Voice Clarifier (+6dB vocal presence boost)
 */
export function setDialogueClarifier(enabled: boolean) {
  try {
    isDialogueClarifierEnabled = enabled;
    if (!enabled && currentGainMultiplier <= 1.0 && !audioCtx) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    ensureBoosterChain(ctx);
    if (speechFilterNode) {
      speechFilterNode.gain.setTargetAtTime(enabled ? 6.0 : 0.0, ctx.currentTime, 0.05);
    }
    if (enabled && typeof document !== "undefined") {
      const mediaList = document.querySelectorAll<HTMLMediaElement>("video, audio");
      mediaList.forEach((el) => {
        try {
          connectMediaElementToBooster(el);
        } catch {}
      });
    }
  } catch {}
}

export function getCurrentAudioBoost(): { volumeMultiplier: number; isDialogueClarified: boolean } {
  return {
    volumeMultiplier: currentGainMultiplier,
    isDialogueClarified: isDialogueClarifierEnabled,
  };
}

/**
 * Quick 1-tap Movie Audio Maximizer
 */
export function maximizeMovieVolume(): number {
  setDialogueClarifier(true);
  setMasterAudioGain(3.0);
  if (typeof document !== "undefined") {
    const mediaList = document.querySelectorAll<HTMLMediaElement>("video, audio");
    mediaList.forEach((el) => {
      try {
        el.volume = 1.0;
        el.muted = false;
        connectMediaElementToBooster(el);
      } catch {}
    });
  }
  return 300;
}
