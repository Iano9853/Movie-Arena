import React, { useState, useEffect, useRef, useCallback } from "react";
import Hls from "hls.js";
import {
  Tv,
  Clock,
  Volume2,
  VolumeX,
  RotateCcw,
  Maximize,
  Smile,
  Radio,
  Play,
  Activity,
  SkipForward,
  SkipBack,
  ExternalLink,
  ShieldCheck,
  Layers,
  Loader2
} from "lucide-react";
import {
  ARENA_TV_LIVE_HLS_FEEDS,
  ARENA_KIDS_LIVE_HLS_FEEDS,
  KidsLiveStreamFeed,
  getLivePlaylistItem
} from "../data/arenaTvData";
import { STREAMING_SERVERS, normalizeServerId, getServerMeta, buildCanonicalEmbedUrl } from "../lib/streamingServers";
import { isInsideIframe } from "../lib/safeWeb";
import { isSmartTvBrowser, isTvModeRequestedInUrl, isAnyFullscreen, requestAnyFullscreen, exitAnyFullscreen } from "../lib/smartTv";
import { shouldAutoProxyStream } from "../lib/streamProxy";

interface ArenaChannelPlayerProps {
  initialChannel?: "Arena TV" | "Arena Kids";
  onPlayMediaGlobal?: (title: string, url: string, type: "movie" | "tv" | "local" | "music") => void;
  currentEmbedServer?: string;
  getEmbedIframeUrl?: (
    server: string,
    type: "movie" | "tv",
    id: string | number,
    season?: number,
    episode?: number
  ) => string;
  updateEmbedServer?: (server: string) => void;
  vidsrcMeDomainSuffix?: string;
  onCycleVidsrcMeMirror?: () => void;
  onCastFeedToTv?: (feed: { id: string; name: string; streamUrl: string; channelGroup: "Arena TV" | "Arena Kids" }) => void;
  remoteFeedRequest?: { id?: string; url?: string; name?: string; seq: number } | null;
}

interface ResolvedEpisodeMeta {
  episodeNumber: number;
  title: string;
  durationSeconds: number;
}

const shouldAutoProxyArenaFeed = (rawUrl: string): boolean => shouldAutoProxyStream(rawUrl);

