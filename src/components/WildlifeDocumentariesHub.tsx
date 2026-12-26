import React, { useState, useEffect, useRef } from "react";
import Hls from "hls.js";
import { 
  Play, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Sparkles, 
  Compass, 
  Search, 
  RefreshCw, 
  Zap
} from "lucide-react";
import { setMasterAudioGain, setDialogueClarifier, maximizeMovieVolume } from "../utils/audioBooster";
import { isAnyFullscreen, requestAnyFullscreen, exitAnyFullscreen, isSmartTvBrowser, isTvModeRequestedInUrl } from "../lib/smartTv";
import { shouldAutoProxyStream } from "../lib/streamProxy";

export interface WildlifeDoc {
  id: string;
  title: string;
  studio: string;
  category: string;
  year: number;
  duration: string;
  narrator?: string;
  badge: string;
  rating: number;
  thumbnail: string;
  description: string;
  streamUrl: string;
  servers?: {
    server1: string;
    server2?: string;
    server3?: string;
  };
}

interface WildlifeDocumentariesHubProps {
  onBackToFootball?: () => void;
  standalone?: boolean;
  isDataSaver?: boolean;
  bufferStrategy?: string;
  onPlaybackStateChange?: (isPlaying: boolean) => void;
  onCastToTv?: (doc: { id: string; title: string; url: string }) => void;
  remoteDocRequest?: { id?: string; url?: string; title?: string; seq: number } | null;
}

