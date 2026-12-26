import React, { useState, useEffect, useRef, useCallback } from "react";
import { resolvePosterUrl } from "../lib/mediaImage";
import {
  Users,
  Tv,
  Smartphone,
  Search,
  Share2,
  Play,
  Pause,
  Send,
  Copy,
  Check,
  ExternalLink,
  X,
  Film,
  Mic,
  MicOff,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Loader2,
  Smile
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  onSnapshot,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  serverTimestamp,
  deleteDoc
} from "firebase/firestore";
import { db, auth } from "../lib/firebase";
import { logFirestoreError, OperationType } from "../lib/firebaseErrors";
import { STREAMING_SERVERS, normalizeServerId, buildCanonicalEmbedUrl } from "../lib/streamingServers";
import {
  safeGetStorage,
  safeSetStorage,
  safeCopyText,
  getValidIdToken,
  isInsideIframe,
  sanitizeExternalUrl
} from "../lib/safeWeb";

interface Movie {
  id: number;
  title?: string;
  name?: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
}

interface ChatMessage {
  id: string;
  sender: string;
  senderUid?: string;
  message: string;
  timestamp: any;
  type?: "text" | "audio";
  audioUrl?: string;
  duration?: number;
  deleted?: boolean;
}

interface SyncRoomProps {
  onPlayMovie: (movie: any) => void;
  moviesList: any[];
  initialRoomId?: string;
  onConnectTvCode?: (code: string) => void;
  onOpenTvGuide?: () => void;
  onPlaybackStateChange?: (isWatching: boolean) => void;
  isTvMode?: boolean;
  isTvRemoteActive?: boolean;
  tvPairCode?: string;
  liveChannels?: any[];
  remotePartyRequest?: { code: string; seq: number } | null;
  remoteChatMessage?: { id: string; sender: string; message: string; ts: number } | null;
  onSendTvPartyCommand?: (payload: {
    command: "watch_party" | "room_chat";
    watchPartyCode?: string;
    chatMessage?: { sender: string; message: string };
    media?: { id: string; type: string; title: string } | null;
  }) => void;
}

type PartyPickerTab = "movies" | "cartoons" | "live" | "football" | "wildlife";

function extractYoutubeEmbedUrl(raw: string): string | null {
  if (!raw) return null;
  if (/youtube(-nocookie)?\.com\/embed\//i.test(raw)) {
    return raw.includes("autoplay=") ? raw : `${raw}${raw.includes("?") ? "&" : "?"}autoplay=1&playsinline=1&rel=0`;
  }
  const m = raw.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{6,15})/i);
  if (m?.[1]) return `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&playsinline=1&rel=0`;
  return null;
}

const WatchPartyLivePlayer = ({
  url,
  title,
  isTvMode = false
}: {
  url: string;
  title: string;
  isTvMode?: boolean;
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [useProxy, setUseProxy] = useState(isTvMode);
  const [playerError, setPlayerError] = useState<string | null>(null);
  const ytEmbed = extractYoutubeEmbedUrl(url);
  const isDirectVideo = /\.(mp4|webm)(\?|$)/i.test(url);

  useEffect(() => {
    setUseProxy(isTvMode);
    setPlayerError(null);
  }, [url, isTvMode]);

  useEffect(() => {
    if (!url || ytEmbed || isDirectVideo) return;
    const video = videoRef.current;
    if (!video) return;

    let destroyed = false;
    let hlsInstance: any = null;
    const srcUrl = useProxy
      ? `/api/proxy-m3u8?${isTvMode ? "tv=1&" : ""}url=${encodeURIComponent(url)}`
      : url;

    const startPlayback = async () => {
      try {
        const mod = await import("hls.js");
        const Hls = mod.default;
        if (destroyed || !videoRef.current) return;
        if (Hls && Hls.isSupported()) {
          hlsInstance = new Hls({
            enableWorker: !isTvMode,
            lowLatencyMode: false,
            backBufferLength: isTvMode ? 10 : 25,
            maxBufferLength: isTvMode ? 18 : 30
          });
          hlsInstance.loadSource(srcUrl);
          hlsInstance.attachMedia(videoRef.current);
          hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
            videoRef.current?.play().catch(() => {});
          });
          hlsInstance.on(Hls.Events.ERROR, (_e: any, data: any) => {
            if (!data?.fatal || destroyed) return;
            if (!useProxy) {
              setUseProxy(true);
            } else if (videoRef.current?.canPlayType("application/vnd.apple.mpegurl")) {
              hlsInstance?.destroy();
              videoRef.current.src = srcUrl;
              videoRef.current.play().catch(() => {});
            } else {
              setPlayerError("Live stream paused or unavailable. Try reloading or picking another channel.");
            }
          });
        } else if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
          videoRef.current.src = srcUrl;
          videoRef.current.play().catch(() => {});
        } else {
          setPlayerError("This browser does not support HLS live playback.");
        }
      } catch {
        if (!destroyed && !useProxy) setUseProxy(true);
        else if (!destroyed) setPlayerError("Could not start live stream player.");
      }
    };

    void startPlayback();
    return () => {
      destroyed = true;
      try { hlsInstance?.destroy(); } catch {}
    };
  }, [url, ytEmbed, isDirectVideo, useProxy, isTvMode]);

  if (ytEmbed) {
    return (
      <iframe
        key={`wp-yt-${ytEmbed}`}
        src={ytEmbed}
        className="w-full h-full border-0"
        allowFullScreen
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        title={title}
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }

  if (playerError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#090c14] p-6 text-center gap-3">
        <p className="text-sm font-bold text-white">{playerError}</p>
        <button
          type="button"
          onClick={() => {
            setPlayerError(null);
            setUseProxy((v) => !v);
          }}
          className="min-h-[42px] px-4 py-2 rounded-xl bg-sky-500 text-slate-950 font-bold text-xs cursor-pointer"
        >
          Retry Stream ({useProxy ? "Direct" : "TV Proxy"})
        </button>
      </div>
    );
  }

  return (
    <video
      ref={videoRef}
      src={isDirectVideo ? url : undefined}
      controls
      autoPlay
      playsInline
      className="w-full h-full bg-black object-contain"
    />
  );
};

const CINEMATIC_ADJECTIVES = [
  "Golden",
  "Midnight",
  "Velvet",
  "Solar",
  "Silver",
  "Cosmic",
  "Crimson",
  "Nordic",
  "Amber",
  "Pacific"
];
const CINEMATIC_NOUNS = [
  "Viewer",
  "Director",
  "Cinephile",
  "Critique",
  "Watcher",
  "Producer",
  "FilmFan",
  "Guest"
];

function generateRandomNickname(): string {
  const adj = CINEMATIC_ADJECTIVES[Math.floor(Math.random() * CINEMATIC_ADJECTIVES.length)];
  const noun = CINEMATIC_NOUNS[Math.floor(Math.random() * CINEMATIC_NOUNS.length)];
  const num = Math.floor(100 + Math.random() * 900);
  return `${adj}${noun}_${num}`;
}

const QUICK_REACTIONS = ["❤️", "🔥", "😂", "🍿", "😱"];
const CHAT_EMOJIS = [
  "😀", "😂", "🤣", "😍", "🥰", "😎", "🤩", "🤔",
  "😭", "😱", "🤯", "🥳", "😴", "🙌", "👏", "🤝",
  "🔥", "❤️", "💖", "💯", "🍿", "🎬", "📺", "✨"
];