export default function ArenaChannelPlayer({
  initialChannel,
  currentEmbedServer,
  getEmbedIframeUrl,
  updateEmbedServer,
  onCastFeedToTv,
  remoteFeedRequest
}: ArenaChannelPlayerProps) {
  const [activeChannel, setActiveChannel] = useState<"Arena TV" | "Arena Kids">(initialChannel || "Arena TV");
  const insideSandboxedHost = isInsideIframe();

  useEffect(() => {
    if (initialChannel) {
      setActiveChannel(initialChannel);
    }
  }, [initialChannel]);

  // BOTH Arena TV & Arena Kids support:
  // 1) "live_hls": 24/7 native HLS channels (Nickelodeon USA/UK/90s/Nick Jr on Arena TV; Akili/Pluto/Cartoons/PBS on Arena Kids) -> ZERO sandbox blocks
  // 2) "schedule": Full Episode Marathon Schedule with Episode->Next Episode & Show->Next Show auto-advance
  const [broadcastMode, setBroadcastMode] = useState<"live_hls" | "schedule">("live_hls");

  // Schedule engine playback layer:
  // - Inside a sandboxed iframe (like AI Studio preview), default to "sandbox_free" (youtube-nocookie / dailymotion full episodes + postMessage auto-next) so "Disable sandbox" NEVER blocks playback.
  // - Outside an iframe (standalone tab / mobile / PWA), default to "tmdb_embed" (9 full-episode TMDB embed servers).
  const [scheduleSourceMode, setScheduleSourceMode] = useState<"sandbox_free" | "tmdb_embed">(
    insideSandboxedHost ? "sandbox_free" : "tmdb_embed"
  );

  // Auto-advance mode when an episode finishes:
  // - "next_episode": S1E1 -> S1E2 -> S1E3... then Next Show when season ends
  // - "next_show": rotates straight to Next Show in the channel lineup after each episode
  const [autoAdvanceEnabled, setAutoAdvanceEnabled] = useState<boolean>(true);
  const [autoAdvanceMode, setAutoAdvanceMode] = useState<"next_episode" | "next_show">("next_episode");

  // Live HLS feeds state (separate feed lists for Arena TV vs Arena Kids)
  const activeFeedList = React.useMemo(
    () => (activeChannel === "Arena Kids" ? ARENA_KIDS_LIVE_HLS_FEEDS : ARENA_TV_LIVE_HLS_FEEDS),
    [activeChannel]
  );
  const [selectedLiveFeed, setSelectedLiveFeed] = useState<KidsLiveStreamFeed>(activeFeedList[0]);
  const [hlsError, setHlsError] = useState<string | null>(null);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);

  // Schedule lineup & active episode state
  const [liveData, setLiveData] = useState(() => getLivePlaylistItem(activeChannel));
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number>(liveData.activeIndex);
  const [selectedSeason, setSelectedSeason] = useState<number>(liveData.activeItem.season || 1);
  const [selectedEpisode, setSelectedEpisode] = useState<number>(liveData.activeItem.episodeNumber || 1);
  const [episodeRemainingSeconds, setEpisodeRemainingSeconds] = useState<number>(liveData.activeItem.durationSeconds || 1380);
  const [episodeElapsedSeconds, setEpisodeElapsedSeconds] = useState<number>(0);

  // Hydrated TMDB seasons & episode titles for the active show
  const [showSeasons, setShowSeasons] = useState<Array<{ seasonNumber: number; episodeCount: number }>>([]);
  const [seasonEpisodes, setSeasonEpisodes] = useState<ResolvedEpisodeMeta[]>([]);

  // Sandbox-free resolved stream (YouTube full episode / Dailymotion full episode)
  const [resolvedFreeStream, setResolvedFreeStream] = useState<{
    loading: boolean;
    youtubeId: string | null;
    dailymotionId: string | null;
    matchedTitle: string | null;
    useDailymotionFallback: boolean;
  }>({
    loading: false,
    youtubeId: null,
    dailymotionId: null,
    matchedTitle: null,
    useDailymotionFallback: false
  });

  const isMobileTouch = typeof window !== "undefined" && (window.innerWidth < 768 || (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0));
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [reloadNonce, setReloadNonce] = useState<number>(0);
  const [isLiveArmed, setIsLiveArmed] = useState<boolean>(() => !isMobileTouch);
  const [useProxyMirror, setUseProxyMirror] = useState<boolean>(() =>
    shouldAutoProxyArenaFeed(activeFeedList[0]?.streamUrl || "")
  );

  const isTvDeviceEnv = typeof window !== "undefined" && (isSmartTvBrowser() || isTvModeRequestedInUrl());
  // Prefer HLS.js first on Smart TVs because Pluto/Amagi v5 demuxed Nick/Kids streams break on native TV <video> decoders
  const [preferNativeHls, setPreferNativeHls] = useState<boolean>(false);
  const decoderFlipTriedRef = useRef<boolean>(false);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const failedFeedsRef = useRef<Set<string>>(new Set());
  const autoFailoverCountRef = useRef<number>(0);
  const triedProxyFlipRef = useRef<boolean>(false);

  // Sync live feed list when switching between Arena TV and Arena Kids
  useEffect(() => {
    const feeds = activeChannel === "Arena Kids" ? ARENA_KIDS_LIVE_HLS_FEEDS : ARENA_TV_LIVE_HLS_FEEDS;
    setSelectedLiveFeed(feeds[0]);
    setUseProxyMirror(shouldAutoProxyArenaFeed(feeds[0]?.streamUrl || ""));
    failedFeedsRef.current.clear();
    decoderFlipTriedRef.current = false;
    triedProxyFlipRef.current = false;
    setHlsError(null);

    const fresh = getLivePlaylistItem(activeChannel);
    setLiveData(fresh);
    setSelectedSlotIndex(fresh.activeIndex);
    setSelectedSeason(fresh.activeItem.season || 1);
    setSelectedEpisode(fresh.activeItem.episodeNumber || 1);
    setEpisodeRemainingSeconds(fresh.activeItem.durationSeconds || 1380);
    setEpisodeElapsedSeconds(0);
    setReloadNonce((n) => n + 1);
  }, [activeChannel]);

  // Apply remote phone-to-TV feed switch (Nickelodeon, Nick Jr., SpongeBob, Kids, etc.)
  useEffect(() => {
    if (!remoteFeedRequest || (!remoteFeedRequest.id && !remoteFeedRequest.url)) return;
    const allFeeds = [...ARENA_TV_LIVE_HLS_FEEDS, ...ARENA_KIDS_LIVE_HLS_FEEDS];
    const matched = allFeeds.find(
      (f) =>
        (remoteFeedRequest.id && f.id === remoteFeedRequest.id) ||
        (remoteFeedRequest.url && f.streamUrl === remoteFeedRequest.url)
    );
    const targetFeed: KidsLiveStreamFeed | null =
      matched ||
      (remoteFeedRequest.url
        ? {
            id: remoteFeedRequest.id || `remote_${remoteFeedRequest.seq}`,
            name: remoteFeedRequest.name || "Live Channel",
            badge: "REMOTE TV",
            streamUrl: remoteFeedRequest.url
          }
        : null);
    if (!targetFeed) return;
    autoFailoverCountRef.current = 0;
    triedProxyFlipRef.current = false;
    decoderFlipTriedRef.current = false;
    setBroadcastMode("live_hls");
    setUseProxyMirror(shouldAutoProxyArenaFeed(targetFeed.streamUrl));
    setPreferNativeHls(false);
    setIsLiveArmed(true);
    setSelectedLiveFeed(targetFeed);
    setHlsError(null);
    setReloadNonce((n) => n + 1);
    setTimeout(() => {
      videoContainerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  }, [remoteFeedRequest?.seq]);

  const activeSlot = liveData.playlist[selectedSlotIndex] || liveData.activeItem;
  const tmdbId = activeSlot.tmdbId;
  const activeEpisodeMeta = seasonEpisodes.find((ep) => ep.episodeNumber === selectedEpisode);
  const activeEpisodeTitle = activeEpisodeMeta?.title || `Episode ${selectedEpisode}`;
  const currentEpisodeDuration = activeEpisodeMeta?.durationSeconds || activeSlot.durationSeconds || 1380;

  // Hydrate real TMDB season counts only when schedule mode is active
  useEffect(() => {
    if (broadcastMode !== "schedule" || !tmdbId) {
      if (!tmdbId) setShowSeasons([]);
      return;
    }
    const controller = new AbortController();
    fetch(`/api/tv/details/${tmdbId}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.seasons)) return;
        const parsed = data.seasons
          .filter((s: any) => Number(s.season_number) > 0 && Number(s.episode_count) > 0)
          .map((s: any) => ({
            seasonNumber: Number(s.season_number),
            episodeCount: Number(s.episode_count)
          }))
          .sort((a: any, b: any) => a.seasonNumber - b.seasonNumber);
        setShowSeasons(parsed);
      })
      .catch(() => {});
    return () => {
      controller.abort();
    };
  }, [broadcastMode, tmdbId]);

  // Hydrate real TMDB episode titles & runtimes only when schedule mode is active
  useEffect(() => {
    if (broadcastMode !== "schedule" || !tmdbId) {
      if (!tmdbId) setSeasonEpisodes([]);
      return;
    }
    const controller = new AbortController();
    fetch(`/api/tv/${tmdbId}/season/${selectedSeason}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.episodes)) return;
        const mapped: ResolvedEpisodeMeta[] = data.episodes
          .map((ep: any) => ({
            episodeNumber: Number(ep.episode_number) || 1,
            title: ep.name || `Episode ${ep.episode_number || 1}`,
            durationSeconds: ep.runtime ? Math.max(300, Number(ep.runtime) * 60) : (activeSlot.durationSeconds || 1380)
          }))
          .sort((a: ResolvedEpisodeMeta, b: ResolvedEpisodeMeta) => a.episodeNumber - b.episodeNumber);
        setSeasonEpisodes(mapped);
        const match = mapped.find((m) => m.episodeNumber === selectedEpisode);
        if (match) {
          setEpisodeRemainingSeconds(match.durationSeconds);
        }
      })
      .catch(() => {});
    return () => {
      controller.abort();
    };
  }, [broadcastMode, tmdbId, selectedSeason]);

  // Resolve Sandbox-Free full episode when in schedule + sandbox_free mode
  useEffect(() => {
    if (broadcastMode !== "schedule" || scheduleSourceMode !== "sandbox_free") return;
    let cancelled = false;
    setResolvedFreeStream({
      loading: true,
      youtubeId: null,
      dailymotionId: null,
      matchedTitle: null,
      useDailymotionFallback: false
    });

    const params = new URLSearchParams({
      title: activeSlot.showTitle,
      season: String(selectedSeason),
      episode: String(selectedEpisode),
      episodeTitle: activeEpisodeTitle
    });

    fetch(`/api/arena-tv/episode-stream?${params.toString()}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled) return;
        const ytDur = Number(data?.youtubeDuration) || 0;
        const dmDur = Number(data?.dailymotionDuration) || 0;
        const streamDur = ytDur > 120 ? ytDur : dmDur > 120 ? dmDur : currentEpisodeDuration;
        setEpisodeRemainingSeconds(streamDur);
        setEpisodeElapsedSeconds(0);
        setResolvedFreeStream({
          loading: false,
          youtubeId: data?.youtubeId || null,
          dailymotionId: data?.dailymotionId || null,
          matchedTitle: data?.youtubeTitle || data?.dailymotionTitle || null,
          useDailymotionFallback: !data?.youtubeId && Boolean(data?.dailymotionId)
        });
      })
      .catch(() => {
        if (!cancelled) {
          setResolvedFreeStream({
            loading: false,
            youtubeId: null,
            dailymotionId: null,
            matchedTitle: null,
            useDailymotionFallback: false
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [broadcastMode, scheduleSourceMode, activeSlot.showTitle, selectedSeason, selectedEpisode, activeEpisodeTitle, reloadNonce]);

  const maxEpisodesInCurrentSeason =
    seasonEpisodes.length > 0
      ? seasonEpisodes[seasonEpisodes.length - 1].episodeNumber
      : showSeasons.find((s) => s.seasonNumber === selectedSeason)?.episodeCount ||
        activeSlot.totalEpisodesInSeason ||
        20;

  // Advance cleanly to next episode of same show OR next show in marathon
  const advancePlayback = useCallback(
    (forceMode?: "next_episode" | "next_show") => {
      const mode = forceMode || autoAdvanceMode;
      setEpisodeElapsedSeconds(0);

      if (mode === "next_episode") {
        if (selectedEpisode < maxEpisodesInCurrentSeason) {
          const nextEp = selectedEpisode + 1;
          setSelectedEpisode(nextEp);
          const nextMeta = seasonEpisodes.find((e) => e.episodeNumber === nextEp);
          setEpisodeRemainingSeconds(nextMeta?.durationSeconds || activeSlot.durationSeconds || 1380);
          setReloadNonce((n) => n + 1);
          return;
        }
        // End of season: check if next season exists
        const nextSeasonObj = showSeasons.find((s) => s.seasonNumber === selectedSeason + 1);
        if (nextSeasonObj) {
          setSelectedSeason(nextSeasonObj.seasonNumber);
          setSelectedEpisode(1);
          setEpisodeRemainingSeconds(activeSlot.durationSeconds || 1380);
          setReloadNonce((n) => n + 1);
          return;
        }
      }

      // Move to Next Show in the channel schedule (Ep 1)
      const nextIdx = (selectedSlotIndex + 1) % liveData.playlist.length;
      const nextShow = liveData.playlist[nextIdx];
      setSelectedSlotIndex(nextIdx);
      setSelectedSeason(nextShow.season || 1);
      setSelectedEpisode(1);
      setEpisodeRemainingSeconds(nextShow.durationSeconds || 1380);
      setReloadNonce((n) => n + 1);
    },
    [
      autoAdvanceMode,
      selectedEpisode,
      maxEpisodesInCurrentSeason,
      seasonEpisodes,
      activeSlot.durationSeconds,
      showSeasons,
      selectedSeason,
      selectedSlotIndex,
      liveData.playlist
    ]
  );

  const episodeElapsedRef = React.useRef(episodeElapsedSeconds);
  useEffect(() => {
    episodeElapsedRef.current = episodeElapsedSeconds;
  }, [episodeElapsedSeconds]);

  // Sync back to real-time broadcast slot
  const handleSyncWithClock = () => {
    const fresh = getLivePlaylistItem(activeChannel);
    setLiveData(fresh);
    setSelectedSlotIndex(fresh.activeIndex);
    setSelectedSeason(fresh.activeItem.season || 1);
    setSelectedEpisode(fresh.activeItem.episodeNumber || 1);
    setEpisodeRemainingSeconds(fresh.activeItem.durationSeconds || 1380);
    setEpisodeElapsedSeconds(0);
    episodeElapsedRef.current = 0;
    setHlsError(null);
    setReloadNonce((n) => n + 1);
  };

  // Episode countdown timer (handles both full-episode auto-advance when embed doesn't emit ended)
  useEffect(() => {
    if (broadcastMode !== "schedule") return;
    const interval = setInterval(() => {
      setEpisodeElapsedSeconds((prev) => {
        const next = prev + 1;
        episodeElapsedRef.current = next;
        return next;
      });
      setEpisodeRemainingSeconds((prev) => {
        if (prev <= 1) {
          if (autoAdvanceEnabled) {
            setTimeout(() => advancePlayback(), 50);
          }
          return activeSlot.durationSeconds || 1380;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [broadcastMode, autoAdvanceEnabled, advancePlayback, activeSlot.durationSeconds]);

  // Real player end-of-episode listener (YouTube postMessage playerState===0, Dailymotion video_end, HTML5 ended)
  useEffect(() => {
    if (broadcastMode !== "schedule" || !autoAdvanceEnabled) return;

    const handlePlayerMessage = (event: MessageEvent) => {
      try {
        let data = event.data;
        if (typeof data === "string") {
          try {
            data = JSON.parse(data);
          } catch {
            // URL-encoded postMessage (Dailymotion)
            if (data.includes("event=video_end") || data.includes("event=ended")) {
              if (episodeElapsedRef.current >= 60) advancePlayback();
              return;
            }
          }
        }
        if (!data || typeof data !== "object") return;

        const isYouTubeEnded =
          (data.event === "onStateChange" && data.info === 0) ||
          (data.event === "infoDelivery" && data.info?.playerState === 0) ||
          data.info?.playerState === 0;

        const isEmbedEnded =
          data.event === "video_end" ||
          data.event === "video_ended" ||
          data.event === "ended" ||
          data.event === "completed" ||
          data.event === "finish" ||
          data.type === "video-ended" ||
          data.status === "ended";

        if ((isYouTubeEnded || isEmbedEnded) && episodeElapsedRef.current >= 45) {
          advancePlayback();
        }
      } catch {}
    };

    window.addEventListener("message", handlePlayerMessage);
    return () => window.removeEventListener("message", handlePlayerMessage);
  }, [broadcastMode, autoAdvanceEnabled, advancePlayback]);

  // Attach Hls.js for 24/7 Live HLS broadcast (works on BOTH Arena TV and Arena Kids!)
  const isLiveHlsMode = broadcastMode === "live_hls";
  useEffect(() => {
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
    setHlsError(null);
    setIsBuffering(false);

    if (!isLiveHlsMode || !isLiveArmed || !videoRef.current || !selectedLiveFeed?.streamUrl) return;

    const video = videoRef.current;
    const rawUrl = selectedLiveFeed.streamUrl.trim();
    const needsCorsOrHttpProxy = shouldAutoProxyArenaFeed(rawUrl);
    const effectiveUrl = ((useProxyMirror || needsCorsOrHttpProxy) && rawUrl.startsWith("http"))
      ? `/api/proxy-m3u8?url=${encodeURIComponent(rawUrl)}${isTvDeviceEnv ? "&tv=1" : ""}`
      : rawUrl;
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
    video.addEventListener("canplay", onLoadedData);

    const nativeHlsCapable = Boolean(video.canPlayType("application/vnd.apple.mpegurl"));
    let nativeErrorHandler: (() => void) | null = null;

    const triggerStartupFallback = () => {
      if (destroyed || (video.readyState >= 2 && video.currentTime > 0.1)) return;
      if (!useProxyMirror && !needsCorsOrHttpProxy && !triedProxyFlipRef.current) {
        triedProxyFlipRef.current = true;
        setUseProxyMirror(true);
        return;
      }
      if (!decoderFlipTriedRef.current) {
        if (preferNativeHls && Hls.isSupported()) {
          decoderFlipTriedRef.current = true;
          setPreferNativeHls(false);
          return;
        }
        if (!preferNativeHls && nativeHlsCapable) {
          decoderFlipTriedRef.current = true;
          setPreferNativeHls(true);
          return;
        }
      }
      failedFeedsRef.current.add(selectedLiveFeed.id);
      if (autoFailoverCountRef.current < 2) {
        autoFailoverCountRef.current += 1;
        const fallbackFeed = activeFeedList.find((f) => !failedFeedsRef.current.has(f.id));
        if (fallbackFeed) {
          triedProxyFlipRef.current = false;
          decoderFlipTriedRef.current = false;
          setUseProxyMirror(shouldAutoProxyArenaFeed(fallbackFeed.streamUrl));
          setSelectedLiveFeed(fallbackFeed);
          return;
        }
      }
      setIsBuffering(false);
      setHlsError("Live channel took too long to respond. Tap Reconnect Live, switch Decoder, or try another channel.");
    };

    const armStartupTimer = () => {
      clearStartupTimer();
      startupTimer = setTimeout(triggerStartupFallback, 6000);
    };

    if (preferNativeHls && nativeHlsCapable) {
      let noVideoTicks = 0;
      loadedHandler = () => {
        setIsBuffering(false);
        safePlay();
      };
      nativeErrorHandler = () => {
        clearStartupTimer();
        setIsBuffering(false);
        if (!useProxyMirror && !needsCorsOrHttpProxy && !triedProxyFlipRef.current) {
          triedProxyFlipRef.current = true;
          setUseProxyMirror(true);
          return;
        }
        if (!decoderFlipTriedRef.current && Hls.isSupported()) {
          decoderFlipTriedRef.current = true;
          setPreferNativeHls(false);
          return;
        }
        setHlsError("Live broadcast decoder hit an issue. Tap Switch Decoder or Try Next Live Feed.");
      };
      video.addEventListener("loadedmetadata", loadedHandler);
      video.addEventListener("error", nativeErrorHandler);
      video.src = effectiveUrl;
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
    } else if (Hls.isSupported()) {
      let retries = 0;
      let mediaRecoveries = 0;
      let lastTime = -1;
      let stuckTicks = 0;
      let noVideoTicks = 0;

      const hls = new Hls({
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
      hlsRef.current = hls;
      setIsBuffering(true);
      hls.loadSource(effectiveUrl);
      hls.attachMedia(video);
      armStartupTimer();
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setIsBuffering(false);
        safePlay();
      });
      hls.on(Hls.Events.FRAG_BUFFERED, () => {
        clearStartupTimer();
        retries = 0;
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

      hls.on(Hls.Events.ERROR, (_ev, data) => {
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
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR && retries < 2) {
          retries++;
          const delay = Math.min(1800, 600 * retries);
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
          clearStartupTimer();
          hls.destroy();
          hlsRef.current = null;
          setIsBuffering(false);
          if (!useProxyMirror && !needsCorsOrHttpProxy && !triedProxyFlipRef.current) {
            triedProxyFlipRef.current = true;
            setUseProxyMirror(true);
            return;
          }
          failedFeedsRef.current.add(selectedLiveFeed.id);
          if (autoFailoverCountRef.current < 2) {
            autoFailoverCountRef.current += 1;
            const fallbackFeed = activeFeedList.find((f) => !failedFeedsRef.current.has(f.id));
            if (fallbackFeed) {
              triedProxyFlipRef.current = false;
              setUseProxyMirror(shouldAutoProxyArenaFeed(fallbackFeed.streamUrl));
              setSelectedLiveFeed(fallbackFeed);
              return;
            }
          }
          setHlsError("Live broadcast stream is temporarily busy. Switch to Full Episode Schedule or tap Reconnect Live.");
        }
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      loadedHandler = () => {
        setIsBuffering(false);
        safePlay();
      };
      video.addEventListener("loadedmetadata", loadedHandler);
      video.src = effectiveUrl;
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
      video.removeEventListener("canplay", onLoadedData);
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
  }, [isLiveHlsMode, isLiveArmed, useProxyMirror, preferNativeHls, selectedLiveFeed?.streamUrl, reloadNonce, activeFeedList, isMobileTouch]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleToggleFullscreen = () => {
    if (!videoContainerRef.current) return;
    if (!isAnyFullscreen()) {
      void requestAnyFullscreen(videoContainerRef.current);
    } else {
      void exitAnyFullscreen();
    }
  };

  const formatTime = (totalSecs: number) => {
    const safe = Math.max(0, Math.floor(totalSecs));
    const hrs = Math.floor(safe / 3600);
    const mins = Math.floor((safe % 3600) / 60);
    const secs = safe % 60;
    const parts: string[] = [];
    if (hrs > 0) parts.push(hrs.toString().padStart(2, "0"));
    parts.push(mins.toString().padStart(2, "0"));
    parts.push(secs.toString().padStart(2, "0"));
    return parts.join(":");
  };

  const server = normalizeServerId(currentEmbedServer || "autoembed");
  const tmdbIframeUrl =
    tmdbId && getEmbedIframeUrl
      ? getEmbedIframeUrl(server, "tv", tmdbId, selectedSeason, selectedEpisode)
      : tmdbId
        ? buildCanonicalEmbedUrl(server, "tv", tmdbId, selectedSeason, selectedEpisode)
        : "";

  const sandboxFreeIframeUrl =
    resolvedFreeStream.useDailymotionFallback && resolvedFreeStream.dailymotionId
      ? `https://www.dailymotion.com/embed/video/${resolvedFreeStream.dailymotionId}?autoplay=1&api=postMessage`
      : resolvedFreeStream.youtubeId
        ? `https://www.youtube-nocookie.com/embed/${resolvedFreeStream.youtubeId}?autoplay=1&rel=0&enablejsapi=1`
        : resolvedFreeStream.dailymotionId
          ? `https://www.dailymotion.com/embed/video/${resolvedFreeStream.dailymotionId}?autoplay=1&api=postMessage`
          : "";

  const activeScheduleIframeUrl =
    scheduleSourceMode === "sandbox_free" ? sandboxFreeIframeUrl : tmdbIframeUrl;

  const isKidsChannel = activeChannel === "Arena Kids";

  // Preview what will play automatically next
  const nextUpLabel =
    autoAdvanceMode === "next_episode" && selectedEpisode < maxEpisodesInCurrentSeason
      ? `${activeSlot.showTitle} • S${selectedSeason} Ep${selectedEpisode + 1}`
      : `${liveData.playlist[(selectedSlotIndex + 1) % liveData.playlist.length].showTitle} • S1 Ep1`;

  return (
    <div className="space-y-6 text-left animate-fadeIn">
      {/* TELEVISION HEADER BANNER & CHANNEL SWITCHER */}
      <div
        className={`bg-gradient-to-r ${
          isKidsChannel
            ? "from-[#0d1018] via-[#120c08] to-neutral-950 border-sky-500/30 shadow-[0_0_30px_rgba(249,115,22,0.12)]"
            : "from-[#0d1018] via-[#0d0a1a] to-neutral-950 border-sky-500/30 shadow-[0_0_30px_rgba(168,85,247,0.12)]"
        } border rounded-3xl p-5 md:p-6 relative overflow-hidden`}
      >
        <div
          className={`absolute top-0 right-0 w-48 h-48 ${
            isKidsChannel ? "bg-sky-500/10" : "bg-sky-500/10"
          } rounded-full blur-3xl pointer-events-none`}
        />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full ${
                    isKidsChannel ? "bg-sky-400" : "bg-sky-400"
                  } opacity-75`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                    isKidsChannel ? "bg-sky-500" : "bg-sky-500"
                  }`}
                />
              </span>
              <span
                className={`text-[10px] ${
                  isKidsChannel
                    ? "bg-neutral-900/50 border-sky-500/40 text-sky-300"
                    : "bg-neutral-900/40 border-sky-500/40 text-sky-300"
                } border font-extrabold px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider`}
              >
                ● 24/7 Live TV & Full-Episode Marathon
              </span>
            </div>

            <h3 className="text-2xl font-black font-display tracking-tight text-white uppercase pt-1 flex items-center gap-2">
              <span>{isKidsChannel ? "Arena Kids Network 🧸" : "Arena TV Network 👑"}</span>
            </h3>

            <p className="text-xs text-zinc-400 max-w-xl font-sans">
              {isKidsChannel
                ? "Watch 24/7 live Akili Kids & cartoon HLS feeds or run the automated full-episode Cartoon Schedule with zero sandbox errors."
                : "Watch 24/7 live Nickelodeon USA/UK & 90s Nick HLS broadcasts, or switch to the Automated Full-Episode Marathon with next-episode autoplay."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleSyncWithClock}
            className={`px-4 py-2 ${
              isKidsChannel
                ? "bg-sky-500/20 hover:bg-sky-500/30 border-sky-500/40 text-sky-300"
                : "bg-sky-500/20 hover:bg-sky-500/30 border-sky-500/40 text-sky-300"
            } border hover:text-white rounded-xl text-xs font-black uppercase tracking-wide transition-all flex items-center gap-2 cursor-pointer shadow-lg active:scale-95 shrink-0`}
            title="Sync with live station broadcast clock"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>Sync Live TV</span>
          </button>
        </div>

        {/* CHANNEL & PLAYBACK MODE SWITCHER */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 mt-5 border-t border-white/5 pt-4">
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveChannel("Arena TV")}
              className={`flex-1 sm:flex-initial min-h-[44px] flex items-center justify-center space-x-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs font-black uppercase transition-all duration-300 cursor-pointer select-none touch-manipulation ${
                activeChannel === "Arena TV"
                  ? "bg-gradient-to-r from-sky-600 to-sky-600 text-white shadow-xl shadow-sky-500/20 border-b-2 border-sky-400/40"
                  : "bg-neutral-900/60 text-zinc-400 hover:text-zinc-200 border border-white/5 hover:bg-neutral-900"
              }`}
            >
              <Tv className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Arena TV 👑</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveChannel("Arena Kids")}
              className={`flex-1 sm:flex-initial min-h-[44px] flex items-center justify-center space-x-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs font-black uppercase transition-all duration-300 cursor-pointer select-none touch-manipulation ${
                activeChannel === "Arena Kids"
                  ? "bg-gradient-to-r from-sky-600 to-sky-600 text-white shadow-xl shadow-sky-500/20 border-b-2 border-sky-400/40"
                  : "bg-neutral-900/60 text-zinc-400 hover:text-zinc-200 border border-white/5 hover:bg-neutral-900"
              }`}
            >
              <Smile className="w-4 h-4 text-sky-300 shrink-0" />
              <span>Arena Kids 🧸</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-black/50 border border-white/10 p-1 rounded-xl text-[11px] font-bold w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                setBroadcastMode("live_hls");
                setHlsError(null);
              }}
              className={`flex-1 sm:flex-initial min-h-[38px] px-3 py-1.5 rounded-lg transition-all cursor-pointer touch-manipulation ${
                broadcastMode === "live_hls"
                  ? isKidsChannel
                    ? "bg-sky-500 text-black font-black shadow"
                    : "bg-sky-500 text-black font-black shadow"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {isKidsChannel ? "📡 Live Kids TV" : "📡 Live Nick TV"}
            </button>
            <button
              type="button"
              onClick={() => setBroadcastMode("schedule")}
              className={`flex-1 sm:flex-initial min-h-[38px] px-3 py-1.5 rounded-lg transition-all cursor-pointer touch-manipulation ${
                broadcastMode === "schedule"
                  ? isKidsChannel
                    ? "bg-sky-500 text-black font-black shadow"
                    : "bg-sky-500 text-black font-black shadow"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {isKidsChannel ? "🎬 Cartoon Schedule" : "🎬 Show Schedule"}
            </button>
          </div>
        </div>

        {/* LIVE HLS FEED CHIPS (Available on BOTH Arena TV & Arena Kids!) */}
        {isLiveHlsMode && (
          <div className="mt-3 pt-3 border-t border-white/5 space-y-2">
            <span className={`block text-[10px] font-mono font-bold uppercase ${isKidsChannel ? "text-sky-300" : "text-sky-300"}`}>
              {isKidsChannel ? "Tap to Switch Kids Channel:" : "Tap to Switch Nick & Family Channel:"}
            </span>
            <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap pb-1 scrollbar-thin">
              {activeFeedList.map((feed) => {
                const active = selectedLiveFeed.id === feed.id;
                return (
                  <button
                    key={feed.id}
                    type="button"
                    onClick={() => {
                      autoFailoverCountRef.current = 0;
                      triedProxyFlipRef.current = false;
                      decoderFlipTriedRef.current = false;
                      setPreferNativeHls(false);
                      setUseProxyMirror(shouldAutoProxyArenaFeed(feed.streamUrl));
                      setIsLiveArmed(true);
                      setSelectedLiveFeed(feed);
                      setHlsError(null);
                      onCastFeedToTv?.({
                        id: feed.id,
                        name: feed.name,
                        streamUrl: feed.streamUrl,
                        channelGroup: activeChannel
                      });
                    }}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer touch-manipulation shrink-0 flex items-center gap-1.5 ${
                      active
                        ? isKidsChannel
                          ? "bg-sky-500 text-black shadow"
                          : "bg-sky-500 text-black shadow"
                        : "bg-white/5 text-zinc-300 hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${active ? "bg-white" : "bg-emerald-400 animate-pulse"}`} />
                    <span>{feed.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* MAIN TELEVISION CHASSIS */}
      <div className="space-y-4">
        <div className="bg-[#06070a] border-4 border-neutral-800 rounded-3xl p-3 sm:p-5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)] relative overflow-hidden">
          {/* TV Bezel Top Status Bar + Quick Prev/Next Channel Switcher */}
          <div className="flex flex-wrap items-center justify-between pb-3 px-1 sm:px-2 border-b border-white/10 mb-3 text-[10px] font-mono tracking-widest text-zinc-400 gap-2">
            <div className="flex items-center space-x-2 min-w-0 flex-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981] shrink-0" />
              <span className="text-white font-extrabold uppercase tracking-wider truncate">
                {isLiveHlsMode
                  ? `${isKidsChannel ? "CH 02" : "CH 01"} • ${selectedLiveFeed.name}`
                  : `${isKidsChannel ? "CH 02" : "CH 01"} • ${activeSlot.showTitle} (S${selectedSeason} Ep${selectedEpisode}: ${activeEpisodeTitle})`}
              </span>
            </div>

            <div className="flex items-center space-x-1.5 shrink-0 flex-wrap justify-end">
              {isLiveHlsMode && (
                <button
                  type="button"
                  onClick={() => {
                    decoderFlipTriedRef.current = true;
                    setHlsError(null);
                    setPreferNativeHls((prev) => !prev);
                  }}
                  className="min-h-[34px] px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-cyan-300 font-bold cursor-pointer touch-manipulation"
                  title="Switch video decoder if you hear sound with a black screen"
                >
                  Decoder: {preferNativeHls ? "Native TV" : "HLS.js"}
                </button>
              )}
              {isLiveHlsMode && activeFeedList.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      autoFailoverCountRef.current = 0;
                      triedProxyFlipRef.current = false;
                      decoderFlipTriedRef.current = false;
                      const idx = activeFeedList.findIndex((f) => f.id === selectedLiveFeed.id);
                      const prevIdx = idx <= 0 ? activeFeedList.length - 1 : idx - 1;
                      const nextFeed = activeFeedList[prevIdx];
                      setPreferNativeHls(false);
                      setUseProxyMirror(shouldAutoProxyArenaFeed(nextFeed.streamUrl));
                      setIsLiveArmed(true);
                      setSelectedLiveFeed(nextFeed);
                      setHlsError(null);
                      onCastFeedToTv?.({
                        id: nextFeed.id,
                        name: nextFeed.name,
                        streamUrl: nextFeed.streamUrl,
                        channelGroup: activeChannel
                      });
                    }}
                    className="min-h-[34px] px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold flex items-center gap-1 cursor-pointer touch-manipulation"
                    aria-label="Previous Live Feed"
                  >
                    <SkipBack className="w-3 h-3" />
                    <span>Prev CH</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      autoFailoverCountRef.current = 0;
                      triedProxyFlipRef.current = false;
                      decoderFlipTriedRef.current = false;
                      const idx = activeFeedList.findIndex((f) => f.id === selectedLiveFeed.id);
                      const nextIdx = (idx + 1) % activeFeedList.length;
                      const nextFeed = activeFeedList[nextIdx];
                      setPreferNativeHls(false);
                      setUseProxyMirror(shouldAutoProxyArenaFeed(nextFeed.streamUrl));
                      setIsLiveArmed(true);
                      setSelectedLiveFeed(nextFeed);
                      setHlsError(null);
                      onCastFeedToTv?.({
                        id: nextFeed.id,
                        name: nextFeed.name,
                        streamUrl: nextFeed.streamUrl,
                        channelGroup: activeChannel
                      });
                    }}
                    className={`min-h-[34px] px-2.5 py-1 rounded-lg font-black flex items-center gap-1 cursor-pointer touch-manipulation ${
                      isKidsChannel ? "bg-sky-500 text-black" : "bg-sky-500 text-black"
                    }`}
                    aria-label="Next Live Feed"
                  >
                    <span>Next CH</span>
                    <SkipForward className="w-3 h-3" />
                  </button>
                </>
              )}
              <span
                className={`${
                  isKidsChannel
                    ? "bg-neutral-900/60 border-sky-500/30 text-sky-300"
                    : "bg-neutral-900/60 border-sky-500/30 text-sky-300"
                } border px-2 py-0.5 rounded font-bold uppercase hidden sm:inline-block`}
              >
                {isLiveHlsMode ? selectedLiveFeed.badge : `S${selectedSeason} E${selectedEpisode}`}
              </span>
              {!isLiveHlsMode && (
                <span className="hidden sm:inline text-zinc-400 flex items-center gap-1">
                  <Clock className="w-3 h-3 inline mr-1" />
                  {formatTime(episodeRemainingSeconds)} left
                </span>
              )}
            </div>
          </div>

          {/* 16:9 SCREEN DISPLAY */}
          <div
            ref={videoContainerRef}
            className="aspect-video bg-black rounded-2xl overflow-hidden relative border border-white/10 shadow-2xl group"
          >
            {isLiveHlsMode ? (
              !isLiveArmed ? (
                <div className="absolute inset-0 bg-gradient-to-b from-[#0b101b] to-black flex flex-col items-center justify-center text-center p-6 z-20 space-y-3">
                  <Tv className="w-10 h-10 text-sky-400" />
                  <h4 className="text-sm sm:text-base font-extrabold text-white">{selectedLiveFeed.name}</h4>
                  <p className="text-[11px] text-zinc-400 max-w-sm">
                    Tap below to start the 24/7 live channel or switch feeds above.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      autoFailoverCountRef.current = 0;
                      setIsLiveArmed(true);
                    }}
                    className="min-h-[44px] px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-black font-black text-xs uppercase rounded-xl flex items-center gap-2 cursor-pointer shadow-lg"
                  >
                    <Play className="w-4 h-4 fill-black" />
                    <span>Tap to Start Live TV</span>
                  </button>
                </div>
              ) : hlsError ? (
                <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center text-center p-6 z-20 space-y-3">
                  <Tv className="w-10 h-10 text-sky-400" />
                  <p className="text-xs text-zinc-300 max-w-md">{hlsError}</p>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        autoFailoverCountRef.current = 0;
                        triedProxyFlipRef.current = false;
                        failedFeedsRef.current.delete(selectedLiveFeed.id);
                        setHlsError(null);
                        setReloadNonce((n) => n + 1);
                      }}
                      className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase rounded-xl cursor-pointer"
                    >
                      Reconnect Live ↻
                    </button>
                    <button
                      type="button"
                      onClick={() => setBroadcastMode("schedule")}
                      className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-black text-xs uppercase rounded-xl cursor-pointer"
                    >
                      Play Episode Schedule ▶
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        autoFailoverCountRef.current = 0;
                        triedProxyFlipRef.current = false;
                        const idx = activeFeedList.findIndex((f) => f.id === selectedLiveFeed.id);
                        const nextFeed = activeFeedList[(idx + 1) % activeFeedList.length];
                        setUseProxyMirror(shouldAutoProxyArenaFeed(nextFeed.streamUrl));
                        setSelectedLiveFeed(nextFeed);
                        setHlsError(null);
                      }}
                      className="px-3 py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Try Next Live Feed
                    </button>
                  </div>
                </div>
              ) : (
                <video
                  ref={videoRef}
                  key={`${selectedLiveFeed.id}-${preferNativeHls ? "nat" : "hls"}`}
                  className="tv-video-el absolute inset-0 w-full h-full block object-contain bg-black"
                  autoPlay
                  playsInline
                  {...({ "webkit-playsinline": "true", "x5-playsinline": "true" } as any)}
                  muted={isMuted}
                  controls
                />
              )
            ) : scheduleSourceMode === "sandbox_free" && resolvedFreeStream.loading ? (
              <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center text-center p-6 z-20 space-y-2">
                <Loader2 className="w-10 h-10 text-sky-400 animate-spin" />
                <p className="text-xs text-white font-bold">
                  Loading {activeSlot.showTitle} (S{selectedSeason} Ep{selectedEpisode})...
                </p>
                <p className="text-[11px] text-zinc-400">Using sandbox-free direct episode player</p>
              </div>
            ) : activeScheduleIframeUrl ? (
              <iframe
                key={`${activeScheduleIframeUrl}-${reloadNonce}`}
                src={activeScheduleIframeUrl}
                title={`${activeSlot.showTitle} S${selectedSeason}E${selectedEpisode}`}
                className="w-full h-full border-0 bg-black relative z-10"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen; accelerometer; gyroscope"
              />
            ) : (
              <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center text-center p-6 z-20 space-y-3">
                <Tv className="w-10 h-10 text-sky-400" />
                <p className="text-xs text-zinc-200 font-bold max-w-md">
                  No direct sandbox-free mirror matched for {activeSlot.showTitle} S{selectedSeason} Ep{selectedEpisode}.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {tmdbIframeUrl && (
                    <a
                      href={tmdbIframeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-black font-black text-xs uppercase rounded-xl flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open Full S{selectedSeason}E{selectedEpisode} in New Tab</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => advancePlayback("next_episode")}
                    className="px-3.5 py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Next Episode ⏭
                  </button>
                </div>
              </div>
            )}

            {/* Buffering badge for native HLS */}
            {isBuffering && isLiveHlsMode && !hlsError && (
              <div className="pointer-events-none absolute bottom-14 left-4 z-20 bg-black/80 px-3 py-1.5 rounded-xl border border-sky-500/30 text-sky-300 text-[11px] font-mono flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 animate-spin" />
                <span>Buffering 24/7 Live Broadcast...</span>
              </div>
            )}

            {/* WATERMARK LOGO */}
            <div className="absolute top-4 right-4 z-20 flex items-center space-x-1.5 px-3 py-1 bg-black/80 backdrop-blur-md rounded-lg border border-white/10 select-none pointer-events-none text-[10px] font-mono">
              <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping shrink-0" />
              <span className="text-white font-extrabold tracking-widest text-[9px] uppercase">
                {isKidsChannel ? "ARENA KIDS" : "ARENA TV"}
              </span>
            </div>

            {isLiveHlsMode && (
              <div className="absolute top-4 left-4 z-20 flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setIsMuted((prev) => !prev)}
                  className="p-2 rounded-xl bg-black/70 hover:bg-black text-white border border-white/15 cursor-pointer"
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                </button>
                <button
                  type="button"
                  onClick={handleToggleFullscreen}
                  className="p-2 rounded-xl bg-black/70 hover:bg-black text-white border border-white/15 cursor-pointer"
                  title="Fullscreen"
                >
                  <Maximize className="w-4 h-4 text-white" />
                </button>
              </div>
            )}
          </div>

          {/* SCHEDULE MODE CONTROLS: Sandbox-Free Source Switcher, Episode Picker & Auto-Advance Strip */}
          {!isLiveHlsMode && (
            <div className="mt-4 space-y-3">
              {/* Sandbox-Free vs Exact TMDB Full-Episode Source Selector */}
              <div className="p-3.5 bg-neutral-900/90 border border-white/10 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-bold text-white">
                      {scheduleSourceMode === "sandbox_free"
                        ? "Sandbox-Free Episode Player Active"
                        : "Direct Multi-Server Episode Mode"}
                    </span>
                    {insideSandboxedHost && scheduleSourceMode === "tmdb_embed" && (
                      <span className="text-[10px] font-mono bg-sky-500/20 text-sky-300 border border-sky-500/30 px-2 py-0.5 rounded">
                        Preview iframe detected
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-zinc-400">
                    {scheduleSourceMode === "sandbox_free"
                      ? "Plays cleanly inside embedded previews with zero 'Disable sandbox' errors and automatic end-of-episode detection."
                      : insideSandboxedHost
                        ? "Third-party embed servers may require opening in a standalone browser tab to clear preview frame restrictions."
                        : `Streaming exact TMDB full episodes across all ${STREAMING_SERVERS.length} servers.`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setScheduleSourceMode("sandbox_free")}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                      scheduleSourceMode === "sandbox_free"
                        ? "bg-emerald-500 text-black font-black shadow"
                        : "bg-white/5 text-zinc-300 hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    Sandbox-Free Stream ✓
                  </button>
                  <button
                    type="button"
                    onClick={() => setScheduleSourceMode("tmdb_embed")}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                      scheduleSourceMode === "tmdb_embed"
                        ? "bg-sky-500 text-black font-black shadow"
                        : "bg-white/5 text-zinc-300 hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    {STREAMING_SERVERS.length}-Server TMDB Full Ep
                  </button>
                  {tmdbIframeUrl && (
                    <a
                      href={tmdbIframeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 border border-sky-500/40 text-sky-300 text-[11px] font-bold flex items-center gap-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open S{selectedSeason}E{selectedEpisode} Tab</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Now On Air, Episode Controls & Auto-Play Next Bar */}
              <div className="p-3.5 bg-neutral-900/70 border border-white/10 rounded-2xl space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <Play className={`w-3.5 h-3.5 shrink-0 ${isKidsChannel ? "text-sky-400" : "text-sky-400"}`} />
                    <span className="font-bold text-white truncate">
                      Now Playing: {activeSlot.showTitle} — S{selectedSeason} Ep{selectedEpisode} ({activeEpisodeTitle})
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (selectedEpisode > 1) {
                          setSelectedEpisode((ep) => ep - 1);
                          setEpisodeElapsedSeconds(0);
                          setReloadNonce((n) => n + 1);
                        }
                      }}
                      disabled={selectedEpisode <= 1}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-40 border border-white/10 text-[10px] font-mono font-bold text-zinc-200 cursor-pointer flex items-center gap-1"
                    >
                      <SkipBack className="w-3 h-3" />
                      <span>Prev Ep</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => advancePlayback("next_episode")}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-mono font-bold text-emerald-300 cursor-pointer flex items-center gap-1"
                    >
                      <span>Next Ep</span>
                      <SkipForward className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => advancePlayback("next_show")}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-mono font-bold text-zinc-200 cursor-pointer"
                    >
                      Next Show ⏭
                    </button>
                  </div>
                </div>

                {/* Auto-Play Next Status & Mode Toggle */}
                <div className="flex flex-wrap items-center justify-between gap-2 bg-black/40 border border-white/5 rounded-xl px-3 py-2 text-[11px]">
                  <div className="flex items-center gap-2 min-w-0">
                    <button
                      type="button"
                      onClick={() => setAutoAdvanceEnabled((v) => !v)}
                      className={`px-2 py-0.5 rounded font-mono font-bold cursor-pointer ${
                        autoAdvanceEnabled
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          : "bg-zinc-800 text-zinc-400 border border-white/10"
                      }`}
                    >
                      {autoAdvanceEnabled ? "Auto-Next ON ✓" : "Auto-Next OFF"}
                    </button>
                    <span className="text-zinc-300 truncate">
                      Up Next in <strong className="text-white font-mono">{formatTime(episodeRemainingSeconds)}</strong>:{" "}
                      <span className="text-sky-300 font-semibold">{nextUpLabel}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 font-mono text-[10px]">
                    <button
                      type="button"
                      onClick={() => setAutoAdvanceMode("next_episode")}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        autoAdvanceMode === "next_episode"
                          ? "bg-sky-500 text-black font-bold"
                          : "bg-white/5 text-zinc-400 hover:text-white"
                      }`}
                    >
                      Binge Episodes
                    </button>
                    <button
                      type="button"
                      onClick={() => setAutoAdvanceMode("next_show")}
                      className={`px-2 py-0.5 rounded cursor-pointer ${
                        autoAdvanceMode === "next_show"
                          ? "bg-sky-500 text-black font-bold"
                          : "bg-white/5 text-zinc-400 hover:text-white"
                      }`}
                    >
                      Rotate Shows
                    </button>
                  </div>
                </div>

                {/* Show Lineup Strip */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
                  {liveData.playlist.map((slot, idx) => {
                    const selected = selectedSlotIndex === idx;
                    return (
                      <button
                        key={`${slot.showTitle}-${idx}`}
                        type="button"
                        onClick={() => {
                          setSelectedSlotIndex(idx);
                          setSelectedSeason(slot.season || 1);
                          setSelectedEpisode(1);
                          setEpisodeElapsedSeconds(0);
                          setEpisodeRemainingSeconds(slot.durationSeconds || 1380);
                          setReloadNonce((n) => n + 1);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 border ${
                          selected
                            ? isKidsChannel
                              ? "bg-sky-500 text-black border-sky-400/40 font-extrabold"
                              : "bg-sky-500 text-black border-sky-400/40 font-extrabold"
                            : "bg-black/40 text-zinc-300 border-white/10 hover:bg-white/10"
                        }`}
                      >
                        {slot.showTitle}
                      </button>
                    );
                  })}
                </div>

                {/* Season & Episode Quick Selector Strip (All Full Episodes, not just Ep 1!) */}
                <div className="space-y-1.5 pt-1 border-t border-white/5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-zinc-400">
                    <span className="flex items-center gap-1 uppercase font-bold">
                      <Layers className="w-3 h-3 text-sky-400" />
                      Seasons &amp; Full Episodes ({maxEpisodesInCurrentSeason} in S{selectedSeason}):
                    </span>
                    {showSeasons.length > 1 && (
                      <div className="flex items-center gap-1 overflow-x-auto">
                        {showSeasons.slice(0, 8).map((s) => (
                          <button
                            key={s.seasonNumber}
                            type="button"
                            onClick={() => {
                              setSelectedSeason(s.seasonNumber);
                              setSelectedEpisode(1);
                              setEpisodeElapsedSeconds(0);
                              setReloadNonce((n) => n + 1);
                            }}
                            className={`px-2 py-0.5 rounded cursor-pointer ${
                              selectedSeason === s.seasonNumber
                                ? "bg-sky-500 text-black font-black"
                                : "bg-white/5 text-zinc-300 hover:bg-white/10"
                            }`}
                          >
                            S{s.seasonNumber}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                    {Array.from({ length: maxEpisodesInCurrentSeason }, (_, i) => i + 1).map((epNum) => {
                      const active = selectedEpisode === epNum;
                      const meta = seasonEpisodes.find((m) => m.episodeNumber === epNum);
                      return (
                        <button
                          key={epNum}
                          type="button"
                          onClick={() => {
                            setSelectedEpisode(epNum);
                            setEpisodeElapsedSeconds(0);
                            setEpisodeRemainingSeconds(meta?.durationSeconds || activeSlot.durationSeconds || 1380);
                            setReloadNonce((n) => n + 1);
                          }}
                          title={meta?.title || `Episode ${epNum}`}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold shrink-0 cursor-pointer border transition-all ${
                            active
                              ? "bg-sky-500 text-black border-sky-400 font-black"
                              : "bg-black/40 text-zinc-300 border-white/10 hover:bg-white/10"
                          }`}
                        >
                          Ep {epNum}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* SERVER ROUTE SELECTOR BAR (Shown when Direct Multi-Server TMDB Mode is selected) */}
              {scheduleSourceMode === "tmdb_embed" && tmdbId && updateEmbedServer && (
                <div className="p-3.5 bg-neutral-900/80 border border-white/10 rounded-2xl flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center space-x-2">
                    <Radio className={`w-3.5 h-3.5 ${isKidsChannel ? "text-sky-400" : "text-sky-400"} animate-pulse`} />
                    <span className="text-zinc-300 font-bold uppercase text-[10.5px]">TMDB Server Node:</span>
                    <span className="text-sky-300 font-mono uppercase font-bold text-[10px] bg-neutral-900/50 px-2 py-0.5 rounded border border-sky-500/30">
                      {getServerMeta(server).label} ({getServerMeta(server).name})
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {STREAMING_SERVERS.map((srv) => {
                      const isActive = server === srv.id;
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => {
                            updateEmbedServer(srv.id);
                            setReloadNonce((n) => n + 1);
                          }}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                            isActive
                              ? "bg-sky-500 text-black font-extrabold shadow-md ring-1 ring-sky-400"
                              : "bg-neutral-800 text-zinc-400 hover:text-white"
                          }`}
                        >
                          {srv.label} ({srv.name})
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
