import { useState, useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";
import { sanitizeExternalUrl } from "../lib/safeWeb";

export interface SportStreamPlayerProps {
  url: string;
  title: string;
  backupUrls?: string[];
  onAllFailed?: () => void;
}

export default function SportStreamPlayer({
  url,
  title,
  backupUrls = [],
  onAllFailed
}: SportStreamPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const candidateUrls = Array.from(
    new Set(
      [url, ...(Array.isArray(backupUrls) ? backupUrls : [])]
        .map((s) => String(s || "").trim())
        .filter((s) => s.length > 0 && !s.startsWith("/api/proxy-m3u8?url=undefined"))
    )
  );
  const candidateKey = candidateUrls.join("|");
  const [candidateIdx, setCandidateIdx] = useState<number>(0);
  const activeUrl = candidateUrls[candidateIdx] || url;

  const isMobileTouch =
    typeof window !== "undefined" &&
    (window.innerWidth < 768 || (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0));
  const needsProxyByHost = (u: string) =>
    /jmp2\.uk|pluto\.tv|royalmedia\.co\.ke|d3i6upqaqzosi1\.cloudfront\.net|cloudfront\.net|akamaized\.net|amagi\.tv|livestream\.pbskids\.org|wurl\.com|live\.france24\.com|getaj\.net|cdn-redge\.media|mediatailor|mediapackage|streaming\.onnethn\.com|vodzong\.mjunoon\.tv|bozztv\.com|origin\.dpsgo\.com|c\.mjh\.nz|cgtn\.com|pishow\.tv|ottera\.tv/i.test(
      u
    );
  const unwrapOriginalUrl = (rawUrl: string): string => {
    const trimmed = String(rawUrl || "").trim();
    if (trimmed.startsWith("/api/proxy-m3u8?url=")) {
      try {
        return decodeURIComponent(trimmed.slice("/api/proxy-m3u8?url=".length));
      } catch {
        return trimmed;
      }
    }
    return trimmed;
  };
  const resolvedSourceUrl = unwrapOriginalUrl(activeUrl);
  const [useProxy, setUseProxy] = useState<boolean>(
    () =>
      activeUrl.trim().startsWith("/api/proxy-m3u8") ||
      resolvedSourceUrl.startsWith("http://") ||
      needsProxyByHost(resolvedSourceUrl)
  );
  const autoFallbackTriedRef = useRef<boolean>(false);

  // Define known video iframe embeds & official web live portals
  const isEmbed =
    activeUrl.includes("youtube.com") ||
    activeUrl.includes("youtu.be") ||
    activeUrl.includes("dailymotion.com") ||
    activeUrl.includes("vimeo.com") ||
    activeUrl.includes("twitch.tv") ||
    activeUrl.includes("/embed/") ||
    activeUrl.includes("scoreaxis.com") ||
    activeUrl.includes("citizen.digital/") ||
    activeUrl.includes("ntvkenya.co.ke/");

  const isM3u8 = !isEmbed;

  useEffect(() => {
    setCandidateIdx(0);
  }, [candidateKey]);

  // Connect direct HTTPS first for CORS-open streams; auto-proxy HTTP and CORS-locked CDN feeds
  useEffect(() => {
    autoFallbackTriedRef.current = false;
    setUseProxy(
      activeUrl.trim().startsWith("/api/proxy-m3u8") ||
        resolvedSourceUrl.startsWith("http://") ||
        needsProxyByHost(resolvedSourceUrl)
    );
  }, [activeUrl, resolvedSourceUrl]);

  useEffect(() => {
    setLoadError(null);
    setIsBuffering(false);
    let hls: any = null;
    let cleanupHandlers: (() => void) | undefined;
    let effectCancelled = false;

    if (isM3u8 && videoRef.current) {
      const video = videoRef.current;
      const trimmedUrl = resolvedSourceUrl.trim();
      const mustProxyHttp =
        (typeof window !== "undefined" &&
          window.location.protocol === "https:" &&
          trimmedUrl.startsWith("http://")) ||
        needsProxyByHost(trimmedUrl);
      const finalUrl =
        (useProxy || mustProxyHttp) && trimmedUrl.startsWith("http")
          ? `${window.location.origin}/api/proxy-m3u8?url=${encodeURIComponent(trimmedUrl)}`
          : activeUrl.trim();

      let retryTimer: ReturnType<typeof setTimeout> | null = null;
      let watchdogTimer: ReturnType<typeof setInterval> | null = null;
      let destroyed = false;

      const onWaiting = () => setIsBuffering(true);
      const onPlaying = () => setIsBuffering(false);
      video.addEventListener("waiting", onWaiting);
      video.addEventListener("playing", onPlaying);

      const startStream = async () => {
        setIsBuffering(true);
        let HlsModule: any = null;
        try {
          const mod = await import("hls.js");
          HlsModule = mod.default || mod;
        } catch {
          HlsModule = null;
        }

        if (effectCancelled || destroyed) return;

        if (HlsModule && HlsModule.isSupported()) {
          hls = new HlsModule({
            enableWorker: false,
            lowLatencyMode: false,
            liveSyncDurationCount: isMobileTouch ? 2 : 3,
            liveMaxLatencyDurationCount: isMobileTouch ? 6 : 10,
            capLevelToPlayerSize: true,
            startLevel: isMobileTouch ? 0 : -1,
            abrEwmaDefaultEstimate: isMobileTouch ? 450_000 : 1_100_000,
            maxBufferLength: isMobileTouch ? 8 : 20,
            maxMaxBufferLength: isMobileTouch ? 16 : 32,
            backBufferLength: isMobileTouch ? 8 : 30,
            maxBufferSize: (isMobileTouch ? 10 : 28) * 1000 * 1000,
            maxBufferHole: 0.8,
            nudgeOffset: 0.3,
            nudgeMaxRetry: 8,
            manifestLoadingMaxRetry: 2,
            manifestLoadingTimeOut: 12000,
            manifestLoadingRetryDelay: 700,
            levelLoadingMaxRetry: 2,
            levelLoadingTimeOut: 12000,
            levelLoadingRetryDelay: 700,
            fragLoadingMaxRetry: 2,
            fragLoadingTimeOut: 12000,
            fragLoadingRetryDelay: 600,
            appendErrorMaxRetry: 3
          });
          if (isMobileTouch) hls.autoLevelCapping = 1;
          hls.loadSource(finalUrl);
          hls.attachMedia(video);

          hls.on(HlsModule.Events.MANIFEST_PARSED, () => {
            setIsBuffering(false);
            video.play().catch((e) => {
              console.log("Hls playback auto-play request deferred", e);
            });
          });

          let networkRetries = 0;
          let mediaRecoveries = 0;
          let lastTime = -1;
          let stuckTicks = 0;

          hls.on(HlsModule.Events.FRAG_BUFFERED, () => {
            networkRetries = 0;
            mediaRecoveries = 0;
            stuckTicks = 0;
            setIsBuffering(false);
          });

          watchdogTimer = setInterval(() => {
            if (
              destroyed ||
              !hls ||
              video.paused ||
              video.ended ||
              (typeof document !== "undefined" && document.visibilityState === "hidden")
            )
              return;
            const ct = video.currentTime;
            if (lastTime >= 0 && Math.abs(ct - lastTime) < 0.05) {
              stuckTicks++;
              if (stuckTicks >= 2) {
                const buffered = video.buffered;
                let nudged = false;
                for (let i = 0; i < buffered.length; i++) {
                  if (buffered.start(i) > ct + 0.05 && buffered.start(i) - ct < 6) {
                    video.currentTime = buffered.start(i) + 0.15;
                    video.play().catch(() => {});
                    nudged = true;
                    break;
                  }
                }
                if (!nudged) {
                  hls.startLoad(-1);
                  video.play().catch(() => {});
                }
                if (stuckTicks >= 5) {
                  stuckTicks = 0;
                  if (hls.currentLevel > 0) {
                    hls.currentLevel = 0;
                  } else {
                    hls.recoverMediaError();
                  }
                }
              }
            } else {
              stuckTicks = 0;
              setIsBuffering(false);
            }
            lastTime = ct;
          }, 3000);

          hls.on(HlsModule.Events.ERROR, (_event: any, data: any) => {
            if (destroyed) return;
            if (!data.fatal) {
              if (
                data.details === HlsModule.ErrorDetails.BUFFER_STALLED_ERROR ||
                data.details === HlsModule.ErrorDetails.BUFFER_NUDGE_ON_STALL
              ) {
                const buffered = video.buffered;
                if (buffered.length > 0) {
                  const ct = video.currentTime;
                  for (let i = 0; i < buffered.length; i++) {
                    if (buffered.start(i) > ct && buffered.start(i) - ct < 6) {
                      video.currentTime = buffered.start(i) + 0.15;
                      video.play().catch(() => {});
                      break;
                    }
                  }
                }
              }
              return;
            }
            switch (data.type) {
              case HlsModule.ErrorTypes.NETWORK_ERROR:
                if (networkRetries < 2) {
                  networkRetries++;
                  const delay = Math.min(1600, 500 * networkRetries);
                  if (retryTimer) clearTimeout(retryTimer);
                  retryTimer = setTimeout(() => {
                    if (!destroyed) hls?.startLoad(-1);
                  }, delay);
                } else if (
                  !mustProxyHttp &&
                  trimmedUrl.startsWith("https://") &&
                  !autoFallbackTriedRef.current
                ) {
                  autoFallbackTriedRef.current = true;
                  setUseProxy((prev) => !prev);
                  hls?.destroy();
                } else if (candidateIdx + 1 < candidateUrls.length) {
                  hls?.destroy();
                  setCandidateIdx((prev) => prev + 1);
                } else {
                  setIsBuffering(false);
                  setLoadError(
                    "Stream connection timed out or is temporarily offline. Try switching mode or choosing another channel."
                  );
                  onAllFailed?.();
                  hls?.destroy();
                }
                break;
              case HlsModule.ErrorTypes.MEDIA_ERROR:
                if (mediaRecoveries < 2) {
                  mediaRecoveries++;
                  hls?.recoverMediaError();
                } else if (candidateIdx + 1 < candidateUrls.length) {
                  hls?.destroy();
                  setCandidateIdx((prev) => prev + 1);
                } else {
                  setIsBuffering(false);
                  setLoadError(
                    "Stream media decoder hit an interruption. Please try another channel or backup server."
                  );
                  onAllFailed?.();
                  hls?.destroy();
                }
                break;
              default:
                if (
                  !mustProxyHttp &&
                  trimmedUrl.startsWith("https://") &&
                  !autoFallbackTriedRef.current
                ) {
                  autoFallbackTriedRef.current = true;
                  setUseProxy((prev) => !prev);
                  hls?.destroy();
                } else if (candidateIdx + 1 < candidateUrls.length) {
                  hls?.destroy();
                  setCandidateIdx((prev) => prev + 1);
                } else {
                  setIsBuffering(false);
                  setLoadError(
                    "Stream connection timed out or is temporarily offline. Try switching mode or choosing another channel."
                  );
                  onAllFailed?.();
                  hls?.destroy();
                }
                break;
            }
          });

          cleanupHandlers = () => {
            destroyed = true;
            if (retryTimer) clearTimeout(retryTimer);
            if (watchdogTimer) clearInterval(watchdogTimer);
            video.removeEventListener("waiting", onWaiting);
            video.removeEventListener("playing", onPlaying);
            hls?.destroy();
            try {
              video.pause();
              video.removeAttribute("src");
              video.load();
            } catch {}
          };
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          const onLoadedMetadata = () => {
            setIsBuffering(false);
            video.play().catch((e) => console.log("HTML5 native video autoplay trace:", e));
          };
          const onNativeError = () => {
            setIsBuffering(false);
            if (!mustProxyHttp && trimmedUrl.startsWith("https://") && !autoFallbackTriedRef.current) {
              autoFallbackTriedRef.current = true;
              setUseProxy((prev) => !prev);
              return;
            }
            if (candidateIdx + 1 < candidateUrls.length) {
              setCandidateIdx((prev) => prev + 1);
              return;
            }
            setLoadError(
              "Native stream player failed to decode this link. Please try switching mode or another channel."
            );
            onAllFailed?.();
          };
          video.addEventListener("loadedmetadata", onLoadedMetadata);
          video.addEventListener("error", onNativeError);
          video.src = finalUrl;
          video.load();
          cleanupHandlers = () => {
            destroyed = true;
            video.removeEventListener("waiting", onWaiting);
            video.removeEventListener("playing", onPlaying);
            video.removeEventListener("loadedmetadata", onLoadedMetadata);
            video.removeEventListener("error", onNativeError);
            hls?.destroy();
            try {
              video.pause();
              video.removeAttribute("src");
              video.load();
            } catch {}
          };
        } else {
          setIsBuffering(false);
          setLoadError("Unable to initialize stream decoder on this browser.");
          cleanupHandlers = () => {
            destroyed = true;
            video.removeEventListener("waiting", onWaiting);
            video.removeEventListener("playing", onPlaying);
          };
        }
      };

      startStream();

      return () => {
        effectCancelled = true;
        destroyed = true;
        if (retryTimer) clearTimeout(retryTimer);
        if (watchdogTimer) clearInterval(watchdogTimer);
        video.removeEventListener("waiting", onWaiting);
        video.removeEventListener("playing", onPlaying);
        if (cleanupHandlers) cleanupHandlers();
        else hls?.destroy();
      };
    }

    return () => {
      effectCancelled = true;
      if (hls) hls.destroy();
    };
  }, [activeUrl, resolvedSourceUrl, isM3u8, useProxy, isMobileTouch, candidateIdx, candidateUrls.length]);

  if (isEmbed) {
    const safeEmbedUrl = sanitizeExternalUrl(activeUrl) || "";
    const watchHref = safeEmbedUrl.includes("youtube-nocookie.com/embed/")
      ? safeEmbedUrl
          .replace("https://www.youtube-nocookie.com/embed/", "https://www.youtube.com/watch?v=")
          .replace("live_stream?channel=", "")
          .split("?")[0]
      : safeEmbedUrl;
    const directWatchHref = safeEmbedUrl.includes("live_stream?channel=")
      ? `https://www.youtube.com/channel/${safeEmbedUrl.split("live_stream?channel=")[1].split("&")[0]}/live`
      : watchHref;
    return (
      <div className="relative w-full h-full bg-black">
        <iframe
          key={safeEmbedUrl}
          src={safeEmbedUrl}
          title={title}
          className="w-full h-full bg-black border-0"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
        {directWatchHref && (
          <a
            href={directWatchHref}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 right-3 z-20 bg-black/80 hover:bg-black text-zinc-200 hover:text-white px-2.5 py-1 rounded-lg border border-white/15 text-[10px] font-bold transition-colors"
          >
            Open Live ↗
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-black flex items-center justify-center">
      {isM3u8 && (
        <button
          onClick={() => {
            autoFallbackTriedRef.current = false;
            setUseProxy((prev) => !prev);
          }}
          className="absolute top-3 right-3 z-20 bg-black/85 hover:bg-neutral-900/90 px-2.5 py-1 rounded-xl border border-white/10 text-[9px] font-mono font-bold text-zinc-300 hover:text-white flex items-center gap-1.5 shadow-lg cursor-pointer select-none transition-colors"
          title="Click to switch between proxied (Cloud) and direct (Browser) stream decoding"
        >
          <span className={`w-1.5 h-1.5 rounded-full ${useProxy ? "bg-emerald-500" : "bg-sky-500"}`}></span>
          <span>MODE: {useProxy ? "CLOUD RELAY" : "DIRECT FAST"}</span>
        </button>
      )}

      {isBuffering && !loadError && (
        <div className="pointer-events-none absolute top-3 left-3 z-20 bg-black/85 px-3 py-1.5 rounded-xl border border-sky-500/30 text-sky-300 text-[11px] font-mono flex items-center gap-2">
          <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-400" />
          <span>Connecting stream...</span>
        </div>
      )}

      {loadError ? (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-zinc-950 p-6 text-center space-y-4">
          <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center text-xl font-bold">
            !
          </div>
          <div className="max-w-md space-y-2">
            <h5 className="font-bold text-sm text-white uppercase tracking-wider">Stream Connection Failed</h5>
            <p className="text-xs text-zinc-400 leading-relaxed">{loadError}</p>
            {isM3u8 && (
              <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    autoFallbackTriedRef.current = false;
                    setLoadError(null);
                    setUseProxy((prev) => !prev);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-black text-xs font-bold cursor-pointer transition-colors"
                >
                  {useProxy ? "Try Direct Fast Mode" : "Retry via Cloud Relay"}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : null}
      <video
        ref={videoRef}
        controls
        autoPlay
        playsInline
        className="w-full h-full bg-black object-contain focus:outline-none"
        poster="/movie_arena_icon.webp"
      />
    </div>
  );
}