export default function WildlifeDocumentariesHub({
  onBackToFootball,
  standalone = false,
  isDataSaver = false,
  bufferStrategy = "balanced",
  onPlaybackStateChange,
  onCastToTv,
  remoteDocRequest
}: WildlifeDocumentariesHubProps) {
  const isMobileTouch = typeof window !== "undefined" && (window.innerWidth < 768 || (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0));
  const [documentaries, setDocumentaries] = useState<WildlifeDoc[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeDoc, setActiveDoc] = useState<WildlifeDoc | null>(null);
  const [shouldAutoPlay, setShouldAutoPlay] = useState<boolean>(() => standalone && !isMobileTouch);
  const [selectedStudio, setSelectedStudio] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeServer, setActiveServer] = useState<"server1" | "server2" | "server3">("server3");
  const [audioGain, setAudioGain] = useState<number>(100);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volumeFeedback, setVolumeFeedback] = useState<string | null>(null);
  const [useProxyFallback, setUseProxyFallback] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [visibleDocsLimit, setVisibleDocsLimit] = useState<number>(() => (isMobileTouch ? 12 : 32));

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const playerStageRef = useRef<HTMLDivElement | null>(null);
  const docsAbortRef = useRef<AbortController | null>(null);

  const isTvEnv = typeof window !== "undefined" && (isSmartTvBrowser() || isTvModeRequestedInUrl());
  // Prefer HLS.js first on Smart TVs for consistent playback across demuxed streams
  const [preferNativeHls, setPreferNativeHls] = useState<boolean>(false);
  const decoderFlipTriedRef = useRef<boolean>(false);
  const [streamError, setStreamError] = useState<string | null>(null);
  const failedServersRef = useRef<Set<string>>(new Set());
  const triedProxyFlipRef = useRef<boolean>(false);

  // Fetch documentaries from API
  const fetchDocumentaries = async () => {
    if (docsAbortRef.current) docsAbortRef.current.abort();
    const controller = new AbortController();
    docsAbortRef.current = controller;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append("search", searchQuery);
      if (selectedStudio !== "all") params.append("studio", selectedStudio);
      if (selectedCategory !== "all") params.append("category", selectedCategory);

      const res = await fetch(`/api/wildlife/documentaries?${params.toString()}`, { signal: controller.signal });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.documentaries)) {
          setDocumentaries(data.documentaries);
          if (data.documentaries.length > 0 && (!activeDoc || !data.documentaries.some((d: WildlifeDoc) => d.id === activeDoc.id))) {
            setActiveDoc(data.documentaries[0]);
            setActiveServer("server3");
          }
        }
      }
    } catch (err: any) {
      if (err?.name !== "AbortError") {
        console.warn("Wildlife docs fetch blip:", err);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocumentaries();
    return () => {
      docsAbortRef.current?.abort();
    };
  }, [selectedStudio, selectedCategory]);

  useEffect(() => {
    onPlaybackStateChange?.(Boolean(activeDoc && shouldAutoPlay));
    return () => {
      onPlaybackStateChange?.(false);
    };
  }, [activeDoc, shouldAutoPlay, onPlaybackStateChange]);

  // Compute active stream URL & ensure YouTube embeds always loop continuously
  const activeStreamUrl = React.useMemo(() => {
    const raw =
      !activeDoc
        ? "https://dqga3jatxofgx.cloudfront.net/WildEarth.m3u8"
        : (activeDoc.servers && activeDoc.servers[activeServer]) || activeDoc.streamUrl;

    if (raw.includes("youtube.com/embed/") || raw.includes("youtube-nocookie.com/embed/")) {
      try {
        const parsed = new URL(raw);
        const idMatch = parsed.pathname.match(/\/embed\/([^?&/]+)/);
        const vidId = idMatch?.[1];
        if (vidId && !parsed.searchParams.has("loop")) {
          parsed.searchParams.set("loop", "1");
          parsed.searchParams.set("playlist", vidId);
        }
        if (!parsed.searchParams.has("playsinline")) {
          parsed.searchParams.set("playsinline", "1");
        }
        if (!parsed.searchParams.has("enablejsapi")) {
          parsed.searchParams.set("enablejsapi", "1");
        }
        if (typeof window !== "undefined" && !parsed.searchParams.has("origin")) {
          parsed.searchParams.set("origin", window.location.origin);
        }
        return parsed.toString();
      } catch {
        const idMatch = raw.match(/\/embed\/([^?&/]+)/);
        const vidId = idMatch?.[1];
        const params: string[] = [];
        if (vidId && !raw.includes("loop=1")) params.push(`loop=1&playlist=${encodeURIComponent(vidId)}`);
        if (!raw.includes("playsinline=")) params.push("playsinline=1");
        if (!raw.includes("enablejsapi=")) params.push("enablejsapi=1");
        if (typeof window !== "undefined" && !raw.includes("origin=")) {
          params.push(`origin=${encodeURIComponent(window.location.origin)}`);
        }
        if (params.length > 0) {
          const sep = raw.includes("?") ? "&" : "?";
          return `${raw}${sep}${params.join("&")}`;
        }
      }
    }
    return raw;
  }, [activeDoc, activeServer]);

  const isEmbed = React.useMemo(() => {
    return activeStreamUrl.includes("youtube.com") ||
           activeStreamUrl.includes("youtube-nocookie.com") ||
           activeStreamUrl.includes("youtu.be") ||
           activeStreamUrl.includes("/embed/");
  }, [activeStreamUrl]);

  // Attach video stream using Hls.js for HLS streams (with direct HTTPS first, proxy fallback & mobile light buffers)
  useEffect(() => {
    setStreamError(null);
    setIsBuffering(false);
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    if (isEmbed || !shouldAutoPlay) return;

    const video = videoRef.current;
    if (!video || !activeStreamUrl) return;

    video.volume = 1.0;
    video.muted = isMuted;

    let destroyed = false;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let startupTimer: ReturnType<typeof setTimeout> | null = null;
    let watchdogTimer: ReturnType<typeof setInterval> | null = null;
    let loadedHandler: (() => void) | null = null;

    const clearStartupTimer = () => {
      if (startupTimer) {
        clearTimeout(startupTimer);
        startupTimer = null;
      }
    };

    const safePlay = () => {
      if (destroyed || !video) return;
      video.play().catch(() => {});
    };

    const onWaiting = () => setIsBuffering(true);
    const onPlaying = () => {
      clearStartupTimer();
      setIsBuffering(false);
    };
    const onLoadedData = () => {
      if (video.readyState >= 2 || video.currentTime > 0) {
        clearStartupTimer();
        setIsBuffering(false);
      }
    };
    video.addEventListener("waiting", onWaiting);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("loadeddata", onLoadedData);

    const lowData = isDataSaver || bufferStrategy === "data_saver" || isMobileTouch;
    const mustProxy = shouldAutoProxyStream(activeStreamUrl);
    const effectiveStreamUrl = ((useProxyFallback || mustProxy) && activeStreamUrl.startsWith("http"))
      ? `${window.location.origin}/api/proxy-m3u8?url=${encodeURIComponent(activeStreamUrl)}${isTvEnv ? "&tv=1" : ""}`
      : activeStreamUrl;

    const nativeHlsCapable = Boolean(video.canPlayType("application/vnd.apple.mpegurl"));
    let nativeErrorHandler: (() => void) | null = null;

    const triggerStartupFallback = () => {
      if (destroyed) return;
      if (video.readyState >= 2 && video.currentTime > 0.25 && !video.paused) return;
      clearStartupTimer();
      if (hlsRef.current) {
        try { hlsRef.current.destroy(); } catch {}
        hlsRef.current = null;
      }
      if (!useProxyFallback && !mustProxy && !triedProxyFlipRef.current) {
        triedProxyFlipRef.current = true;
        setUseProxyFallback(true);
        return;
      }
      if (preferNativeHls && !decoderFlipTriedRef.current && Hls.isSupported()) {
        decoderFlipTriedRef.current = true;
        setPreferNativeHls(false);
        return;
      }
      failedServersRef.current.add(activeServer);
      const candidates: ("server1" | "server2" | "server3")[] = ["server1", "server2", "server3"];
      const next = candidates.find(c => c !== activeServer && !failedServersRef.current.has(c) && activeDoc?.servers?.[c]);
      if (next) {
        triedProxyFlipRef.current = false;
        setUseProxyFallback(false);
        setActiveServer(next);
        return;
      }
      setIsBuffering(false);
      setStreamError("Wildlife stream took too long to respond. Tap Retry or try another documentary channel.");
    };

    const armStartupTimer = () => {
      clearStartupTimer();
      setIsBuffering(true);
      startupTimer = setTimeout(triggerStartupFallback, 6500);
    };

    if (preferNativeHls && nativeHlsCapable && activeStreamUrl.includes(".m3u8")) {
      let noVideoTicks = 0;
      loadedHandler = () => {
        clearStartupTimer();
        setIsBuffering(false);
        safePlay();
      };
      nativeErrorHandler = () => {
        clearStartupTimer();
        setIsBuffering(false);
        if (!decoderFlipTriedRef.current && Hls.isSupported()) {
          decoderFlipTriedRef.current = true;
          setPreferNativeHls(false);
          return;
        }
        if (!useProxyFallback && !mustProxy && !triedProxyFlipRef.current) {
          triedProxyFlipRef.current = true;
          setUseProxyFallback(true);
          return;
        }
        setStreamError("TV video decoder hit an issue. Tap Decoder to switch or try another backup server.");
      };
      video.addEventListener("loadedmetadata", loadedHandler);
      video.addEventListener("error", nativeErrorHandler);
      video.src = effectiveStreamUrl;
      video.load();
      safePlay();
      armStartupTimer();
      watchdogTimer = setInterval(() => {
        if (destroyed || !video || video.paused || video.ended) return;
        if (video.currentTime > 1.2 && video.videoWidth === 0) {
          noVideoTicks++;
          if (noVideoTicks >= 2 && !decoderFlipTriedRef.current && Hls.isSupported()) {
            decoderFlipTriedRef.current = true;
            setPreferNativeHls(false);
          }
        } else {
          noVideoTicks = 0;
        }
      }, 2000);
    } else if (Hls.isSupported() && activeStreamUrl.includes(".m3u8")) {
      let networkRetries = 0;
      let mediaRecoveries = 0;
      let lastTime = -1;
      let stuckTicks = 0;
      let noVideoTicks = 0;

      const hls = new Hls({
        enableWorker: false,
        lowLatencyMode: false,
        liveSyncDurationCount: lowData ? 2 : 3,
        liveMaxLatencyDurationCount: lowData ? 6 : 10,
        capLevelToPlayerSize: true,
        startLevel: lowData ? 0 : -1,
        abrEwmaDefaultEstimate: lowData ? 450_000 : 1_100_000,
        maxBufferLength: lowData ? 8 : 20,
        maxMaxBufferLength: lowData ? 16 : 32,
        backBufferLength: lowData ? 8 : 30,
        maxBufferSize: (lowData ? 10 : 28) * 1000 * 1000,
        maxBufferHole: 0.8,
        nudgeOffset: 0.3,
        nudgeMaxRetry: 8,
        manifestLoadingMaxRetry: 2,
        manifestLoadingTimeOut: 9000,
        manifestLoadingRetryDelay: 700,
        levelLoadingMaxRetry: 2,
        levelLoadingTimeOut: 9000,
        levelLoadingRetryDelay: 700,
        fragLoadingMaxRetry: 2,
        fragLoadingTimeOut: 10000,
        fragLoadingRetryDelay: 600,
        appendErrorMaxRetry: 3
      });
      hls.autoLevelCapping = lowData ? 1 : -1;
      hlsRef.current = hls;
      setIsBuffering(true);
      hls.loadSource(effectiveStreamUrl);
      hls.attachMedia(video);
      armStartupTimer();
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        clearStartupTimer();
        setIsBuffering(false);
        safePlay();
      });
      hls.on(Hls.Events.FRAG_BUFFERED, () => {
        clearStartupTimer();
        networkRetries = 0;
        mediaRecoveries = 0;
        stuckTicks = 0;
        setIsBuffering(false);
      });

      watchdogTimer = setInterval(() => {
        if (destroyed || !video || video.paused || video.ended || (typeof document !== "undefined" && document.visibilityState === "hidden")) return;
        const ct = video.currentTime;
        if (ct > 1.2 && video.videoWidth === 0) {
          noVideoTicks++;
          if (noVideoTicks >= 2 && nativeHlsCapable && !decoderFlipTriedRef.current) {
            decoderFlipTriedRef.current = true;
            hls.destroy();
            hlsRef.current = null;
            setPreferNativeHls(true);
            return;
          }
        } else {
          noVideoTicks = 0;
        }
        if (lastTime >= 0 && Math.abs(ct - lastTime) < 0.05) {
          stuckTicks++;
          if (stuckTicks >= 2) {
            const buffered = video.buffered;
            let nudged = false;
            for (let i = 0; i < buffered.length; i++) {
              if (buffered.start(i) > ct + 0.05 && buffered.start(i) - ct < 6) {
                video.currentTime = buffered.start(i) + 0.15;
                safePlay();
                nudged = true;
                break;
              }
            }
            if (!nudged) {
              hls.startLoad(-1);
              safePlay();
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

      hls.on(Hls.Events.ERROR, (_evt, data) => {
        if (destroyed) return;
        if (!data.fatal) {
          if (
            data.details === Hls.ErrorDetails.BUFFER_STALLED_ERROR ||
            data.details === Hls.ErrorDetails.BUFFER_NUDGE_ON_STALL
          ) {
            const buffered = video.buffered;
            if (buffered.length > 0) {
              const ct = video.currentTime;
              for (let i = 0; i < buffered.length; i++) {
                if (buffered.start(i) > ct && buffered.start(i) - ct < 6) {
                  video.currentTime = buffered.start(i) + 0.15;
                  safePlay();
                  break;
                }
              }
            }
          }
          return;
        }
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR && networkRetries < 2) {
          networkRetries++;
          const delay = Math.min(1800, 600 * networkRetries);
          if (retryTimer) clearTimeout(retryTimer);
          retryTimer = setTimeout(() => {
            if (!destroyed && hlsRef.current === hls) {
              hls.startLoad(-1);
            }
          }, delay);
        } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR && mediaRecoveries < 2) {
          mediaRecoveries++;
          hls.recoverMediaError();
        } else {
          hls.destroy();
          hlsRef.current = null;
          setIsBuffering(false);
          if (!useProxyFallback && !mustProxy && !triedProxyFlipRef.current) {
            triedProxyFlipRef.current = true;
            setUseProxyFallback(true);
            return;
          }
          failedServersRef.current.add(activeServer);
          const candidates: ("server1" | "server2" | "server3")[] = ["server1", "server2", "server3"];
          const next = candidates.find(c => c !== activeServer && !failedServersRef.current.has(c) && activeDoc?.servers?.[c]);
          if (next) {
            triedProxyFlipRef.current = false;
            setUseProxyFallback(false);
            setActiveServer(next);
          } else {
            setStreamError("Stream temporarily unreachable. Try another documentary or server mirror above.");
          }
        }
      });
    } else {
      loadedHandler = () => {
        clearStartupTimer();
        setIsBuffering(false);
        safePlay();
      };
      video.addEventListener("loadedmetadata", loadedHandler);
      video.src = effectiveStreamUrl;
      video.load();
      safePlay();
      armStartupTimer();
    }

    return () => {
      destroyed = true;
      clearStartupTimer();
      if (retryTimer) clearTimeout(retryTimer);
      if (watchdogTimer) clearInterval(watchdogTimer);
      if (loadedHandler) video.removeEventListener("loadedmetadata", loadedHandler);
      if (nativeErrorHandler) video.removeEventListener("error", nativeErrorHandler);
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("loadeddata", onLoadedData);
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      try {
        video.pause();
        video.removeAttribute("src");
        video.load();
      } catch {}
    };
  }, [activeStreamUrl, isEmbed, activeServer, shouldAutoPlay, useProxyFallback, preferNativeHls, isDataSaver, bufferStrategy, isMobileTouch]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleSelectDoc = (doc: WildlifeDoc, skipCast = false) => {
    failedServersRef.current.clear();
    triedProxyFlipRef.current = false;
    decoderFlipTriedRef.current = false;
    setUseProxyFallback(false);
    setPreferNativeHls(false);
    setStreamError(null);
    setShouldAutoPlay(true);
    setActiveDoc(doc);
    setActiveServer("server1");
    if (!skipCast) {
      const targetUrl = String(doc.servers?.server1 || doc.streamUrl || "");
      if (targetUrl) {
        onCastToTv?.({ id: doc.id, title: doc.title, url: targetUrl });
      }
    }
    if (playerStageRef.current) {
      playerStageRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Apply remote phone-to-TV documentary selection
  useEffect(() => {
    if (!remoteDocRequest || (!remoteDocRequest.id && !remoteDocRequest.url)) return;
    const match = documentaries.find(
      (d) =>
        (remoteDocRequest.id && d.id === remoteDocRequest.id) ||
        (remoteDocRequest.url && (d.streamUrl === remoteDocRequest.url || d.servers?.server1 === remoteDocRequest.url))
    );
    if (match) {
      handleSelectDoc(match, true);
      return;
    }
    if (remoteDocRequest.url) {
      handleSelectDoc(
        {
          id: remoteDocRequest.id || `remote_wild_${remoteDocRequest.seq}`,
          title: remoteDocRequest.title || "Wildlife Live Stream",
          studio: "Live Broadcast",
          category: "Wildlife",
          year: new Date().getFullYear(),
          duration: "LIVE",
          badge: "TV CAST",
          rating: 5,
          thumbnail: "/movie_arena_icon.webp",
          description: "Sent from your paired phone remote.",
          streamUrl: remoteDocRequest.url,
          servers: { server1: remoteDocRequest.url }
        },
        true
      );
    }
  }, [remoteDocRequest?.seq, documentaries.length]);

  const handleVideoEnded = () => {
    if (!documentaries.length || !activeDoc) return;
    const idx = documentaries.findIndex((d) => d.id === activeDoc.id);
    const nextDoc = documentaries[(idx + 1) % documentaries.length];
    if (nextDoc) {
      setActiveDoc(nextDoc);
      setActiveServer("server1");
    }
  };

  const handleVolumeChange = (pct: number) => {
    setAudioGain(pct);
    setMasterAudioGain(pct / 100);
    setDialogueClarifier(true);
    setVolumeFeedback(`🔊 Audio Boosted to ${pct}% (Speech Intelligibility & Ambient Audio Enhanced)`);
    setTimeout(() => setVolumeFeedback(null), 3000);
  };

  const handleMaxAudio = () => {
    const val = maximizeMovieVolume();
    setAudioGain(val);
    setVolumeFeedback("⚡ MAXIMUM NATURE CINEMA SOUND (300% Gain & Vocal Presence Activated)");
    setTimeout(() => setVolumeFeedback(null), 3000);
  };

  const handleFullscreen = () => {
    if (playerStageRef.current) {
      if (!isAnyFullscreen()) {
        void requestAnyFullscreen(playerStageRef.current);
      } else {
        void exitAnyFullscreen();
      }
    }
  };

  const STUDIOS = [
    { id: "all", label: "All Studios 🌿" },
    { id: "nat geo", label: "Nat Geo Wild 🦁" },
    { id: "animal planet", label: "Animal Planet 🐾" },
    { id: "bbc earth", label: "BBC Earth 🌍" },
    { id: "smithsonian", label: "Smithsonian Earth 🦅" },
    { id: "live safari cam", label: "Live Safari Cams 🦒" }
  ];

  const CATEGORIES = [
    { id: "all", label: "All Categories" },
    { id: "predators", label: "Big Cats & Predators" },
    { id: "serengeti", label: "Serengeti & Savannah" },
    { id: "oceans", label: "Oceans & Marine Life" },
    { id: "rainforest", label: "Rainforest & Jungle" },
    { id: "arctic", label: "Arctic & Polar" },
    { id: "live safari", label: "24/7 Live Safari Cams" }
  ];

  return (
    <div id="wildlife-documentaries-section" className="w-full space-y-8 animate-fadeIn text-left text-zinc-100">
      {/* 🌿 SECTION HEADER & HERO */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0e111a] border border-white/10 p-5 md:p-6 shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-lg bg-white/5 border border-white/10 text-zinc-300 font-mono text-[10px] font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>Wildlife Sanctuary & Nature Cinema</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold font-display tracking-tight text-white flex items-center gap-2.5">
              <span>🦁 Wildlife & Nature Documentaries</span>
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 max-w-2xl leading-relaxed">
              Explore nature expeditions and documentaries from <strong className="text-zinc-200">Nat Geo Wild</strong>, <strong className="text-zinc-200">Animal Planet</strong>, <strong className="text-zinc-200">BBC Earth</strong>, <strong className="text-zinc-200">Smithsonian</strong>, and live safari cams.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onBackToFootball && (
              <button
                onClick={onBackToFootball}
                className="px-3.5 py-2 rounded-xl bg-[#131622] hover:bg-[#181d2e] text-zinc-300 hover:text-white border border-white/10 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>⚽ Back to Football Center</span>
              </button>
            )}
            <button
              onClick={handleMaxAudio}
              className="px-3.5 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-300 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>⚡ Nature Audio (300%)</span>
            </button>
          </div>
        </div>

        {/* Studio selection buttons */}
        <div className="relative z-10 mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
          {STUDIOS.map((st) => (
            <button
              key={st.id}
              onClick={() => setSelectedStudio(st.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                selectedStudio === st.id
                  ? "bg-sky-500/15 text-sky-300 border border-sky-500/40"
                  : "bg-[#131622] hover:bg-[#181d2e] text-zinc-400 hover:text-zinc-200 border border-white/5"
              }`}
            >
              <span>{st.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 🎬 DOCUMENTARY CINEMA THEATER STAGE */}
      {activeDoc && (
        <div 
          ref={playerStageRef}
          className="relative bg-[#0b0e18] rounded-2xl border border-white/10 overflow-hidden shadow-2xl transition-all"
        >
          {/* Top Broadcaster Status Bar */}
          <div className="bg-[#101422] border-b border-white/10 p-3.5 px-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <span className="px-2.5 py-0.5 rounded-md bg-sky-500/15 text-sky-300 font-mono text-[10px] font-bold uppercase tracking-wider border border-sky-500/30">
                {activeDoc.studio}
              </span>
              <h3 className="text-sm md:text-base font-extrabold text-white truncate max-w-lg">
                {activeDoc.title}
              </h3>
            </div>

            {/* Server selection */}
            <div className="flex items-center space-x-1.5 text-xs">
              <span className="text-[10px] text-zinc-400 font-mono hidden sm:inline">Stream Server:</span>
              {(["server1", "server2", "server3"] as const).map((srv, idx) => (
                <button
                  key={srv}
                  onClick={() => setActiveServer(srv)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all cursor-pointer ${
                    activeServer === srv
                      ? "bg-sky-500 text-black font-extrabold shadow-sm"
                      : "bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
                  }`}
                >
                  Server {idx + 1} {idx === 0 ? "(Primary HD)" : idx === 1 ? "(Backup 4K)" : "(Mirror)"}
                </button>
              ))}
            </div>
          </div>

          {/* Video or Embedded Live Safari Cam stage */}
          <div className="relative aspect-video w-full bg-black">
            {!shouldAutoPlay ? (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-gradient-to-t from-black via-black/70 to-black/40 p-6 text-center space-y-3">
                <img
                  src={activeDoc.thumbnail}
                  alt={activeDoc.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-35 -z-10"
                  referrerPolicy="no-referrer"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                />
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-[10px] font-bold uppercase">
                  {activeDoc.duration} • Ready to Stream
                </span>
                <h4 className="text-base md:text-xl font-bold text-white max-w-lg">{activeDoc.title}</h4>
                <button
                  onClick={() => setShouldAutoPlay(true)}
                  className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-lg"
                >
                  <Play className="w-4 h-4 fill-black" />
                  <span>Watch Live Wildlife Stream</span>
                </button>
              </div>
            ) : isEmbed ? (
              <iframe
                key={`wild-frame-${activeDoc.id}-${activeServer}-${activeStreamUrl}`}
                src={activeStreamUrl}
                title={activeDoc.title}
                className="w-full h-full border-none bg-black"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="origin"
              />
            ) : (
              <video
                ref={videoRef}
                key={`wild-vid-${activeDoc.id}-${activeServer}-${preferNativeHls ? "nat" : "hls"}`}
                controls
                autoPlay
                loop
                playsInline
                {...({ "webkit-playsinline": "true", "x5-playsinline": "true" } as any)}
                onEnded={handleVideoEnded}
                className="tv-video-el absolute inset-0 w-full h-full block object-contain bg-black focus:outline-none"
              />
            )}
            {isBuffering && shouldAutoPlay && !isEmbed && !streamError && (
              <div className="pointer-events-none absolute top-4 right-4 z-20 bg-black/80 px-3 py-1.5 rounded-xl border border-sky-500/30 text-sky-300 text-[11px] font-mono flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-sky-400" />
                <span>Connecting wildlife stream...</span>
              </div>
            )}
            {streamError && !isEmbed && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-zinc-950/90 p-6 text-center space-y-3">
                <p className="text-xs text-zinc-300 max-w-md">{streamError}</p>
                <button
                  onClick={() => {
                    failedServersRef.current.clear();
                    triedProxyFlipRef.current = false;
                    setUseProxyFallback(false);
                    setStreamError(null);
                    setActiveServer((prev) => prev === "server1" ? "server2" : (prev === "server2" ? "server3" : "server1"));
                  }}
                  className="px-4 py-2 rounded-xl bg-sky-500 text-black font-bold text-xs uppercase cursor-pointer"
                >
                  Try Backup Server
                </button>
              </div>
            )}
          </div>

          {/* Player controls & Audio Boost HUD */}
          <div className="bg-[#0e111a] p-4 md:p-5 border-t border-white/10 space-y-4">
            {/* Audio boost notification toast */}
            {volumeFeedback && (
              <div className="p-2.5 px-4 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-300 font-mono text-xs flex items-center space-x-2 animate-fadeIn">
                <Sparkles className="w-4 h-4 animate-spin text-sky-400" />
                <span>{volumeFeedback}</span>
              </div>
            )}

            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              {/* Document details */}
              <div className="space-y-1 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="bg-sky-500/15 text-sky-300 px-2 py-0.5 rounded font-mono font-bold text-[10px]">
                    ⭐ {activeDoc.rating} / 10
                  </span>
                  <span>•</span>
                  <span className="font-mono text-zinc-300">{activeDoc.duration}</span>
                  <span>•</span>
                  <span className="text-zinc-300">{activeDoc.year}</span>
                  {activeDoc.narrator && (
                    <>
                      <span>•</span>
                      <span className="text-sky-400 font-semibold">Narrated by {activeDoc.narrator}</span>
                    </>
                  )}
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {activeDoc.description}
                </p>
              </div>

              {/* 🔊 Master Wildlife Sound Booster */}
              <div className="flex flex-wrap items-center gap-2 p-2 px-3 rounded-2xl bg-[#141824] border border-white/10">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="text-sky-400 hover:text-white cursor-pointer"
                  title="Mute / Unmute"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-sky-400" />}
                </button>
                <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Audio Gain:</span>
                <input
                  type="range"
                  min="50"
                  max="400"
                  step="10"
                  value={audioGain}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  className="w-20 h-1 rounded-lg appearance-none cursor-pointer bg-zinc-700 accent-sky-500"
                />
                <span className="font-mono text-sky-300 text-xs font-bold min-w-[32px]">{audioGain}%</span>

                {/* Preset buttons */}
                <div className="flex items-center space-x-1">
                  {[100, 200, 300, 400].map((preset) => (
                    <button
                      key={preset}
                      onClick={() => handleVolumeChange(preset)}
                      className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold cursor-pointer transition-all ${
                        audioGain === preset
                          ? "bg-emerald-600 text-white"
                          : "bg-white/5 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {preset}%
                    </button>
                  ))}
                </div>

                {!isEmbed && activeStreamUrl.includes(".m3u8") && (
                  <button
                    type="button"
                    onClick={() => {
                      decoderFlipTriedRef.current = true;
                      setStreamError(null);
                      setPreferNativeHls((prev) => !prev);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-cyan-300 text-[10px] font-mono font-bold cursor-pointer transition-colors"
                    title="Switch video decoder if you hear audio with a black screen"
                  >
                    Decoder: {preferNativeHls ? "Native TV" : "HLS.js"}
                  </button>
                )}

                <button
                  onClick={handleFullscreen}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white cursor-pointer transition-all"
                  title="Full Screen Cinema Mode"
                >
                  <Maximize className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 🔍 SEARCH & CATEGORY BAR */}
      <div className="bg-neutral-950/80 border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search wildlife, predators, animals, Serengeti, David Attenborough..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") fetchDocumentaries();
            }}
            className="w-full bg-[#101422] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-500/50"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-sky-500 text-black shadow-md shadow-sky-500/15"
                  : "bg-[#131622] hover:bg-[#181d2e] text-zinc-400 hover:text-zinc-200 border border-white/5"
              }`}
            >
              {cat.label}
            </button>
          ))}
          <button
            onClick={fetchDocumentaries}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer transition-all"
            title="Refresh Catalog"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* 📚 DOCUMENTARIES GRID */}
      {loading ? (
        <div className="py-20 text-center space-y-4">
          <RefreshCw className="w-8 h-8 text-sky-400 animate-spin mx-auto" />
          <p className="text-xs font-mono text-zinc-400">Loading Wildlife & Nature Documentaries Catalog...</p>
        </div>
      ) : documentaries.length === 0 ? (
        <div className="py-16 text-center space-y-3 bg-[#0d101a] rounded-2xl border border-white/10 p-8">
          <Compass className="w-12 h-12 text-zinc-600 mx-auto" />
          <h4 className="text-base font-bold text-white">No Documentaries Matched Your Filter</h4>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            Try choosing "All Studios" or clearing your search term to see all available documentaries.
          </p>
          <button
            onClick={() => {
              setSelectedStudio("all");
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-black text-xs font-bold uppercase transition-all cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {documentaries.slice(0, visibleDocsLimit).map((doc) => {
            const isCurrentActive = activeDoc?.id === doc.id;
            return (
              <div
                key={doc.id}
                onClick={() => handleSelectDoc(doc)}
                className={`poster-card-opt group relative rounded-2xl overflow-hidden bg-[#0e111a] border transition-colors cursor-pointer flex flex-col justify-between hover:shadow-2xl ${
                  isCurrentActive
                    ? "border-sky-500 shadow-xl shadow-sky-500/10 ring-1 ring-sky-500/40"
                    : "border-white/10 hover:border-sky-500/40"
                }`}
              >
                {/* Thumbnail container */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                  <img
                    src={doc.thumbnail}
                    alt={doc.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e111a] via-transparent to-black/30" />

                  {/* Studio Badge */}
                  <div className="absolute top-2.5 left-2.5">
                    <span className="px-2 py-0.5 rounded-md bg-black/80 text-sky-400 border border-sky-400/30 text-[9px] font-mono font-bold uppercase tracking-wider">
                      {doc.studio}
                    </span>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute top-2.5 right-2.5">
                    <span className="px-2 py-0.5 rounded-md bg-black/80 text-zinc-300 font-mono text-[9px] font-bold">
                      {doc.duration}
                    </span>
                  </div>

                  {/* Play hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                    <div className="w-12 h-12 rounded-full bg-sky-500 text-black flex items-center justify-center shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
                      <Play className="w-5 h-5 ml-0.5 fill-black" />
                    </div>
                  </div>
                </div>

                {/* Content details */}
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10px] text-zinc-400 mb-1">
                      <span className="text-sky-400 font-semibold">{doc.category}</span>
                      <span>⭐ {doc.rating}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors line-clamp-2 leading-snug">
                      {doc.title}
                    </h4>
                    <p className="text-[11px] text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
                      {doc.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px]">
                    <span className="text-zinc-500 font-mono">{doc.year}</span>
                    <button
                      className={`px-3 py-1 rounded-lg font-bold uppercase transition-all flex items-center gap-1 ${
                        isCurrentActive
                          ? "bg-sky-500 text-black font-extrabold"
                          : "bg-white/10 group-hover:bg-sky-500 group-hover:text-black text-zinc-200"
                      }`}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>{isCurrentActive ? "Watching Now" : "Watch Doc"}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {documentaries.length > visibleDocsLimit && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setVisibleDocsLimit((prev) => prev + (isMobileTouch ? 12 : 24))}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#101826] hover:bg-sky-500 hover:text-black border border-white/15 text-xs font-bold text-zinc-200 cursor-pointer transition-colors"
            >
              Show More Documentaries ({documentaries.length - visibleDocsLimit} remaining)
            </button>
          </div>
        )}
        </>
      )}
    </div>
  );
}