const AudioBubblePlayer = ({ src, duration }: { src: string; duration?: number }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setCurrentTime(audio.currentTime);
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const formatTime = (secs: number) => {
    const safe = Math.max(0, Math.floor(secs || 0));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="flex items-center gap-2.5 bg-black/30 px-2.5 py-2 rounded-xl border border-white/10 min-w-[180px]">
      <audio ref={audioRef} src={src} preload="metadata" />
      <button
        type="button"
        onClick={togglePlay}
        className="w-9 h-9 rounded-full bg-sky-500 hover:bg-sky-400 text-black flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-95"
        aria-label={isPlaying ? "Pause voice note" : "Play voice note"}
      >
        {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current translate-x-0.5" />}
      </button>
      <div className="flex-1 min-w-0">
        <div className="h-1.5 bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-sky-400 transition-all"
            style={{ width: duration ? `${Math.min(100, (currentTime / duration) * 100)}%` : isPlaying ? "60%" : "0%" }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-zinc-400 mt-1">
          <span>Voice Note</span>
          <span>{formatTime(isPlaying ? currentTime : duration || 0)}</span>
        </div>
      </div>
    </div>
  );
};

export default function SocialSyncRoom({
  onPlayMovie: _onPlayMovie,
  moviesList,
  initialRoomId,
  onConnectTvCode,
  onOpenTvGuide,
  onPlaybackStateChange,
  isTvMode = false,
  isTvRemoteActive = false,
  tvPairCode = "",
  liveChannels = [],
  remotePartyRequest = null,
  remoteChatMessage = null,
  onSendTvPartyCommand
}: SyncRoomProps) {
  const insideIframe = isInsideIframe();
  const supportsVoiceNotes =
    !isTvMode &&
    typeof window !== "undefined" &&
    typeof MediaRecorder !== "undefined" &&
    Boolean(navigator?.mediaDevices?.getUserMedia);

  const [mode, setMode] = useState<"hub" | "room" | "tv-receiver" | "remote-controller">("hub");
  const [hubTab, setHubTab] = useState<"party" | "cast">("party");
  const [pickerTab, setPickerTab] = useState<PartyPickerTab>("movies");
  const [extraPool, setExtraPool] = useState<Record<Exclude<PartyPickerTab, "movies">, any[]>>({
    cartoons: [],
    live: [],
    football: [],
    wildlife: []
  });
  const [isExtraLoading, setIsExtraLoading] = useState(false);

  // Identity
  const [hostName, setHostName] = useState(() => {
    const saved = safeGetStorage("social_sync_username");
    if (saved) return saved;
    const generated = generateRandomNickname();
    safeSetStorage("social_sync_username", generated);
    return generated;
  });
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(hostName);

  // Movie Picker State (Hub & In-Room switcher)
  const [fallbackMovies, setFallbackMovies] = useState<Movie[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [joinCodeInput, setJoinCodeInput] = useState(initialRoomId || "");
  const [isCreatingRoom, setIsCreatingRoom] = useState(false);
  const [isJoiningRoom, setIsJoiningRoom] = useState(false);

  // Active Room State
  const [activeRoomId, setActiveRoomId] = useState("");
  const [roomData, setRoomData] = useState<any>(null);
  const [roomUsers, setRoomUsers] = useState<any[]>([]);
  const [showParticipants, setShowParticipants] = useState(false);
  const [showInRoomPicker, setShowInRoomPicker] = useState(false);
  const [inRoomSearchQuery, setInRoomSearchQuery] = useState("");
  const [inRoomSearchResults, setInRoomSearchResults] = useState<Movie[]>([]);
  const [isInRoomSearching, setIsInRoomSearching] = useState(false);

  // TV Season/Episode metadata when a TV show is active in room
  const [tvSeasons, setTvSeasons] = useState<{ season_number: number; episode_count: number; name?: string }[]>([]);

  // Sandbox-free preview mirror inside iframe previews
  const [isMirrorMode, setIsMirrorMode] = useState(false);
  const [sandboxEmbedOverride, setSandboxEmbedOverride] = useState(false);
  const [mirrorData, setMirrorData] = useState<{
    loading: boolean;
    youtubeId: string | null;
    dailymotionId: string | null;
    useDailymotion: boolean;
    title: string | null;
  }>({ loading: false, youtubeId: null, dailymotionId: null, useDailymotion: false, title: null });

  // Chat & Reactions
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [showChatEmojiPicker, setShowChatEmojiPicker] = useState(false);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [floatingEmojis, setFloatingEmojis] = useState<{ id: string; emoji: string; left: number }[]>([]);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const chatInputRef = useRef<HTMLInputElement | null>(null);
  const typingTimeoutRef = useRef<any>(null);

  useEffect(() => {
    const watching = mode === "room" || (mode === "tv-receiver" && Boolean(roomData?.mediaId));
    onPlaybackStateChange?.(watching);
    return () => {
      onPlaybackStateChange?.(false);
    };
  }, [mode, roomData?.mediaId, onPlaybackStateChange]);

  // Voice Note recording
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<any>(null);

  // Smart TV Pairing States
  const [tvPairingCode, setTvPairingCode] = useState("");
  const [remoteCodeInput, setRemoteCodeInput] = useState("");
  const [remoteSearchQuery, setRemoteSearchQuery] = useState("");
  const [remoteSearchResults, setRemoteSearchResults] = useState<Movie[]>([]);

  // UI feedback
  const [copiedState, setCopiedState] = useState<"code" | "link" | null>(null);
  const [notice, setNotice] = useState<{ text: string; tone: "info" | "success" | "error" } | null>(null);

  const showNotice = useCallback((text: string, tone: "info" | "success" | "error" = "info") => {
    setNotice({ text, tone });
    setTimeout(() => {
      setNotice((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  }, []);

  const getMemberDocId = () => {
    const uid = auth.currentUser?.uid;
    if (uid && /^[a-zA-Z0-9_-]{3,128}$/.test(uid)) return uid;
    return hostName.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 60) || "guest_member";
  };

  // Load fallback trending posters if moviesList prop is empty
  useEffect(() => {
    if (Array.isArray(moviesList) && moviesList.length > 0) {
      if (!selectedMovie) setSelectedMovie(moviesList[0]);
      return;
    }
    fetch("/api/movies/trending")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const list = Array.isArray(d?.results) ? d.results : [];
        if (list.length > 0) {
          setFallbackMovies(list);
          setSelectedMovie((cur) => cur || list[0]);
        }
      })
      .catch(() => {});
  }, [moviesList]);

  const dedupeMediaList = useCallback((items: Movie[]): Movie[] => {
    const seen = new Set<string>();
    const out: Movie[] = [];
    for (const item of items) {
      if (!item || item.id === undefined || item.id === null) continue;
      const mType = (item as any).media_type || (item.first_air_date || (item.name && !item.title) ? "tv" : "movie");
      const key = `${mType}_${String(item.id)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(item);
    }
    return out;
  }, []);

  const displayPool: Movie[] = dedupeMediaList(moviesList && moviesList.length > 0 ? moviesList : fallbackMovies).slice(0, 18);

  // Search movies & TV for Hub picker
  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }
    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const [mRes, tvRes] = await Promise.all([
          fetch(`/api/movies/search?query=${encodeURIComponent(q)}`),
          fetch(`/api/tv/search?query=${encodeURIComponent(q)}`)
        ]);
        const mJson = mRes.ok ? await mRes.json() : { results: [] };
        const tJson = tvRes.ok ? await tvRes.json() : { results: [] };
        const merged = dedupeMediaList([
          ...(Array.isArray(mJson.results) ? mJson.results : []).slice(0, 8),
          ...(Array.isArray(tJson.results) ? tJson.results : []).slice(0, 6)
        ]);
        setSearchResults(merged);
      } catch {
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 320);
    return () => clearTimeout(timer);
  }, [searchQuery, dedupeMediaList]);

  // Search movies & TV inside room
  useEffect(() => {
    const q = inRoomSearchQuery.trim();
    if (!q || !showInRoomPicker) {
      setInRoomSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setIsInRoomSearching(true);
      try {
        const [mRes, tvRes] = await Promise.all([
          fetch(`/api/movies/search?query=${encodeURIComponent(q)}`),
          fetch(`/api/tv/search?query=${encodeURIComponent(q)}`)
        ]);
        const mJson = mRes.ok ? await mRes.json() : { results: [] };
        const tJson = tvRes.ok ? await tvRes.json() : { results: [] };
        setInRoomSearchResults(
          dedupeMediaList([
            ...(Array.isArray(mJson.results) ? mJson.results : []).slice(0, 6),
            ...(Array.isArray(tJson.results) ? tJson.results : []).slice(0, 4)
          ])
        );
      } catch {
        setInRoomSearchResults([]);
      } finally {
        setIsInRoomSearching(false);
      }
    }, 320);
    return () => clearTimeout(timer);
  }, [inRoomSearchQuery, showInRoomPicker, dedupeMediaList]);

  // Search movies for Smart TV Remote
  useEffect(() => {
    const q = remoteSearchQuery.trim();
    if (!q || mode !== "remote-controller") {
      setRemoteSearchResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const [mRes, tvRes] = await Promise.all([
          fetch(`/api/movies/search?query=${encodeURIComponent(q)}`),
          fetch(`/api/tv/search?query=${encodeURIComponent(q)}`)
        ]);
        const mJson = mRes.ok ? await mRes.json() : { results: [] };
        const tJson = tvRes.ok ? await tvRes.json() : { results: [] };
        setRemoteSearchResults(
          dedupeMediaList([
            ...(Array.isArray(mJson.results) ? mJson.results : []).slice(0, 6),
            ...(Array.isArray(tJson.results) ? tJson.results : []).slice(0, 4)
          ])
        );
      } catch {}
    }, 320);
    return () => clearTimeout(timer);
  }, [remoteSearchQuery, mode, dedupeMediaList]);

  // Load Cartoons / Live TV / Football / Wildlife feeds on demand for Watch Party
  useEffect(() => {
    if (pickerTab === "movies") return;
    if (pickerTab === "live" && Array.isArray(liveChannels) && liveChannels.length > 0) {
      setExtraPool((prev) => ({
        ...prev,
        live: liveChannels.slice(0, 60).map((c: any) => ({
          id: String(c.id || c.name),
          title: c.name || "Live TV",
          name: c.name || "Live TV",
          media_type: "movie",
          streamKind: "live",
          streamUrl: c.servers?.server1 || c.streamUrl || "",
          poster_path: null,
          logo: c.logo || "/movie_arena_icon.webp",
          overview: `${c.country || "Live"} • ${c.category || "Channel"}`
        }))
      }));
      return;
    }
    if (extraPool[pickerTab].length > 0) return;
    let cancelled = false;
    setIsExtraLoading(true);
    const endpoint =
      pickerTab === "cartoons"
        ? "/api/cartoons/popular?page=1"
        : pickerTab === "live"
          ? "/api/iptv/channels?country=ALL"
          : pickerTab === "football"
            ? "/api/sports/scrape-live?category=football&limit=40"
            : "/api/wildlife/documentaries";
    fetch(endpoint)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        let mapped: any[] = [];
        if (pickerTab === "cartoons") {
          mapped = (Array.isArray(data.results) ? data.results : []).slice(0, 30).map((c: any) => ({
            ...c,
            streamKind: "cartoon"
          }));
        } else if (pickerTab === "live") {
          mapped = (Array.isArray(data.channels) ? data.channels : []).slice(0, 60).map((c: any) => ({
            id: String(c.id || c.name),
            title: c.name || "Live TV",
            name: c.name || "Live TV",
            media_type: "movie",
            streamKind: "live",
            streamUrl: c.servers?.server1 || c.streamUrl || "",
            logo: c.logo || "/movie_arena_icon.webp",
            overview: `${c.country || "Live"} • ${c.category || "Channel"}`
          }));
        } else if (pickerTab === "football") {
          const tvChans = (Array.isArray(data.tvChannels) ? data.tvChannels : []).map((t: any) => ({
            id: String(t.id || t.name),
            title: t.name || t.title || "Football Live",
            name: t.name || t.title || "Football Live",
            media_type: "movie",
            streamKind: "football",
            streamUrl: t.streamUrl || "",
            logo: t.logo || "/movie_arena_icon.webp",
            overview: t.badge || "24/7 Football TV"
          }));
          const liveMatches = (Array.isArray(data.matches) ? data.matches : [])
            .filter((m: any) => m?.streamUrl || m?.streams?.[0]?.url)
            .slice(0, 20)
            .map((m: any) => ({
              id: String(m.id || m.title),
              title: m.title || `${m.homeTeam || ""} vs ${m.awayTeam || ""}`.trim() || "Live Match",
              name: m.title || "Live Match",
              media_type: "movie",
              streamKind: "football",
              streamUrl: m.streamUrl || m.streams?.[0]?.url || "",
              logo: "/movie_arena_icon.webp",
              overview: m.league || "Live Match"
            }));
          mapped = [...tvChans, ...liveMatches];
        } else if (pickerTab === "wildlife") {
          mapped = (Array.isArray(data.documentaries) ? data.documentaries : []).slice(0, 24).map((d: any) => ({
            id: String(d.id || d.title),
            title: d.title || "Wildlife 4K",
            name: d.title || "Wildlife 4K",
            media_type: "movie",
            streamKind: "wildlife",
            streamUrl: d.streamUrl || d.videoUrl || (d.sources?.[0]?.url) || "",
            logo: d.thumbnail || d.poster || "/movie_arena_icon.webp",
            overview: d.category || "4K Wildlife Live"
          }));
        }
        setExtraPool((prev) => ({ ...prev, [pickerTab]: mapped }));
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setIsExtraLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [pickerTab, liveChannels]);

  // Auto-join room from invite URL ?room=123456
  useEffect(() => {
    if (initialRoomId && initialRoomId.trim() && mode === "hub") {
      handleJoinRoomWithCode(initialRoomId.trim());
    }
  }, [initialRoomId]);

  // Auto-join room when paired Phone opens a Watch Party
  const lastRemotePartySeqRef = useRef<number>(0);
  useEffect(() => {
    if (!remotePartyRequest?.code || !remotePartyRequest.seq) return;
    if (remotePartyRequest.seq === lastRemotePartySeqRef.current) return;
    lastRemotePartySeqRef.current = remotePartyRequest.seq;
    const clean = remotePartyRequest.code.trim().toUpperCase();
    setJoinCodeInput(clean);
    if (auth.currentUser) {
      void handleJoinRoomWithCode(clean);
    } else {
      // Guest TV mode: display paired room immediately so Phone-relayed messages appear live
      setActiveRoomId(clean);
      setRoomData((prev: any) => prev || { id: clean, hostName: "Phone Remote", title: `Watch Party #${clean}`, mediaType: "movie", playbackState: "playing" });
      setMode("room");
      showNotice(`Opened Watch Party #${clean} from paired phone!`, "success");
    }
  }, [remotePartyRequest?.seq]);

  // Receive real-time chat messages relayed from a paired Phone
  const lastRemoteChatIdRef = useRef<string>("");
  useEffect(() => {
    if (!remoteChatMessage?.id || remoteChatMessage.id === lastRemoteChatIdRef.current) return;
    lastRemoteChatIdRef.current = remoteChatMessage.id;
    setChatMessages((prev) => {
      if (prev.some((m) => m.id === remoteChatMessage.id || (m.sender === remoteChatMessage.sender && m.message === remoteChatMessage.message && Date.now() - remoteChatMessage.ts < 3000))) {
        return prev;
      }
      return [
        ...prev,
        {
          id: remoteChatMessage.id,
          sender: remoteChatMessage.sender,
          message: remoteChatMessage.message,
          type: "text",
          timestamp: remoteChatMessage.ts
        }
      ];
    });
  }, [remoteChatMessage?.id]);

  // Hydrate TV show seasons when room has a TV show active
  useEffect(() => {
    if (roomData?.mediaType !== "tv" || !roomData?.mediaId) {
      setTvSeasons([]);
      return;
    }
    fetch(`/api/tv/details/${roomData.mediaId}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.seasons)) {
          setTvSeasons(data.seasons.filter((s: any) => s.season_number > 0));
        }
      })
      .catch(() => {});
  }, [roomData?.mediaId, roomData?.mediaType]);

  // Firestore Real-time Room + Users + Chats listeners
  useEffect(() => {
    if (mode !== "room" || !activeRoomId) return;

    const roomRef = doc(db, "rooms", activeRoomId);
    const unsubRoom = onSnapshot(
      roomRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setRoomData(data);
          const typers = Array.isArray(data.typingUsers)
            ? data.typingUsers.filter((n: string) => n && n !== hostName)
            : [];
          setTypingUsers(typers);

          if (data.lastEmote && data.lastEmoteTime) {
            const emoteId = `${data.lastEmoteTime}_${Math.random().toString(36).slice(2, 6)}`;
            setFloatingEmojis((prev) => [
              ...prev.slice(-8),
              { id: emoteId, emoji: data.lastEmote, left: 10 + Math.floor(Math.random() * 75) }
            ]);
            setTimeout(() => {
              setFloatingEmojis((prev) => prev.filter((item) => item.id !== emoteId));
            }, 3000);
          }
        }
      },
      (err) => {
        console.warn("[Room Sync Listener Error]", err?.message || err);
      }
    );

    const unsubUsers = onSnapshot(
      collection(db, "rooms", activeRoomId, "users"),
      (snap) => {
        setRoomUsers(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      (err) => {
        console.warn("[Room Members Listener Error]", err?.message || err);
      }
    );

    const chatsQ = query(collection(db, "rooms", activeRoomId, "chats"), orderBy("timestamp", "asc"), limit(120));
    const unsubChats = onSnapshot(
      chatsQ,
      (snap) => {
        setChatMessages(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as any)
          }))
        );
      },
      (err) => {
        console.warn("[Room Chats Listener Error]", err?.message || err);
      }
    );

    return () => {
      unsubRoom();
      unsubUsers();
      unsubChats();
    };
  }, [mode, activeRoomId, hostName]);

  // Auto-scroll chat container internally on new messages (never scrolls window)
  useEffect(() => {
    const el = chatScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [chatMessages.length]);

  // Firestore listener for TV Receiver mode
  useEffect(() => {
    if (mode !== "tv-receiver" || !tvPairingCode) return;
    const unsubTv = onSnapshot(
      doc(db, "rooms", tvPairingCode),
      (snap) => {
        if (snap.exists()) {
          const updated = snap.data();
          setRoomData(updated);
          if (updated.lastEmote && updated.lastEmoteTime) {
            const emoteId = `${updated.lastEmoteTime}_${Math.random().toString(36).slice(2, 6)}`;
            setFloatingEmojis((prev) => [
              ...prev.slice(-8),
              { id: emoteId, emoji: updated.lastEmote, left: 10 + Math.floor(Math.random() * 75) }
            ]);
            setTimeout(() => {
              setFloatingEmojis((prev) => prev.filter((item) => item.id !== emoteId));
            }, 3000);
          }
        }
      },
      (err) => {
        console.warn("[TV Receiver Sync Error]", err?.message || err);
      }
    );
    return () => unsubTv();
  }, [mode, tvPairingCode]);

  const registerPresence = async (roomId: string) => {
    const memberId = getMemberDocId();
    const uid = auth.currentUser?.uid;
    const payload: Record<string, any> = {
      name: hostName.slice(0, 100),
      joinedAt: new Date().toISOString()
    };
    if (uid) payload.uid = uid;
    await setDoc(doc(db, "rooms", roomId, "users", memberId), payload).catch(() => {});
  };

  // Create Watch Party Room
  const handleCreateRoom = async (movieOverride?: Movie) => {
    const target = movieOverride || selectedMovie || displayPool[0];
    if (!target) {
      showNotice("Pick a movie or show first to start your Watch Party.", "error");
      return;
    }
    if (!auth.currentUser) {
      showNotice("Sign in with your account to host a synced Watch Party.", "error");
      return;
    }

    setIsCreatingRoom(true);
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const isTvShow = Boolean(target.first_air_date || (target.name && !target.title));
    const title = (target.title || target.name || "Watch Party Cinema").slice(0, 200);
    const uid = auth.currentUser.uid;
    const streamKind = (target as any).streamKind || (isTvShow ? "tv" : "movie");
    const streamUrl = typeof (target as any).streamUrl === "string" ? (target as any).streamUrl : "";

    const initialRoom: Record<string, any> = {
      id: code,
      hostUid: uid,
      hostName,
      title,
      mediaId: target.id,
      mediaType: isTvShow ? "tv" : "movie",
      streamKind,
      ...(streamUrl ? { streamUrl: streamUrl.slice(0, 1000) } : {}),
      season: isTvShow ? 1 : null,
      episode: isTvShow ? 1 : null,
      overview: (target.overview || "").slice(0, 500),
      posterPath: target.poster_path || "",
      backdropPath: target.backdrop_path || "",
      playbackState: "playing",
      videoServer: "autoembed",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastEmote: "",
      lastEmoteTime: ""
    };

    try {
      await setDoc(doc(db, "rooms", code), initialRoom);
      await registerPresence(code);
      await addDoc(collection(db, "rooms", code, "chats"), {
        sender: "System",
        senderUid: uid,
        message: `${hostName} started the watch party for ${title}.`,
        timestamp: serverTimestamp()
      });

      const idToken = await getValidIdToken(auth);
      if (idToken) {
        fetch(`/api/social/rooms/${code}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
          body: JSON.stringify(initialRoom)
        }).catch(() => {});
      }

      setActiveRoomId(code);
      setRoomData(initialRoom);
      setIsMirrorMode(false);
      setSandboxEmbedOverride(false);
      setMode("room");
      if (isTvRemoteActive && onSendTvPartyCommand) {
        onSendTvPartyCommand({
          command: "watch_party",
          watchPartyCode: code,
          media: { id: code, type: "watch_party", title }
        });
      }
      showNotice(`Room #${code} is live! Share the code with friends.`, "success");
    } catch (err: any) {
      logFirestoreError(err, OperationType.CREATE, `rooms/${code}`);
      showNotice(err?.message || "Could not create watch room. Please try again.", "error");
    } finally {
      setIsCreatingRoom(false);
    }
  };

  // Join Watch Party Room
  const handleJoinRoomWithCode = async (rawCode: string) => {
    const cleanCode = rawCode.trim().toUpperCase();
    if (!cleanCode) {
      showNotice("Enter a room code first.", "error");
      return;
    }
    if (!auth.currentUser) {
      showNotice("Sign in with your account to join a synced Watch Party.", "error");
      return;
    }

    setIsJoiningRoom(true);
    try {
      let roomPayload: any = null;
      const dSnap = await getDoc(doc(db, "rooms", cleanCode));
      if (dSnap.exists()) {
        roomPayload = dSnap.data();
      } else {
        const idToken = await getValidIdToken(auth);
        if (idToken) {
          const apiRes = await fetch(`/api/social/rooms/${encodeURIComponent(cleanCode)}`, {
            headers: { Authorization: `Bearer ${idToken}` }
          });
          if (apiRes.ok) {
            const j = await apiRes.json();
            if (j?.room) roomPayload = j.room;
          }
        }
      }

      if (!roomPayload) {
        showNotice(`Room #${cleanCode} was not found. Check the 6-digit code and try again.`, "error");
        return;
      }

      await registerPresence(cleanCode);
      await addDoc(collection(db, "rooms", cleanCode, "chats"), {
        sender: "System",
        senderUid: auth.currentUser.uid,
        message: `${hostName} joined the watch party.`,
        timestamp: serverTimestamp()
      }).catch(() => {});

      setActiveRoomId(cleanCode);
      setRoomData(roomPayload);
      setIsMirrorMode(false);
      setSandboxEmbedOverride(false);
      setMode("room");
      if (isTvRemoteActive && onSendTvPartyCommand) {
        onSendTvPartyCommand({
          command: "watch_party",
          watchPartyCode: cleanCode,
          media: { id: cleanCode, type: "watch_party", title: String(roomPayload?.title || `Watch Party #${cleanCode}`) }
        });
      }
      showNotice(`Joined Watch Room #${cleanCode}!`, "success");
    } catch (err: any) {
      showNotice(err?.message || "Could not join room. Check your connection.", "error");
    } finally {
      setIsJoiningRoom(false);
    }
  };

  const handleLeaveRoom = async () => {
    if (activeRoomId) {
      const memberId = getMemberDocId();
      deleteDoc(doc(db, "rooms", activeRoomId, "users", memberId)).catch(() => {});
    }
    setMode("hub");
    setActiveRoomId("");
    setRoomData(null);
    setChatMessages([]);
    setRoomUsers([]);
    setIsMirrorMode(false);
    setShowInRoomPicker(false);
    setShowParticipants(false);
  };

  const handleUpdateRoomField = async (patch: Record<string, any>) => {
    if (!activeRoomId) return;
    try {
      await updateDoc(doc(db, "rooms", activeRoomId), {
        ...patch,
        updatedAt: new Date().toISOString()
      });
    } catch (err: any) {
      showNotice("Sync update failed: " + (err?.message || "Check connection"), "error");
    }
  };

  const handleSwitchRoomMedia = async (movie: any) => {
    const isTvShow = Boolean(movie.first_air_date || (movie.name && !movie.title));
    const title = (movie.title || movie.name || "Watch Party Cinema").slice(0, 200);
    const streamKind = movie.streamKind || (isTvShow ? "tv" : "movie");
    const streamUrl = typeof movie.streamUrl === "string" ? movie.streamUrl.slice(0, 1000) : "";
    setIsMirrorMode(false);
    setSandboxEmbedOverride(false);
    setShowInRoomPicker(false);
    setInRoomSearchQuery("");

    await handleUpdateRoomField({
      title,
      mediaId: movie.id,
      mediaType: isTvShow ? "tv" : "movie",
      streamKind,
      streamUrl,
      season: isTvShow ? 1 : null,
      episode: isTvShow ? 1 : null,
      overview: (movie.overview || "").slice(0, 500),
      posterPath: movie.poster_path || "",
      backdropPath: movie.backdrop_path || "",
      playbackState: "playing"
    });

    if (activeRoomId && auth.currentUser) {
      addDoc(collection(db, "rooms", activeRoomId, "chats"), {
        sender: "System",
        senderUid: auth.currentUser.uid,
        message: `${hostName} switched playback to "${title}".`,
        timestamp: serverTimestamp()
      }).catch(() => {});
    }
  };

  const handleActivateMirror = async () => {
    const title = String(roomData?.title || "").trim();
    if (!title) return;
    setIsMirrorMode(true);
    setMirrorData({ loading: true, youtubeId: null, dailymotionId: null, useDailymotion: false, title });
    try {
      const isTv = roomData?.mediaType === "tv";
      const url = isTv
        ? `/api/arena-tv/episode-stream?title=${encodeURIComponent(title)}&season=${roomData.season || 1}&episode=${roomData.episode || 1}`
        : `/api/movies/sandbox-fallback?title=${encodeURIComponent(title)}&type=movie`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMirrorData({
        loading: false,
        youtubeId: data.youtubeId || null,
        dailymotionId: data.dailymotionId || null,
        useDailymotion: !data.youtubeId && Boolean(data.dailymotionId),
        title: data.youtubeTitle || data.dailymotionTitle || title
      });
    } catch {
      setMirrorData((prev) => ({ ...prev, loading: false }));
    }
  };

  // Send Text Message (also relays live to paired TV when Phone Remote is connected)
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const text = newMessage.trim();
    if (!text || !activeRoomId) return;
    setNewMessage("");

    if (isTvRemoteActive && onSendTvPartyCommand) {
      onSendTvPartyCommand({
        command: "room_chat",
        chatMessage: {
          sender: hostName.slice(0, 64),
          message: text.slice(0, 500)
        }
      });
    }

    if (!auth.currentUser) {
      if (isTvRemoteActive) {
        setChatMessages((prev) => [
          ...prev,
          { id: `local_${Date.now()}`, sender: hostName, message: text, type: "text", timestamp: Date.now() }
        ]);
      } else {
        showNotice("Sign in to send chat messages in this Watch Party.", "error");
      }
      return;
    }

    try {
      await addDoc(collection(db, "rooms", activeRoomId, "chats"), {
        sender: hostName.slice(0, 100),
        senderUid: auth.currentUser.uid,
        message: text.slice(0, 1000),
        type: "text",
        timestamp: serverTimestamp()
      });
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      updateDoc(doc(db, "rooms", activeRoomId), { typingUsers: [] }).catch(() => {});
    } catch {
      showNotice("Message failed to send.", "error");
    }
  };

  const handleTypingChange = (val: string) => {
    setNewMessage(val);
    if (!activeRoomId || !auth.currentUser) return;
    if (val.trim().length > 0) {
      updateDoc(doc(db, "rooms", activeRoomId), { typingUsers: [hostName] }).catch(() => {});
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        updateDoc(doc(db, "rooms", activeRoomId), { typingUsers: [] }).catch(() => {});
      }, 2500);
    }
  };

  const handleSendReaction = async (emoji: string) => {
    if (!activeRoomId) return;
    updateDoc(doc(db, "rooms", activeRoomId), {
      lastEmote: emoji,
      lastEmoteTime: String(Date.now())
    }).catch(() => {});
  };

  const handleDeleteChat = async (msgId: string) => {
    if (!activeRoomId) return;
    updateDoc(doc(db, "rooms", activeRoomId, "chats", msgId), {
      deleted: true
    }).catch(() => {});
  };

  // Voice Note Recording
  const handleToggleVoiceRecord = async () => {
    if (isRecordingAudio) {
      mediaRecorderRef.current?.stop();
      setIsRecordingAudio(false);
      if (recordTimerRef.current) clearInterval(recordTimerRef.current);
      return;
    }

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      showNotice("Voice recording is not supported on this browser.", "error");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];
      let elapsed = 0;
      setRecordingSeconds(0);

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const senderUid = auth.currentUser?.uid;
        if (!activeRoomId || !senderUid || audioChunksRef.current.length === 0) return;
        const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        if (blob.size > 700000) {
          showNotice("Voice note too long — keep clips under 15 seconds.", "error");
          return;
        }
        const reader = new FileReader();
        reader.onloadend = async () => {
          const dataUrl = typeof reader.result === "string" ? reader.result : "";
          if (!dataUrl) return;
          addDoc(collection(db, "rooms", activeRoomId, "chats"), {
            sender: hostName.slice(0, 100),
            senderUid,
            message: "Voice Note",
            type: "audio",
            audioUrl: dataUrl,
            duration: Math.max(1, elapsed),
            timestamp: serverTimestamp()
          }).catch(() => {});
        };
        reader.readAsDataURL(blob);
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecordingAudio(true);
      recordTimerRef.current = setInterval(() => {
        elapsed += 1;
        setRecordingSeconds(elapsed);
        if (elapsed >= 15) {
          recorder.stop();
          setIsRecordingAudio(false);
          clearInterval(recordTimerRef.current);
        }
      }, 1000);
    } catch {
      showNotice("Microphone permission denied.", "error");
    }
  };

  // Smart TV Receiver & Remote Handlers
  const handleStartTvReceiver = async () => {
    if (!auth.currentUser) {
      showNotice("Sign in with your account first to pair a TV Screen.", "error");
      return;
    }
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const seed = displayPool[0];
    const docData = {
      id: code,
      hostUid: auth.currentUser.uid,
      hostName: `TV_${code}`,
      title: seed ? seed.title || seed.name || "Movie Arena TV" : "Ready to Cast",
      mediaId: seed?.id || "",
      mediaType: "movie",
      playbackState: seed ? "playing" : "idle",
      videoServer: "autoembed",
      createdAt: new Date().toISOString()
    };
    try {
      await setDoc(doc(db, "rooms", code), docData);
      setTvPairingCode(code);
      setActiveRoomId(code);
      setRoomData(docData);
      setMode("tv-receiver");
    } catch (err: any) {
      showNotice(err?.message || "Could not initialize TV Receiver.", "error");
    }
  };

  const handleConnectRemote = async (raw: string) => {
    const clean = raw.trim().toUpperCase();
    if (!clean) return;

    // Check unified Express TV receiver sync room (used by /?role=tv and Watch on TV)
    try {
      if (onConnectTvCode && /^\d{6}$/.test(clean)) {
        const pairRes = await fetch("/api/sync/action", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ room: clean, pair: true, deviceName: hostName || "Phone Remote" })
        });
        if (pairRes.ok) {
          onConnectTvCode(clean);
          return;
        }
      }
      const syncRes = await fetch(`/api/sync/poll/${encodeURIComponent(clean)}`);
      if (syncRes.ok) {
        const syncJson = await syncRes.json();
        if (syncJson?.state?.tvActive && onConnectTvCode) {
          await fetch("/api/sync/action", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ room: clean, pair: true, deviceName: hostName || "Phone Remote" })
          }).catch(() => {});
          onConnectTvCode(clean);
          return;
        }
      }
    } catch {}

    if (!auth.currentUser) {
      showNotice("TV screen not detected with that code. Check your TV screen or sign in first.", "error");
      return;
    }
    try {
      const snap = await getDoc(doc(db, "rooms", clean));
      if (!snap.exists()) {
        showNotice(`TV Screen #${clean} not found. Make sure your TV is open on the pairing screen.`, "error");
        return;
      }
      setActiveRoomId(clean);
      setRoomData(snap.data());
      setMode("remote-controller");
    } catch (err: any) {
      showNotice(err?.message || "Error pairing remote controller.", "error");
    }
  };

  const handleSaveNickname = () => {
    const clean = nameDraft.trim().slice(0, 32);
    if (!clean) return;
    setHostName(clean);
    safeSetStorage("social_sync_username", clean);
    setIsEditingName(false);
    if (activeRoomId && mode === "room") {
      registerPresence(activeRoomId);
    }
  };

  const getActiveEmbedUrl = () => {
    if (!roomData?.mediaId) return "";
    const srv = normalizeServerId(roomData.videoServer || "autoembed");
    const type: "movie" | "tv" = roomData.mediaType === "tv" ? "tv" : "movie";
    return buildCanonicalEmbedUrl(srv, type, roomData.mediaId, roomData.season || 1, roomData.episode || 1);
  };

  const inviteUrl =
    typeof window !== "undefined" && activeRoomId
      ? `${window.location.origin}${window.location.pathname}?tab=sync&room=${encodeURIComponent(activeRoomId)}`
      : "";

  const handleCopyInvite = async (kind: "code" | "link") => {
    const value = kind === "code" ? activeRoomId : inviteUrl;
    if (!value) return;
    const ok = await safeCopyText(value);
    if (ok) {
      setCopiedState(kind);
      setTimeout(() => setCopiedState(null), 2000);
    }
  };

  const handleShareInvite = async () => {
    if (!inviteUrl) return;
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `Watch "${roomData?.title || "a movie"}" together on Movie Arena`,
          text: `Join my Watch Party (#${activeRoomId})`,
          url: inviteUrl
        });
        return;
      } catch {}
    }
    handleCopyInvite("link");
  };

  const activeEmbedUrl = getActiveEmbedUrl();

  return (
    <div id="social-sync-component" className="text-zinc-100 space-y-5 pb-12 text-left">
      {/* Subtle Non-Blocking Toast Notice */}
      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className={`fixed top-5 left-1/2 -translate-x-1/2 z-[120] px-4 py-2.5 rounded-xl border text-xs font-semibold shadow-2xl ${isTvMode ? "" : "backdrop-blur-xl"} ${
              notice.tone === "error"
                ? "bg-red-950/95 border-red-500/40 text-red-200"
                : notice.tone === "success"
                  ? "bg-emerald-950/95 border-emerald-500/40 text-emerald-200"
                  : "bg-[#121622]/95 border-white/15 text-zinc-100"
            }`}
          >
            {notice.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================================
          HUB VIEW: Clean 2-Tab Lounge (Watch Party | Smart TV Remote)
      ================================================================ */}
      {mode === "hub" && (
        <div className="space-y-5">
          {/* Top Lounge Bar */}
          <div className="bg-[#0d1018] border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
                <Users className="w-4 h-4 shrink-0" />
                <span>Social Watching Lounge</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
                Watch Movies Together in Sync
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400">
                Pick a title to start a private screening room, share your 6-digit code, and chat live.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {/* Nickname Inline Editor */}
              {isEditingName ? (
                <div className="flex items-center gap-1.5 bg-[#151925] border border-white/15 rounded-xl px-2.5 py-1.5">
                  <input
                    type="text"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSaveNickname()}
                    className="bg-transparent text-xs text-white focus:outline-none w-28"
                    maxLength={28}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleSaveNickname}
                    className="px-2.5 py-1 rounded-lg bg-sky-500 text-black text-xs font-bold cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setNameDraft(hostName);
                    setIsEditingName(true);
                  }}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#151925] hover:bg-[#1c2132] border border-white/10 text-xs text-zinc-300 flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span className="text-zinc-500">Your Name:</span>
                  <span className="font-semibold text-white">{hostName}</span>
                </button>
              )}

              {/* Clean Segmented Mode Switcher */}
              <div className="flex bg-[#07090e] p-1 rounded-xl border border-white/10">
                <button
                  type="button"
                  onClick={() => setHubTab("party")}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                    hubTab === "party" ? "bg-sky-500 text-black font-bold" : "text-zinc-400 hover:text-black"
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Watch Party</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHubTab("cast")}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                    hubTab === "cast" ? "bg-sky-500 text-black font-bold" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Tv className="w-3.5 h-3.5" />
                  <span>TV Remote</span>
                </button>
              </div>
            </div>
          </div>

          {hubTab === "party" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left: Start a Watch Party */}
              <div className="lg:col-span-7 bg-[#0d1018] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-white">1. Host a Screening Room</h3>
                    <p className="text-xs text-zinc-400">Select any movie or series below to launch instantly.</p>
                  </div>
                  {selectedMovie && (
                    <button
                      type="button"
                      disabled={isCreatingRoom}
                      onClick={() => handleCreateRoom(selectedMovie)}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-60 text-black font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg shrink-0"
                    >
                      {isCreatingRoom ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
                      <span>Start Watch Party</span>
                    </button>
                  )}
                </div>

                {/* Search Input */}
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search any movie or TV series..."
                    className="w-full min-h-[44px] bg-[#07090e] border border-white/10 focus:border-sky-500/60 rounded-xl pl-10 pr-9 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Selected Preview Card */}
                {selectedMovie && (
                  <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#131826] border border-sky-500/35">
                    <img
                      src={
                        resolvePosterUrl(selectedMovie.poster_path || null, "w185") ||
                        "/movie_arena_icon.webp"
                      }
                      alt={selectedMovie.title || selectedMovie.name || "Selected"}
                      onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/movie_arena_icon.webp"; }}
                      className="w-12 h-16 rounded-lg object-cover shrink-0 bg-zinc-900"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-[11px] font-semibold text-sky-400 block">Selected Title</span>
                      <p className="text-sm font-bold text-white truncate">
                        {selectedMovie.title || selectedMovie.name}
                      </p>
                      <p className="text-xs text-zinc-400">
                        {selectedMovie.first_air_date ? "TV Series" : "Feature Film"}
                        {(selectedMovie.release_date || selectedMovie.first_air_date)
                          ? ` • ${(selectedMovie.release_date || selectedMovie.first_air_date || "").slice(0, 4)}`
                          : ""}
                      </p>
                    </div>
                  </div>
                )}

                {/* Content Category Switcher (Movies, Series, Cartoons, Live TV, Football, Wildlife) */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {([
                    { id: "movies", label: "Movies & Series" },
                    { id: "cartoons", label: "Cartoons & Anime" },
                    { id: "live", label: "Live TV" },
                    { id: "football", label: "Football" },
                    { id: "wildlife", label: "Wildlife" }
                  ] as const).map((tab) => (
                    <button
                      key={`wp-cat-${tab.id}`}
                      type="button"
                      onClick={() => {
                        setPickerTab(tab.id);
                        setSearchQuery("");
                      }}
                      className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        pickerTab === tab.id
                          ? "bg-sky-500 text-slate-950 border-sky-400"
                          : "bg-[#131a28] hover:bg-[#1a2438] text-zinc-300 border-white/10"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Quick-Pick Grid (Immediate posters, smooth page scrolling) */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-semibold text-zinc-400">
                      {searchQuery.trim()
                        ? isSearching
                          ? "Searching catalog..."
                          : `Results for "${searchQuery.trim()}"`
                        : pickerTab === "movies"
                          ? "Quick-Pick Trending Movies & Series"
                          : pickerTab === "cartoons"
                            ? "Cartoons & Animation"
                            : pickerTab === "live"
                              ? "Live TV Channels (Kenya & World)"
                              : pickerTab === "football"
                                ? "Football Channels & Live Matches"
                                : "4K Wildlife Live Feeds"}
                    </span>
                    {isExtraLoading && <Loader2 className="w-3.5 h-3.5 text-sky-400 animate-spin" />}
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                    {(() => {
                      const qLower = searchQuery.trim().toLowerCase();
                      const sourceItems =
                        pickerTab === "movies"
                          ? (qLower ? searchResults : displayPool)
                          : extraPool[pickerTab].filter((it: any) => !qLower || String(it.title || it.name || "").toLowerCase().includes(qLower));
                      if (sourceItems.length === 0) {
                        return (
                          <div className="col-span-full py-8 text-center text-xs text-zinc-500">
                            {isExtraLoading ? "Loading streams..." : "No items found in this category yet."}
                          </div>
                        );
                      }
                      return sourceItems.slice(0, 24).map((m: any, idx: number) => {
                        const isSel = selectedMovie?.id === m.id;
                        const poster = resolvePosterUrl(m.poster_path || null, "w185") || m.logo || "";
                        const mType = m.streamKind || m.media_type || (m.first_air_date || (m.name && !m.title) ? "tv" : "movie");
                        return (
                          <button
                            key={`hub_${mType}_${m.id}_${idx}`}
                            type="button"
                            onClick={() => setSelectedMovie(m)}
                            className={`group text-left rounded-xl overflow-hidden border transition-colors cursor-pointer bg-[#080a10] ${
                              isSel
                                ? "border-sky-400 ring-2 ring-sky-400/30"
                                : "border-white/10 hover:border-white/30"
                            }`}
                          >
                            <div className={`${pickerTab === "movies" || pickerTab === "cartoons" ? "aspect-[2/3]" : "aspect-[16/10]"} bg-zinc-900 relative overflow-hidden flex items-center justify-center`}>
                              {poster ? (
                                <img
                                  src={poster}
                                  alt={m.title || m.name || "Poster"}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center p-2 text-center text-[11px] text-zinc-400">
                                  {m.title || m.name}
                                </div>
                              )}
                              {isSel && (
                                <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-sky-500 text-black flex items-center justify-center shadow">
                                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                                </div>
                              )}
                            </div>
                            <p className="text-[11px] font-medium text-zinc-200 truncate p-1.5">
                              {m.title || m.name}
                            </p>
                          </button>
                        );
                      });
                    })()}
                  </div>
                </div>
              </div>

              {/* Right: Join a Friend's Room */}
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-[#0d1018] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-white">2. Join a Friend&rsquo;s Room</h3>
                    <p className="text-xs text-zinc-400">
                      Paste the 6-digit room code shared by your friend to sync your player and chat.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={joinCodeInput}
                      onChange={(e) => setJoinCodeInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleJoinRoomWithCode(joinCodeInput)}
                      placeholder="Enter 6-digit code"
                      maxLength={12}
                      className="flex-1 min-h-[48px] bg-[#07090e] border border-white/15 focus:border-sky-500 rounded-xl px-4 text-center font-mono text-base font-bold tracking-[0.2em] text-white placeholder-zinc-600 focus:outline-none uppercase"
                    />
                    <button
                      type="button"
                      disabled={isJoiningRoom}
                      onClick={() => handleJoinRoomWithCode(joinCodeInput)}
                      className="min-h-[48px] px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-200 disabled:opacity-60 text-black font-bold text-sm cursor-pointer transition-colors shrink-0"
                    >
                      {isJoiningRoom ? "Joining..." : "Join Room"}
                    </button>
                  </div>
                </div>

                <div className="bg-[#0d1018] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">How It Works</h4>
                  <ol className="space-y-2.5 text-xs text-zinc-300">
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-white/10 text-sky-400 font-bold flex items-center justify-center shrink-0">1</span>
                      <span>Pick any movie or TV series on the left and tap <strong>Start Watch Party</strong>.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-white/10 text-sky-400 font-bold flex items-center justify-center shrink-0">2</span>
                      <span>Tap <strong>Copy Invite Link</strong> or share your 6-digit code with friends.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-white/10 text-sky-400 font-bold flex items-center justify-center shrink-0">3</span>
                      <span>Send text messages, quick reactions, and voice notes right beside playback.</span>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          ) : (
            /* Smart TV Cast & Remote Tab */
            <div className="space-y-4">
              {onOpenTvGuide && (
                <div className="bg-[#0d1018] border border-sky-500/30 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-white">Looking for Simple Smart TV Setup?</h4>
                    <p className="text-xs text-zinc-400">Open the step-by-step Watch on TV guide (works with or without a phone).</p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenTvGuide}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs cursor-pointer shrink-0"
                  >
                    Open Watch on TV Guide
                  </button>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-[#0d1018] border border-white/10 rounded-2xl p-5 space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400 flex items-center justify-center">
                    <Tv className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white">TV Screen Receiver</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Turn this screen into a TV Receiver and show a 6-digit pairing code for your phone.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleStartTvReceiver}
                    className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-bold text-xs cursor-pointer transition-colors"
                  >
                    Open TV Receiver Screen
                  </button>
                </div>

                <div className="bg-[#0d1018] border border-white/10 rounded-2xl p-5 space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400 flex items-center justify-center">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white">Phone Remote Controller</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Enter the 6-digit code shown on your TV Receiver screen to cast and control playback.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={remoteCodeInput}
                      onChange={(e) => setRemoteCodeInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleConnectRemote(remoteCodeInput)}
                      placeholder="Enter 6-digit TV code"
                      className="flex-1 min-h-[44px] bg-[#07090e] border border-white/15 rounded-xl px-3.5 text-sm font-mono font-bold text-white focus:outline-none uppercase"
                    />
                    <button
                      type="button"
                      onClick={() => handleConnectRemote(remoteCodeInput)}
                      className="min-h-[44px] px-4 rounded-xl bg-white hover:bg-zinc-200 text-black font-bold text-xs cursor-pointer"
                    >
                      Connect
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================================================================
          ACTIVE WATCH PARTY ROOM VIEW
      ================================================================ */}
      {mode === "room" && (
        <div className="space-y-4">
          {/* Compact Single-Bar Room Header */}
          <div className="bg-[#0d1018] border border-white/10 rounded-2xl p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={handleLeaveRoom}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-zinc-200 flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Leave</span>
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm sm:text-base font-bold text-white truncate">
                    {roomData?.title || "Watch Party Room"}
                  </h2>
                  {roomData?.mediaType === "tv" && (
                    <span className="text-[11px] font-mono text-sky-400 shrink-0">
                      S{roomData.season || 1} Ep{roomData.episode || 1}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-zinc-400 truncate">
                  Hosted by {roomData?.hostName || hostName} • {roomData?.playbackState === "paused" ? "Paused" : "Playing in Sync"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopyInvite("code")}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#141926] hover:bg-[#1a2030] border border-white/10 text-xs font-mono font-bold text-sky-400 flex items-center gap-1.5 cursor-pointer"
                title="Copy 6-digit room code"
              >
                <span>#{activeRoomId}</span>
                {copiedState === "code" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
              </button>

              <button
                type="button"
                onClick={() => handleCopyInvite("link")}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
              >
                {copiedState === "link" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedState === "link" ? "Link Copied" : "Copy Invite Link"}</span>
              </button>

              <button
                type="button"
                onClick={handleShareInvite}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-black text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Invite</span>
              </button>

              <button
                type="button"
                onClick={() => setShowParticipants((v) => !v)}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#141926] border border-white/10 text-xs font-semibold text-zinc-200 flex items-center gap-1.5 cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 text-sky-400" />
                <span>{Math.max(1, roomUsers.length)}</span>
              </button>
            </div>
          </div>

          {/* Expandable Participants Strip */}
          {showParticipants && (
            <div className="bg-[#0d1018] border border-white/10 rounded-xl px-4 py-2.5 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-zinc-400 font-semibold mr-1">Watching now:</span>
              {roomUsers.length > 0 ? (
                roomUsers.map((u) => (
                  <span key={u.id} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-zinc-200">
                    {u.name}
                  </span>
                ))
              ) : (
                <span className="px-2.5 py-1 rounded-lg bg-white/5 text-zinc-200">{hostName}</span>
              )}
            </div>
          )}

          {/* Main Room Theatre + Live Chat Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            {/* Video Stage + Inline Sync Controls (8 cols) */}
            <div className="lg:col-span-8 space-y-3">
              {/* Preview Sandbox Helper inside embedded iframes */}
              {insideIframe && (
                <div className="bg-[#121624] border border-sky-500/35 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                  <div className="min-w-0">
                    <p className="font-bold text-sky-300">Sandboxed Preview Detected</p>
                    <p className="text-zinc-300 text-[11px]">
                      Open this Watch Party in a full browser tab to unlock all {STREAMING_SERVERS.length} video servers, or use the sandbox-free mirror.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={inviteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-black font-bold text-xs inline-flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open Full Tab</span>
                    </a>
                    {!isMirrorMode ? (
                      <button
                        type="button"
                        onClick={handleActivateMirror}
                        className="min-h-[40px] px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs cursor-pointer"
                      >
                        Sandbox-Free Mirror
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsMirrorMode(false)}
                        className="min-h-[40px] px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-xs cursor-pointer"
                      >
                        Back to Server Embed
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* 16:9 Video Frame */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
                {isMirrorMode ? (
                  mirrorData.loading ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-zinc-300">
                      <Loader2 className="w-7 h-7 animate-spin text-sky-400" />
                      <span className="text-xs">Loading sandbox-free stream...</span>
                    </div>
                  ) : (mirrorData.useDailymotion && mirrorData.dailymotionId) || mirrorData.youtubeId ? (
                    <iframe
                      key={`sync-mirror-${mirrorData.useDailymotion ? mirrorData.dailymotionId : mirrorData.youtubeId}`}
                      src={
                        mirrorData.useDailymotion && mirrorData.dailymotionId
                          ? `https://www.dailymotion.com/embed/video/${encodeURIComponent(mirrorData.dailymotionId)}?autoplay=1`
                          : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(mirrorData.youtubeId || "")}?autoplay=1&rel=0`
                      }
                      className="w-full h-full border-0"
                      allowFullScreen
                      allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
                      title={mirrorData.title || roomData?.title || "Watch Party"}
                      referrerPolicy="origin"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3">
                      <p className="text-sm font-bold text-white">Mirror unavailable for this title.</p>
                      <button
                        type="button"
                        onClick={() => setIsMirrorMode(false)}
                        className="min-h-[40px] px-4 py-2 rounded-xl bg-sky-500 text-black font-bold text-xs cursor-pointer"
                      >
                        Return to Server Embed
                      </button>
                    </div>
                  )
                ) : roomData?.streamUrl && ["live", "football", "wildlife", "arena_tv", "arena_kids"].includes(String(roomData?.streamKind || "")) ? (
                  <WatchPartyLivePlayer
                    url={String(roomData.streamUrl)}
                    title={roomData?.title || "Live Watch Party"}
                    isTvMode={isTvMode}
                  />
                ) : activeEmbedUrl ? (
                  insideIframe && !sandboxEmbedOverride ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#090c14] text-center p-5 sm:p-8 gap-4">
                      <div className="max-w-md space-y-1.5">
                        <h4 className="text-sm sm:text-base font-bold text-white">
                          Full Servers Need a Regular Browser Tab
                        </h4>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          This preview pane runs inside a sandboxed frame, which causes external film servers to block playback. Open the room in a full tab to unlock all {STREAMING_SERVERS.length} servers, or watch the preview mirror here.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-2.5">
                        <a
                          href={inviteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-bold text-xs inline-flex items-center gap-1.5 transition-all"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Open Full Tab ({STREAMING_SERVERS.length} Servers)</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleActivateMirror}
                          className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs cursor-pointer transition-all"
                        >
                          Play Preview Mirror Here
                        </button>
                        <button
                          type="button"
                          onClick={() => setSandboxEmbedOverride(true)}
                          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-200 font-semibold text-xs cursor-pointer transition-all"
                        >
                          Try Server Embed Anyway
                        </button>
                      </div>
                    </div>
                  ) : (
                    <iframe
                      key={`sync-frame-${activeRoomId}-${roomData?.mediaId}-${roomData?.season || 1}-${roomData?.episode || 1}-${roomData?.videoServer || "autoembed"}-${isTvMode ? "safe" : "std"}`}
                      src={activeEmbedUrl}
                      className="w-full h-full border-0"
                      allowFullScreen
                      sandbox={isTvMode ? "allow-scripts allow-same-origin allow-forms allow-presentation" : undefined}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      title={roomData?.title || "Watch Party Player"}
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  )
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm text-zinc-400">
                    Pick a movie, series, cartoon, Live TV, or football match below.
                  </div>
                )}

                {/* Subtle Floating Reaction Bursts */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <AnimatePresence>
                    {floatingEmojis.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20, scale: 0.7 }}
                        animate={{ opacity: 1, y: -120, scale: 1.3 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2.2, ease: "easeOut" }}
                        style={{ left: `${item.left}%`, bottom: "16px" }}
                        className="absolute text-3xl drop-shadow-lg"
                      >
                        {item.emoji}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Clean Single-Row Sync & Server Controls */}
              {(() => {
                const isRoomHost = Boolean(auth.currentUser && roomData?.hostUid === auth.currentUser.uid);
                return (
                  <div className="bg-[#0d1018] border border-white/10 rounded-2xl p-3 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {isRoomHost ? (
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateRoomField({
                                playbackState: roomData?.playbackState === "paused" ? "playing" : "paused"
                              })
                            }
                            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                          >
                            {roomData?.playbackState === "paused" ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
                            <span>{roomData?.playbackState === "paused" ? "Resume Sync" : "Pause Sync"}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setShowInRoomPicker((v) => !v)}
                            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
                          >
                            <Film className="w-4 h-4 text-sky-400" />
                            <span>{showInRoomPicker ? "Close Picker" : "Change Movie / Show"}</span>
                          </button>

                          {roomData?.mediaType === "tv" && (
                            <div className="flex items-center gap-1 bg-[#07090e] border border-white/10 rounded-xl p-1">
                              {tvSeasons.length > 0 && (
                                <select
                                  value={roomData.season || 1}
                                  onChange={(e) =>
                                    handleUpdateRoomField({
                                      season: Number(e.target.value),
                                      episode: 1
                                    })
                                  }
                                  className="bg-[#0d1018] text-xs font-semibold text-zinc-200 px-2 py-1.5 rounded-lg focus:outline-none cursor-pointer"
                                >
                                  {tvSeasons.map((s) => (
                                    <option key={s.season_number} value={s.season_number} className="bg-[#0d1018]">
                                      S{s.season_number}
                                    </option>
                                  ))}
                                </select>
                              )}
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateRoomField({
                                    episode: Math.max(1, (roomData.episode || 1) - 1)
                                  })
                                }
                                className="p-2 text-zinc-300 hover:text-white cursor-pointer"
                                aria-label="Previous episode"
                              >
                                <ChevronLeft className="w-4 h-4" />
                              </button>
                              <span className="text-xs font-mono font-bold text-sky-400 px-1.5">
                                Ep {roomData.episode || 1}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateRoomField({
                                    episode: (roomData.episode || 1) + 1
                                  })
                                }
                                className="p-2 text-zinc-300 hover:text-white cursor-pointer"
                                aria-label="Next episode"
                              >
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-xs text-zinc-300">
                          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold">
                            Synced to Host&apos;s Screen
                          </span>
                          <span className="text-[11px] text-zinc-400 hidden sm:inline">
                            Host controls movie, episode &amp; server
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        {isRoomHost && (
                          <select
                            value={normalizeServerId(roomData?.videoServer || "autoembed")}
                            onChange={(e) => {
                              setIsMirrorMode(false);
                              setSandboxEmbedOverride(true);
                              handleUpdateRoomField({ videoServer: e.target.value });
                            }}
                            className="min-h-[42px] bg-[#07090e] border border-white/15 rounded-xl px-3 py-1.5 text-xs font-semibold text-zinc-200 focus:outline-none cursor-pointer"
                          >
                            {STREAMING_SERVERS.map((srv) => (
                              <option key={srv.id} value={srv.id} className="bg-[#0d1018]">
                                {srv.label} — {srv.name}
                              </option>
                            ))}
                          </select>
                        )}

                        {sanitizeExternalUrl(activeEmbedUrl) && (
                          <a
                            href={sanitizeExternalUrl(activeEmbedUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[42px] px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-200 text-xs font-semibold inline-flex items-center gap-1.5"
                            title="Open video server directly in a new tab"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Direct</span>
                          </a>
                        )}
                      </div>
                    </div>

                {/* Inline Switcher Drawer inside the Room (All Content Types) */}
                {showInRoomPicker && (
                  <div className="pt-2 border-t border-white/10 space-y-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {([
                        { id: "movies", label: "Movies/Series" },
                        { id: "cartoons", label: "Cartoons" },
                        { id: "live", label: "Live TV" },
                        { id: "football", label: "Football" },
                        { id: "wildlife", label: "Wildlife" }
                      ] as const).map((tab) => (
                        <button
                          key={`inroom-cat-${tab.id}`}
                          type="button"
                          onClick={() => {
                            setPickerTab(tab.id);
                            setInRoomSearchQuery("");
                          }}
                          className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                            pickerTab === tab.id
                              ? "bg-sky-500 text-slate-950 border-sky-400"
                              : "bg-[#111827] text-zinc-300 border-white/10 hover:text-white"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                    <div className="relative">
                      <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={inRoomSearchQuery}
                        onChange={(e) => setInRoomSearchQuery(e.target.value)}
                        placeholder={`Search ${pickerTab === "movies" ? "movies or shows" : pickerTab} to switch for everyone...`}
                        className="w-full min-h-[42px] bg-[#07090e] border border-white/15 rounded-xl pl-9 pr-4 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {(() => {
                        const qLower = inRoomSearchQuery.trim().toLowerCase();
                        const list =
                          pickerTab === "movies"
                            ? (qLower ? inRoomSearchResults : displayPool.slice(0, 12))
                            : extraPool[pickerTab].filter((it: any) => !qLower || String(it.title || it.name || "").toLowerCase().includes(qLower)).slice(0, 18);
                        return list.map((m: any, idx: number) => {
                          const poster = resolvePosterUrl(m.poster_path || null, "w185") || m.logo || "";
                          const mType = m.streamKind || m.media_type || (m.first_air_date || (m.name && !m.title) ? "tv" : "movie");
                          return (
                            <button
                              key={`switch_${mType}_${m.id}_${idx}`}
                              type="button"
                              onClick={() => handleSwitchRoomMedia(m)}
                              className="text-left rounded-lg overflow-hidden border border-white/10 hover:border-sky-400 bg-[#080a10] cursor-pointer transition-colors"
                            >
                              <div className={`${pickerTab === "movies" || pickerTab === "cartoons" ? "aspect-[2/3]" : "aspect-[16/10]"} bg-zinc-900`}>
                                {poster ? (
                                  <img src={poster} alt={m.title || m.name || ""} className="w-full h-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center p-1.5 text-[10px] text-center text-zinc-400">
                                    {m.title || m.name}
                                  </div>
                                )}
                              </div>
                              <p className="text-[10px] text-zinc-200 truncate p-1.5">{m.title || m.name}</p>
                            </button>
                          );
                        });
                      })()}
                      {(isInRoomSearching || isExtraLoading) && (
                        <div className="col-span-full py-4 text-center text-xs text-zinc-400">Loading...</div>
                      )}
                    </div>
                  </div>
                )}
                  </div>
                );
              })()}
            </div>

            {/* Right: Streamlined Live Party Chat (4 cols, never locks outer page scroll) */}
            <div className="lg:col-span-4 bg-[#0d1018] border border-white/10 rounded-2xl flex flex-col min-h-[300px] max-h-[440px] lg:max-h-[600px] lg:h-[560px]">
              <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
                <div className="min-w-0">
                  <span className="text-sm font-bold text-white block">Party Chat</span>
                  {isTvRemoteActive && tvPairCode && (
                    <span className="text-[10px] text-emerald-400 font-semibold block">Synced to TV #{tvPairCode}</span>
                  )}
                  {isTvMode && (
                    <span className="text-[10px] text-sky-400 font-semibold block">Pair phone to type faster &amp; send VNs</span>
                  )}
                </div>
                <span className="text-xs text-zinc-400 shrink-0">{Math.max(1, roomUsers.length)} online</span>
              </div>

              {/* Scrollable Messages (chains scroll cleanly to the page on mobile/TV) */}
              <div ref={chatScrollRef} className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
                {chatMessages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-xs text-zinc-500 px-4">
                    <p>No messages yet. Say hi or drop a reaction below.</p>
                  </div>
                ) : (
                  chatMessages.map((msg) => {
                    if (msg.deleted) return null;
                    if (msg.sender === "System") {
                      return (
                        <div key={msg.id} className="text-center">
                          <span className="inline-block px-2.5 py-1 rounded-full bg-white/5 text-[11px] text-zinc-400">
                            {msg.message}
                          </span>
                        </div>
                      );
                    }
                    const isSelf = msg.sender === hostName || (msg.senderUid && msg.senderUid === auth.currentUser?.uid);
                    const canDelete = Boolean(auth.currentUser?.uid && msg.senderUid === auth.currentUser.uid);
                    return (
                      <div key={msg.id} className={`flex flex-col ${isSelf ? "items-end" : "items-start"}`}>
                        <span className="text-[10px] text-zinc-500 mb-0.5 px-1">{msg.sender}</span>
                        <div
                          className={`group relative max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                            isSelf
                              ? "bg-sky-500 text-black font-medium rounded-br-sm"
                              : "bg-[#161b29] border border-white/10 text-zinc-100 rounded-bl-sm"
                          }`}
                        >
                          {msg.type === "audio" && msg.audioUrl ? (
                            <AudioBubblePlayer src={msg.audioUrl} duration={msg.duration} />
                          ) : (
                            <p className="break-words">{msg.message}</p>
                          )}
                          {canDelete && (
                            <button
                              type="button"
                              onClick={() => handleDeleteChat(msg.id)}
                              className="opacity-0 group-hover:opacity-100 absolute -left-6 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-red-400 p-1 cursor-pointer transition-opacity"
                              aria-label="Delete message"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Typing Status + Quick Reactions + Composer */}
              <div className="border-t border-white/10 p-3 space-y-2.5 shrink-0 bg-[#0a0d14]">
                {typingUsers.length > 0 && (
                  <p className="text-[11px] text-zinc-400 px-1 truncate">
                    {typingUsers[0]} is typing...
                  </p>
                )}

                <div className="flex items-center justify-between gap-1">
                  {QUICK_REACTIONS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => handleSendReaction(emoji)}
                      className="flex-1 min-h-[38px] rounded-lg bg-white/5 hover:bg-white/10 text-base cursor-pointer transition-transform active:scale-90"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>

                {showChatEmojiPicker && (
                  <div className="p-2.5 rounded-xl bg-[#131724] border border-sky-500/30 grid grid-cols-8 gap-1.5 shadow-xl">
                    {CHAT_EMOJIS.map((emoji) => (
                      <button
                        key={`chat-em-${emoji}`}
                        type="button"
                        onClick={() => {
                          setNewMessage((prev) => `${prev}${emoji}`);
                          chatInputRef.current?.focus();
                        }}
                        className="min-h-[34px] rounded-lg hover:bg-white/10 text-base flex items-center justify-center cursor-pointer transition-transform active:scale-90"
                        aria-label={`Insert ${emoji}`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}

                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowChatEmojiPicker((prev) => !prev)}
                    className={`min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center cursor-pointer transition-colors shrink-0 ${
                      showChatEmojiPicker
                        ? "bg-sky-500 text-black"
                        : "bg-white/5 hover:bg-white/10 text-zinc-300"
                    }`}
                    title="Toggle emojis"
                    aria-label="Toggle emoji picker"
                    aria-expanded={showChatEmojiPicker}
                  >
                    <Smile className="w-4 h-4" />
                  </button>

                  {supportsVoiceNotes ? (
                    <button
                      type="button"
                      onClick={handleToggleVoiceRecord}
                      className={`min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center cursor-pointer transition-colors shrink-0 ${
                        isRecordingAudio
                          ? "bg-red-600 text-white"
                          : "bg-white/5 hover:bg-white/10 text-zinc-300"
                      }`}
                      title={isRecordingAudio ? `Stop (${recordingSeconds}s)` : "Record voice note"}
                      aria-label={isRecordingAudio ? "Stop recording" : "Record voice note"}
                    >
                      {isRecordingAudio ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    </button>
                  ) : null}

                  <input
                    ref={chatInputRef}
                    type="text"
                    value={newMessage}
                    onChange={(e) => handleTypingChange(e.target.value)}
                    placeholder={
                      isRecordingAudio
                        ? `Recording ${recordingSeconds}s...`
                        : isTvRemoteActive
                          ? "Type here to send live to TV..."
                          : isTvMode
                            ? "Type or use paired phone..."
                            : "Write a message..."
                    }
                    className="flex-1 min-h-[44px] bg-[#131724] border border-white/10 focus:border-sky-500/60 rounded-xl px-3.5 text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="min-w-[44px] min-h-[44px] rounded-xl bg-sky-500 hover:bg-sky-400 text-black flex items-center justify-center cursor-pointer shrink-0"
                    aria-label="Send message"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================
          TV RECEIVER MODE
      ================================================================ */}
      {mode === "tv-receiver" && (
        <div className="space-y-4">
          <div className="bg-[#0d1018] border border-white/10 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMode("hub")}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-zinc-200 flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Exit TV Mode</span>
              </button>
              <div>
                <h2 className="text-base font-bold text-white">{roomData?.title || "TV Receiver Ready"}</h2>
                <p className="text-xs text-zinc-400">Pair from Phone Remote using the code on the right.</p>
              </div>
            </div>
            <div className="px-4 py-2 rounded-xl bg-[#141926] border border-sky-500/40 font-mono text-lg font-bold tracking-[0.25em] text-sky-400">
              {tvPairingCode}
            </div>
          </div>

          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
            {isMirrorMode && (mirrorData.youtubeId || mirrorData.dailymotionId) ? (
              <iframe
                key={`tv-mirror-${mirrorData.useDailymotion ? mirrorData.dailymotionId : mirrorData.youtubeId}`}
                src={
                  mirrorData.useDailymotion && mirrorData.dailymotionId
                    ? `https://www.dailymotion.com/embed/video/${encodeURIComponent(mirrorData.dailymotionId)}?autoplay=1`
                    : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(mirrorData.youtubeId || "")}?autoplay=1&rel=0`
                }
                className="w-full h-full border-0"
                allowFullScreen
                allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
                title={mirrorData.title || roomData?.title || "TV Screen"}
                referrerPolicy="origin"
              />
            ) : activeEmbedUrl ? (
              insideIframe && !sandboxEmbedOverride ? (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#090c14] text-center p-6 gap-4">
                  <div className="max-w-md space-y-1.5">
                    <h4 className="text-base font-bold text-white">TV Receiver Requires a Full Browser Tab</h4>
                    <p className="text-xs text-zinc-400">
                      Open TV Receiver in a normal browser tab to stream all {STREAMING_SERVERS.length} servers without sandbox restrictions, or play the preview mirror here.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href={typeof window !== "undefined" ? `${window.location.origin}${window.location.pathname}?tab=sync` : "/?tab=sync"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-bold text-xs inline-flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open TV in Full Tab</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleActivateMirror}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs cursor-pointer"
                    >
                      Play Preview Mirror
                    </button>
                    <button
                      type="button"
                      onClick={() => setSandboxEmbedOverride(true)}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-200 font-semibold text-xs cursor-pointer"
                    >
                      Try Server Embed Anyway
                    </button>
                  </div>
                </div>
              ) : (
                <iframe
                  key={`tv-rec-${roomData?.mediaId}-${roomData?.videoServer || "autoembed"}`}
                  src={activeEmbedUrl}
                  className="w-full h-full border-0"
                  allowFullScreen
                  allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
                  title={roomData?.title || "TV Screen"}
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-zinc-400 gap-2 p-6">
                <Tv className="w-10 h-10 text-sky-400" />
                <p className="text-sm font-semibold text-white">Waiting for Phone Remote to cast a movie...</p>
                <p className="text-xs font-mono text-sky-400">Code: {tvPairingCode}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================
          PHONE REMOTE CONTROLLER MODE
      ================================================================ */}
      {mode === "remote-controller" && (
        <div className="max-w-xl mx-auto bg-[#0d1018] border border-white/10 rounded-2xl p-5 space-y-5">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setMode("hub")}
              className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-zinc-200 flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Disconnect</span>
            </button>
            <span className="text-xs font-mono font-bold text-sky-400">TV #{activeRoomId}</span>
          </div>

          <div className="bg-[#131826] border border-white/10 rounded-xl p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-[11px] text-zinc-400 block">Now Casting</span>
              <p className="text-sm font-bold text-white truncate">{roomData?.title || "Standby"}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                handleUpdateRoomField({
                  playbackState: roomData?.playbackState === "paused" ? "playing" : "paused"
                })
              }
              className="min-h-[44px] px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-bold text-xs flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              {roomData?.playbackState === "paused" ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4 fill-current" />}
              <span>{roomData?.playbackState === "paused" ? "Play" : "Pause"}</span>
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300 block">Switch Server on TV</label>
            <select
              value={normalizeServerId(roomData?.videoServer || "autoembed")}
              onChange={(e) => handleUpdateRoomField({ videoServer: e.target.value })}
              className="w-full min-h-[44px] bg-[#07090e] border border-white/15 rounded-xl px-3.5 text-xs font-semibold text-white focus:outline-none"
            >
              {STREAMING_SERVERS.map((srv) => (
                <option key={srv.id} value={srv.id} className="bg-[#0d1018]">
                  {srv.label} — {srv.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-semibold text-zinc-300 block">Cast Another Movie or Series</label>
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={remoteSearchQuery}
                onChange={(e) => setRemoteSearchQuery(e.target.value)}
                placeholder="Search title to cast to TV..."
                className="w-full min-h-[44px] bg-[#07090e] border border-white/15 rounded-xl pl-10 pr-4 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5 max-h-64 overflow-y-auto">
              {(remoteSearchQuery.trim() ? remoteSearchResults : displayPool.slice(0, 9)).map((m, idx) => {
                const poster = resolvePosterUrl(m.poster_path || null, "w185");
                const mType = (m as any).media_type || (m.first_air_date || (m.name && !m.title) ? "tv" : "movie");
                return (
                  <button
                    key={`rem_${mType}_${m.id}_${idx}`}
                    type="button"
                    onClick={() => handleSwitchRoomMedia(m)}
                    className="text-left rounded-xl overflow-hidden border border-white/10 hover:border-sky-400 bg-[#080a10] cursor-pointer"
                  >
                    <div className="aspect-[2/3] bg-zinc-900">
                      {poster ? (
                        <img src={poster} alt={m.title || m.name || ""} className="w-full h-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }} />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-2 text-[10px] text-center text-zinc-400">
                          {m.title || m.name}
                        </div>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-200 truncate p-1.5">{m.title || m.name}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
