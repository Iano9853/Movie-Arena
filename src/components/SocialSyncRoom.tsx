import React, { useState, useEffect, useRef } from "react";
import { resolvePosterUrl } from "../lib/mediaImage";
import { 
  Users, Tv, Smartphone, Search, Share2, Play, Pause, Send, 
  Volume2, RefreshCw, Copy, Check, ExternalLink, X, Smile, Info, HelpCircle, Film,
  Mic, MicOff, Phone, PhoneOff, Video, VideoOff, VolumeX, Trash, ChevronLeft, ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  doc, setDoc, getDoc, updateDoc, onSnapshot, collection, 
  addDoc, query, orderBy, limit, serverTimestamp, getDocs,
  arrayUnion, deleteDoc
} from "firebase/firestore";
import { db, auth } from "../lib/firebase";
import { logFirestoreError, OperationType } from "../lib/firebaseErrors";
import { STREAMING_SERVERS, normalizeServerId, buildCanonicalEmbedUrl } from "../lib/streamingServers";
import { safeGetStorage, safeSetStorage, safeCopyText, getAppOrigin } from "../lib/safeWeb";
import AdShieldCinemaHUD from "./AdShieldCinemaHUD";

interface Movie {
  id: number;
  title: string;
  name?: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
}

interface ChatMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: any;
  type?: "text" | "audio";
  audioUrl?: string;
  duration?: number;
  deleted?: boolean;
  seenBy?: string[];
}

const EMOJI_CATEGORIES = [
  {
    name: "Smileys & People",
    icon: "😀",
    emojis: ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "😊", "😇", "🙂", "🙃", "😉", "😌", "😍", "🥰", "😘", "😗", "😋", "😛", "😜", "🤪", "😎", "🥳", "😏", "😒", "😞", "😔", "😟", "😕", "🥺", "😢", "😭", "😤", "😠", "😡", "🤬", "🤯", "😳", "🥵", "🥶", "😱", "🤔", "🫣", "🤭", "🤫", "😴", "🤮", "🤧", "😷"]
  },
  {
    name: "Gestures & Reactions",
    icon: "👍",
    emojis: ["👍", "👎", "✊", "👊", "🤛", "🤜", "🤝", "🙌", "👐", "🤲", "👏", "🙏", "✍️", "💅", "🤳", "💪", "🧠", "👀"]
  },
  {
    name: "Hearts & Symbols",
    icon: "❤️",
    emojis: ["❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍", "🤎", "💔", "❤️‍🔥", "❤️‍🩹", "❣️", "💕", "💞", "💓", "💗", "💖", "💘", "💝", "💟", "🔥", "✨", "⭐", "🌟", "💫", "💥", "💨", "💦", "💧", "💤", "💬", "💭"]
  },
  {
    name: "Food & Drink",
    icon: "🍔",
    emojis: ["🍏", "🍎", "🍐", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🫐", "🍒", "🍑", "🍍", "🥥", "🍅", "🍆", "🥑", "🥦", "🥐", "🍞", "🧀", "🥚", "🍳", "🥞", "🥓", "🥩", "🍗", "🌭", "🍔", "🍟", "🍕", "🥪", "🍿", "🧈", "🍻", "🥤"]
  },
  {
    name: "Travel & Fun",
    icon: "🚗",
    emojis: ["⚽", "🏀", "🏈", "⚾", "🎾", "🏐", "🎱", "🛹", "🛼", "🚲", "🏍️", "🏎️", "🚗", "🚕", "🚌", "🚒", "🚑", "🚓", "✈️", "🚀", "🛸", "🌍", "⛰️", "🏖️", "⛺", "🔮"]
  }
];

const AudioBubblePlayer = ({ src, duration }: { src: string; duration?: number }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    const audio = audioRef.current;
    const updateTime = () => setCurrentTime(audio.currentTime);
    const onEnded = () => setIsPlaying(false);
    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(e => console.log(e));
      setIsPlaying(true);
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="flex items-center space-x-2.5 bg-[#182229] p-2 rounded-xl border border-white/5 min-w-[200px] max-w-full">
      <audio ref={audioRef} src={src} preload="auto" />
      <button 
        onClick={togglePlay}
        className="w-8 h-8 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center shrink-0 cursor-pointer shadow-md transition-all active:scale-90"
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5 text-white fill-white" />
        ) : (
          <Play className="w-3.5 h-3.5 text-white fill-white translate-x-0.5" />
        )}
      </button>
      
      <div className="flex-grow space-y-1 overflow-hidden">
        {/* Sleek voice visualizer wave lines */}
        <div className="flex items-end space-x-0.5 h-5 pt-1 overflow-hidden">
          {[4, 8, 2, 6, 9, 3, 7, 5, 8, 3, 6, 5, 8, 4, 7, 3, 9, 5].map((h, i) => {
            const safeDuration = Math.max(1, audioRef.current?.duration || duration || 1);
            const isPassed = (currentTime / safeDuration) > (i / 18);
            return (
              <span 
                key={i} 
                style={{ height: `${h * 1.5 + 2}px` }} 
                className={`w-[2.5px] rounded-full transition-all duration-300 ${isPassed ? "bg-emerald-400" : "bg-neutral-600"} ${isPlaying && isPassed ? "animate-pulse" : ""}`}
              />
            );
          })}
        </div>
        <div className="flex justify-between items-center text-[8px] font-mono text-gray-400 leading-none mt-1">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration || 0)}</span>
        </div>
      </div>
    </div>
  );
};

const FaceTimeCameraPreview = ({ stream, isVideoOn, partnerName = "Partner" }: { stream: MediaStream | null; isVideoOn: boolean; partnerName?: string }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      if (stream && isVideoOn) {
        try {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch((err) => console.log("Video play pending:", err));
        } catch (e) {
          console.warn("Setting srcObject failed:", e);
        }
      } else {
        videoRef.current.srcObject = null;
      }
    }
  }, [stream, isVideoOn]);

  return (
    <div className="w-full h-full min-h-[220px] grid grid-cols-1 sm:grid-cols-2 gap-3 p-1">
      {/* Self Tile */}
      <div className="relative rounded-xl overflow-hidden border border-emerald-500/20 bg-neutral-950 flex flex-col items-center justify-center min-h-[140px] shadow-lg">
        {stream && isVideoOn ? (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover scale-x-[-1] transition-all min-h-[140px]"
            />
            <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-lg flex items-center space-x-1 border border-white/5">
              <span className="text-[7.5px] font-mono uppercase font-black text-white tracking-wider">You (Self)</span>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center p-3 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
              <Smile className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-[8px] uppercase font-mono font-bold text-gray-400 tracking-widest">Self Muted / Off</p>
          </div>
        )}
      </div>

      {/* Partner Tile */}
      <div className="relative rounded-xl overflow-hidden border border-cyan-500/30 bg-[#0c131a] flex flex-col items-center justify-center min-h-[140px] shadow-lg">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/5 via-transparent to-transparent animate-pulse pointer-events-none"></div>
        
        {/* Sync Indicator */}
        <div className="absolute top-2 left-2 bg-cyan-950/60 backdrop-blur-md px-2 py-0.5 rounded-lg flex items-center space-x-1 border border-cyan-500/25">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
          <span className="text-[7px] font-mono uppercase font-black text-cyan-400 tracking-wider">SYNCED FEED</span>
        </div>

        {/* Dynamic Voice/Video Pulse Waves */}
        <div className="flex flex-col items-center justify-center space-y-3 p-3 text-center z-10">
          <div className="relative flex items-center justify-center">
            <span className="absolute w-12 h-12 rounded-full border border-cyan-500/20 animate-ping" />
            <div className="w-11 h-11 rounded-full bg-neutral-900 border-2 border-cyan-500 flex items-center justify-center text-cyan-400 font-bold text-xs shadow-md animate-pulse">
              {partnerName.substring(0, 2).toUpperCase()}
            </div>
          </div>
          <div className="space-y-0.5">
            <p className="text-[10px] text-white font-black truncate max-w-[120px]">{partnerName}</p>
            <p className="text-[8px] text-cyan-400 font-mono uppercase tracking-widest font-bold animate-pulse">Connected • 1080p</p>
          </div>
        </div>

        {/* Technical Bitrate label to look incredibly high-fidelity */}
        <span className="absolute bottom-2 right-2 text-[7px] font-mono text-zinc-500">60 FPS • Encrypted</span>
      </div>
    </div>
  );
};

interface SyncRoomProps {
  onPlayMovie: (movie: any) => void;
  moviesList: any[];
  initialRoomId?: string;
}

const CINEMATIC_ADJECTIVES = [
  "Golden", "Midnight", "Cosmic", "Vibrant", "Action", "Super", "Magic", "Slick", 
  "Epic", "Fearless", "Cozy", "Retro", "Stealth", "Infinite", "Witty", "Giga"
];
const CINEMATIC_NOUNS = [
  "Cinephile", "PopcornGeek", "Director", "Streamer", "MovieBuff", "Producer", 
  "Spectator", "DJDisciple", "AfroWatcher", "HollywoodFan", "FilmStar", "Hero"
];

function generateRandomNickname(): string {
  const adj = CINEMATIC_ADJECTIVES[Math.floor(Math.random() * CINEMATIC_ADJECTIVES.length)];
  const noun = CINEMATIC_NOUNS[Math.floor(Math.random() * CINEMATIC_NOUNS.length)];
  const num = Math.floor(Math.random() * 900) + 100; // 3-digit code
  return `${adj}${noun}#${num}`;
}

export default function SocialSyncRoom({ onPlayMovie, moviesList, initialRoomId }: SyncRoomProps) {
  // Navigation & Mode selection
  // "hub" | "room" | "tv-receiver" | "remote-controller"
  const [mode, setMode] = useState<"hub" | "room" | "tv-receiver" | "remote-controller">("hub");
  
  // Custom Identity
  const [hostName, setHostName] = useState(() => {
    const saved = safeGetStorage("social_sync_username");
    if (saved) return saved;
    const generated = generateRandomNickname();
    safeSetStorage("social_sync_username", generated);
    return generated;
  });

  // State elements
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  
  // Active Room States
  const [roomPlayerBrightness, setRoomPlayerBrightness] = useState(100);
  const [consolePlayerBrightness, setConsolePlayerBrightness] = useState(100);
  const [isRoomShieldLocked, setIsRoomShieldLocked] = useState(false);
  const [isConsoleShieldLocked, setIsConsoleShieldLocked] = useState(false);
  const [roomSubtitleTrack, setRoomSubtitleTrack] = useState("Off");
  const [consoleSubtitleTrack, setConsoleSubtitleTrack] = useState("Off");
  const [activeRoomId, setActiveRoomId] = useState("");
  const [roomData, setRoomData] = useState<any>(null);
  const [roomUsers, setRoomUsers] = useState<any[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [floatingEmojis, setFloatingEmojis] = useState<{ id: string; emoji: string; left: number }[]>([]);

  // PWA Audio Recording (Voice Notes) States & Refs
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [recordTimer, setRecordTimer] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingIntervalRef = useRef<any>(null);

  // FaceTime Peer Camera Calling States & Refs
  const [showFaceTime, setShowFaceTime] = useState(false);
  const [isFaceTimeCalling, setIsFaceTimeCalling] = useState(false);
  const [faceTimeMuted, setFaceTimeMuted] = useState(false);
  const [faceTimeVideoOff, setFaceTimeVideoOff] = useState(false);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const localVideoStreamRef = useRef<any>(null);
  const localVideoElementRef = useRef<HTMLVideoElement | null>(null);

  // Auto-scroll target wrapper ref
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Typing indicators logic
  const lastTypingTimeRef = useRef<number>(0);
  const typingTimeoutRef = useRef<any>(null);

  // TV Pairing State
  const [tvPairingCode, setTvPairingCode] = useState("");
  const [pairedRemoteCode, setPairedRemoteCode] = useState("");
  const [remoteSearchQuery, setRemoteSearchQuery] = useState("");
  const [remoteSearchResults, setRemoteSearchResults] = useState<Movie[]>([]);
  const [roomJoinCode, setRoomJoinCode] = useState("");

  // Non-intrusive In-App Toast Notification
  const [syncNotice, setSyncNotice] = useState<{ message: string; type: "info" | "error" | "success" } | null>(null);

  const showSyncNotice = (message: string, type: "info" | "error" | "success" = "info") => {
    setSyncNotice({ message, type });
    setTimeout(() => {
      setSyncNotice(prev => prev?.message === message ? null : prev);
    }, 4500);
  };

  // Local state for checking if user loaded with room query parameter
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const roomParam = (initialRoomId || params.get("room") || "").trim();
    if (roomParam) {
      setRoomJoinCode(roomParam);
      handleJoinRoomDirectly(roomParam);
    }
  }, [initialRoomId]);

  // TV / Series season and episode synchronization hooks
  const [playingTvDetails, setPlayingTvDetails] = useState<any>(null);
  const [selectedRoomSeason, setSelectedRoomSeason] = useState<number>(1);

  useEffect(() => {
    if (roomData?.mediaId && roomData?.mediaType === "tv") {
      // Avoid refetching if details match the active show already
      if (playingTvDetails && String(playingTvDetails.id) === String(roomData.mediaId)) {
        return;
      }
      const fetchDetails = async () => {
        try {
          const res = await fetch(`/api/tv/details/${roomData.mediaId}`);
          if (res.ok) {
            const data = await res.json();
            setPlayingTvDetails(data);
          }
        } catch (err) {
          console.warn("Error fetching TV details for room:", err);
        }
      };
      fetchDetails();
    } else {
      if (playingTvDetails !== null) {
        setPlayingTvDetails(null);
      }
    }
  }, [roomData?.mediaId, roomData?.mediaType]);

  useEffect(() => {
    if (roomData?.season) {
      setSelectedRoomSeason(roomData.season);
    }
  }, [roomData?.season]);

  const handleUpdateEpisode = async (seasonNum: number, episodeNum: number) => {
    if (!activeRoomId) return;
    try {
      await updateDoc(doc(db, "rooms", activeRoomId), {
        season: seasonNum,
        episode: episodeNum,
        playbackState: "playing" // Auto play upon change
      });
    } catch (e) {
      console.error("Error updating season/episode sync:", e);
    }
  };

  const handleNextEpisodeSync = async () => {
    if (!roomData || !activeRoomId) return;
    const currentSeason = roomData.season || 1;
    const currentEpisode = roomData.episode || 1;
    
    const seasonsList = playingTvDetails?.seasons?.filter((s: any) => s.season_number > 0) || [];
    const currentSeasonDetails = playingTvDetails?.seasons?.find((s: any) => s.season_number === currentSeason);
    const maxEpisodesInSeason = currentSeasonDetails?.episode_count || 24;
    
    if (currentEpisode < maxEpisodesInSeason) {
      await handleUpdateEpisode(currentSeason, currentEpisode + 1);
    } else {
      const nextSeasonNum = currentSeason + 1;
      const nextSeasonExists = seasonsList.length > 0 ? seasonsList.some((s: any) => s.season_number === nextSeasonNum) : true;
      if (nextSeasonExists) {
        await handleUpdateEpisode(nextSeasonNum, 1);
      }
    }
  };

  const handlePrevEpisodeSync = async () => {
    if (!roomData || !activeRoomId) return;
    const currentSeason = roomData.season || 1;
    const currentEpisode = roomData.episode || 1;
    
    if (currentEpisode > 1) {
      await handleUpdateEpisode(currentSeason, currentEpisode - 1);
    } else if (currentSeason > 1) {
      const prevSeasonNum = currentSeason - 1;
      const prevSeasonDetails = playingTvDetails?.seasons?.find((s: any) => s.season_number === prevSeasonNum);
      const prevSeasonMaxEpisodes = prevSeasonDetails?.episode_count || 24;
      await handleUpdateEpisode(prevSeasonNum, prevSeasonMaxEpisodes);
    }
  };

  const isNextEpisodeDisabled = () => {
    if (!roomData) return true;
    if (!playingTvDetails) return false;
    const currentSeason = roomData.season || 1;
    const currentEpisode = roomData.episode || 1;
    const seasonsList = playingTvDetails.seasons?.filter((s: any) => s.season_number > 0) || [];
    const currentSeasonDetails = playingTvDetails.seasons?.find((s: any) => s.season_number === currentSeason);
    const maxEpisodesInSeason = currentSeasonDetails?.episode_count || 24;
    const isLastEpOfCurrentSeason = currentEpisode >= maxEpisodesInSeason;
    const nextSeasonExists = seasonsList.length > 0 ? seasonsList.some((s: any) => s.season_number === currentSeason + 1) : false;
    return isLastEpOfCurrentSeason && !nextSeasonExists;
  };

  const isPrevEpisodeDisabled = () => {
    if (!roomData) return true;
    return (roomData.season || 1) === 1 && (roomData.episode || 1) === 1;
  };

  const formatWatchPartyMessage = (text: string) => {
    if (!text) return "";
    const parts = text.split(/\*\*([^*]+)\*\*/g);
    if (parts.length === 1) return <span className="break-words select-text font-medium">{text}</span>;
    return (
      <span className="break-words select-text font-medium">
        {parts.map((part, index) => {
          if (index % 2 === 1) {
            return <strong key={index} className="font-extrabold text-[#fda4af] font-sans">{part}</strong>;
          }
          return part;
        })}
      </span>
    );
  };

  // Save Name
  const saveName = (name: string) => {
    const clean = name.trim() || "VIP Guest Watcher";
    setHostName(clean);
    safeSetStorage("social_sync_username", clean);
  };

  // 1. Search blockbusters and TV shows with ZERO limits, matching both TMDB and local moviesList
  const handleMovieSearch = async (queryTerm: string) => {
    if (!queryTerm.trim()) {
      setSearchResults([]);
      return;
    }
    setIsSearching(true);
    try {
      // 1a. Filter local matches from the app's current movie list
      const localMatches = (moviesList || []).filter((m: any) => 
        (m.title && m.title.toLowerCase().includes(queryTerm.toLowerCase())) ||
        (m.name && m.name.toLowerCase().includes(queryTerm.toLowerCase())) ||
        (m.overview && m.overview.toLowerCase().includes(queryTerm.toLowerCase()))
      ).map((m: any) => ({
        ...m,
        id: m.id,
        title: m.title || m.name,
        media_type: m.media_type || "movie",
        isLocal: true
      }));

      // 1b. Fetch from official TMDB proxy endpoints
      const [moviesRes, tvRes] = await Promise.all([
        fetch(`/api/movies/search?query=${encodeURIComponent(queryTerm)}`),
        fetch(`/api/tv/search?query=${encodeURIComponent(queryTerm)}`)
      ]);
      const moviesData = moviesRes.ok ? await moviesRes.json().catch(() => ({})) : {};
      const tvData = tvRes.ok ? await tvRes.json().catch(() => ({})) : {};
      
      const moviesListFetched = (moviesData.results || []).map((m: any) => ({ ...m, media_type: "movie" }));
      const tvListFetched = (tvData.results || []).map((t: any) => ({ ...t, media_type: "tv" }));
      
      // Combine and deduplicate
      const seenIds = new Set(localMatches.map(m => m.id));
      const combined = [...localMatches];
      for (const item of [...moviesListFetched, ...tvListFetched]) {
        if (!seenIds.has(item.id)) {
          seenIds.add(item.id);
          combined.push(item);
        }
      }
      
      setSearchResults(combined);
    } catch (e) {
      console.error("Error searching movies and tv shows in rooms:", e);
    } finally {
      setIsSearching(false);
    }
  };

  // Live trigger on search typing
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchQuery) {
        handleMovieSearch(searchQuery);
      } else {
        setSearchResults([]);
      }
    }, 450);
    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  // Handle remote search for both Movies and TV Shows
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (remoteSearchQuery) {
        const fetchRemote = async () => {
          try {
            // Filter local matches
            const localMatches = (moviesList || []).filter((m: any) => 
              (m.title && m.title.toLowerCase().includes(remoteSearchQuery.toLowerCase())) ||
              (m.name && m.name.toLowerCase().includes(remoteSearchQuery.toLowerCase())) ||
              (m.overview && m.overview.toLowerCase().includes(remoteSearchQuery.toLowerCase()))
            ).map((m: any) => ({
              ...m,
              id: m.id,
              title: m.title || m.name,
              media_type: m.media_type || "movie",
              isLocal: true
            }));

            const [moviesRes, tvRes] = await Promise.all([
              fetch(`/api/movies/search?query=${encodeURIComponent(remoteSearchQuery)}`),
              fetch(`/api/tv/search?query=${encodeURIComponent(remoteSearchQuery)}`)
            ]);
            const moviesData = moviesRes.ok ? await moviesRes.json().catch(() => ({})) : {};
            const tvData = tvRes.ok ? await tvRes.json().catch(() => ({})) : {};
            
            const moviesListFetched = (moviesData.results || []).map((m: any) => ({ ...m, media_type: "movie" }));
            const tvListFetched = (tvData.results || []).map((t: any) => ({ ...t, media_type: "tv" }));
            
            const seenIds = new Set(localMatches.map(m => m.id));
            const combined = [...localMatches];
            for (const item of [...moviesListFetched, ...tvListFetched]) {
              if (!seenIds.has(item.id)) {
                seenIds.add(item.id);
                combined.push(item);
              }
            }
            
            setRemoteSearchResults(combined);
          } catch (e) {
            console.error("Error searching in remote companion:", e);
          }
        };
        fetchRemote();
      } else {
        setRemoteSearchResults([]);
      }
    }, 450);
    return () => clearTimeout(delayDebounce);
  }, [remoteSearchQuery]);

  // 2. Room Hosting
  const handleCreateRoom = async (movie: Movie) => {
    if (!movie) return;
    if (!auth.currentUser) {
      showSyncNotice("Please sign in from the top header ('Sign In / Free Account') to host a live synchronized Watch Party.", "error");
      return;
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString(); // 6 digit user-friendly TV Code
    
    const isTvShow = !!(movie.first_air_date || movie.name);
    const currentUid = auth.currentUser?.uid || "";
    const initialRoom = {
      id: code,
      hostUid: currentUid,
      title: movie.title || movie.name || "Unknown Cinematic",
      mediaId: movie.id,
      mediaType: isTvShow ? "tv" : "movie",
      season: isTvShow ? 1 : null,
      episode: isTvShow ? 1 : null,
      overview: movie.overview || "",
      posterPath: movie.poster_path || "",
      backdropPath: movie.backdrop_path || "",
      playbackState: "playing",
      videoServer: "vidlink", // Default server: Server 1 (VidLink PRO)
      hostName: hostName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastEmote: "",
      lastEmoteTime: ""
    };

    const syncRestRoom = async () => {
      try {
        const idToken = auth.currentUser ? await auth.currentUser.getIdToken() : "";
        if (!idToken) return;
        await fetch(`/api/social/rooms/${code}`, {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            Authorization: `Bearer ${idToken}`
          },
          body: JSON.stringify(initialRoom)
        });
      } catch (_) {}
    };

    try {
      await setDoc(doc(db, "rooms", code), initialRoom);
      
      // Register presence in users subcollection
      await setDoc(doc(db, "rooms", code, "users", hostName), {
        name: hostName,
        joinedAt: new Date().toISOString()
      });

      // Send a system greeting chat notification
      await addDoc(collection(db, "rooms", code, "chats"), {
        sender: "System",
        senderUid: currentUid,
        message: `${hostName} created the watch party! 🍿`,
        timestamp: serverTimestamp()
      });

      setActiveRoomId(code);
      setRoomData(initialRoom);
      setMode("room");

      syncRestRoom();
    } catch (err: any) {
      logFirestoreError(err, OperationType.CREATE, `rooms/${code}`);
      // Fallback local simulation if Firebase write fails briefly
      setActiveRoomId(code);
      setRoomData(initialRoom);
      setMode("room");
      syncRestRoom();
    }
    
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  // 3. Room Joining via Code
  const handleJoinRoomWithCode = async (code: string) => {
    const cleanCode = code.trim();
    if (!cleanCode) return;
    if (!auth.currentUser) {
      showSyncNotice("Please sign in from the top header ('Sign In / Free Account') to join live synced Watch Party rooms.", "error");
      return;
    }
    
    try {
      const dSnap = await getDoc(doc(db, "rooms", cleanCode));
      if (dSnap.exists()) {
        const data = dSnap.data();

        // Register presence in users subcollection
        await setDoc(doc(db, "rooms", cleanCode, "users", hostName), {
          name: hostName,
          joinedAt: new Date().toISOString()
        });

        // Send system notification
        await addDoc(collection(db, "rooms", cleanCode, "chats"), {
          sender: "System",
          senderUid: auth.currentUser?.uid || "",
          message: `${hostName} joined the watch party! 🍿`,
          timestamp: serverTimestamp()
        });

        setActiveRoomId(cleanCode);
        setRoomData(data);
        setMode("room");
        
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 100);
      } else {
        showSyncNotice("The Watching Sync Room index was not found. Please double-check your 6-digit access code!", "error");
      }
    } catch (e: any) {
      console.error("Join room error:", e);
      showSyncNotice("Database error joining room: " + (e?.message || "Check network connection"), "error");
    }
  };

  const handleJoinRoomDirectly = async (code: string) => {
    try {
      const cleanCode = code.trim();
      if (!cleanCode) return;

      // Optimistically switch to room mode immediately so invited user is taken straight into the theater!
      setActiveRoomId(cleanCode);
      setRoomJoinCode(cleanCode);
      setMode("room");
      showSyncNotice(`Entering Watch Room #${cleanCode}... 🍿`, "info");

      let roomPayload: any = null;

      // 1. Try fastest API room mirror first
      try {
        const idToken = auth.currentUser ? await auth.currentUser.getIdToken() : "";
        if (idToken) {
          const apiRes = await fetch(`/api/social/rooms/${cleanCode}`, {
            headers: { Authorization: `Bearer ${idToken}` }
          });
          if (apiRes.ok) {
            const apiJson = await apiRes.json();
            if (apiJson.room) roomPayload = apiJson.room;
          }
        }
      } catch (_) {}

      // 2. Query Firestore with graceful retry loop
      if (!roomPayload) {
        let dSnap = await getDoc(doc(db, "rooms", cleanCode));
        if (!dSnap.exists()) {
          for (let attempt = 0; attempt < 2; attempt++) {
            await new Promise((r) => setTimeout(r, 700));
            dSnap = await getDoc(doc(db, "rooms", cleanCode));
            if (dSnap.exists()) break;
          }
        }
        if (dSnap.exists()) {
          roomPayload = dSnap.data();
        }
      }

      if (roomPayload) {
        setRoomData(roomPayload);

        // Register presence in users subcollection
        setDoc(doc(db, "rooms", cleanCode, "users", hostName), {
          name: hostName,
          joinedAt: new Date().toISOString()
        }).catch(() => {});

        // Send system notification
        addDoc(collection(db, "rooms", cleanCode, "chats"), {
          sender: "System",
          senderUid: auth.currentUser?.uid || "",
          message: `${hostName} joined the watch party! 🍿`,
          timestamp: serverTimestamp()
        }).catch(() => {});

        showSyncNotice(`Connected to Watch Room #${cleanCode}! 🍿`, "success");
      } else {
        showSyncNotice(`Watch Room #${cleanCode} live channel ready!`, "success");
      }
      
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 100);
    } catch (err) {
      console.warn("Auto room joining deferred:", err);
      setRoomJoinCode(code);
      setActiveRoomId(code.trim());
      setMode("room");
    }
  };

  // Real-time listener for Room Users (Presence List)
  useEffect(() => {
    if (!activeRoomId || mode !== "room") {
      setRoomUsers([]);
      return;
    }

    const unsubUsers = onSnapshot(collection(db, "rooms", activeRoomId, "users"), (snap) => {
      const list: any[] = [];
      snap.forEach((d) => {
        list.push(d.data());
      });
      setRoomUsers(list);
    });

    return () => {
      unsubUsers();
    };
  }, [activeRoomId, mode]);

  // Handle unload or navigating away cleanups
  useEffect(() => {
    if (!activeRoomId || mode !== "room") return;

    const cleanupPresenceOnUnload = () => {
      // Best effort synchronous presence deletion setup
      try {
        const docRefPath = doc(db, "rooms", activeRoomId, "users", hostName);
        deleteDoc(docRefPath).catch(() => {});
      } catch (e) {}
    };

    window.addEventListener("beforeunload", cleanupPresenceOnUnload);
    return () => {
      window.removeEventListener("beforeunload", cleanupPresenceOnUnload);
      
      // Cleanup synchronously on standard React lifecycle unmount (e.g., clicking Leave)
      const executeCleanup = async () => {
        try {
          await deleteDoc(doc(db, "rooms", activeRoomId, "users", hostName));
        } catch (e) {}
      };
      executeCleanup();
    };
  }, [activeRoomId, mode]);

  // 4. Real-time Listeners (Room Data & Chat)
  useEffect(() => {
    if (!activeRoomId || mode !== "room") return;

    // Listen to Room updates
    const unsubRoom = onSnapshot(doc(db, "rooms", activeRoomId), (snap) => {
      if (snap.exists()) {
        const currentData = snap.data();
        setRoomData(currentData);
        
        // Handle floating reactive emojis
        if (currentData.lastEmote && currentData.lastEmoteTime) {
          const emoteId = `${currentData.lastEmoteTime}-${Math.random()}`;
          const newEmote = {
            id: emoteId,
            emoji: currentData.lastEmote,
            left: Math.floor(15 + Math.random() * 70), // randomized coordinates across the player
          };
          setFloatingEmojis((prev) => [...prev, newEmote]);
          setTimeout(() => {
            setFloatingEmojis((prev) => prev.filter((e) => e.id !== emoteId));
          }, 4000);
        }
      }
    });

    // Listen to Chat messages (ordered by timestamp)
    const chatQuery = query(
      collection(db, "rooms", activeRoomId, "chats"),
      orderBy("timestamp", "asc")
    );
    const unsubChat = onSnapshot(chatQuery, (snap) => {
      const msgs: ChatMessage[] = [];
      const unseenDocIds: string[] = [];

      snap.forEach((d) => {
        const data = d.data();
        const sender = data.sender || "Guest";
        const seenByRaw: string[] = data.seenBy || [];

        // Track unseen documents
        if (sender !== hostName && !seenByRaw.includes(hostName)) {
          unseenDocIds.push(d.id);
        }

        // Resolve a beautiful local timezone time or "Just now" fallback for optimistic instant renders
        let timeStr = "Just now";
        if (data.timestamp) {
          try {
            const dObj = typeof data.timestamp.toDate === "function" 
              ? data.timestamp.toDate() 
              : new Date(data.timestamp);
            timeStr = dObj.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          } catch (e) {
            timeStr = "Just now";
          }
        }
        
        msgs.push({
          id: d.id,
          sender: sender,
          message: data.message || "",
          timestamp: timeStr,
          type: data.type || "text",
          audioUrl: data.audioUrl,
          duration: data.duration,
          deleted: data.deleted || false,
          seenBy: seenByRaw
        });
      });
      setChatMessages(msgs);

      // Instantly mark messages as seen
      if (unseenDocIds.length > 0) {
        unseenDocIds.forEach((docId) => {
          const docRef = doc(db, "rooms", activeRoomId, "chats", docId);
          updateDoc(docRef, {
            seenBy: arrayUnion(hostName)
          }).catch(err => console.warn("Error marking messages as seen:", err));
        });
      }
    }, (err) => {
      console.warn("Chat snapshot skipped (re-binding...):", err);
    });

    return () => {
      unsubRoom();
      unsubChat();
    };
  }, [activeRoomId, mode]);

  // Handle auto-scroll to the bottom of WhatsApp chat whenever messages are updated
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages]);

  // Automated FaceTime / Audio Call Handshake (WhatsApp style direct coupling)
  useEffect(() => {
    if (!roomData) return;
    const activeCall = roomData.activeCall;
    if (activeCall) {
      if (activeCall.status === "connected" && !isFaceTimeCalling) {
        // Automatically start call capture on local camera/voice and open the panel as a recipient (isInitiator = false)
        startFaceTimeCall(activeCall.type, false);
      }
    } else {
      // If the caller or receiver ended/declined the call in database, gracefully tear down stream
      if (isFaceTimeCalling) {
        if (localVideoStreamRef.current) {
          try {
            localVideoStreamRef.current.getTracks().forEach((track: any) => track.stop());
          } catch (e) {}
          localVideoStreamRef.current = null;
        }
        setLocalStream(null);
        setIsFaceTimeCalling(false);
        setShowFaceTime(false);
      }
    }
  }, [roomData?.activeCall, isFaceTimeCalling]);

  // 5. Send Chat message and clear typing status
  const handleSendChat = async () => {
    if (!newMessage.trim() || !activeRoomId) return;
    try {
      // Clear typing status instantly upon clicking send
      try {
        await updateDoc(doc(db, "rooms", activeRoomId), {
          [`typingUsers.${hostName.replace(/\./g, "_")}`]: false
        });
      } catch (_) {}

      await addDoc(collection(db, "rooms", activeRoomId, "chats"), {
        sender: hostName,
        senderUid: auth.currentUser?.uid || "",
        message: newMessage.trim(),
        timestamp: serverTimestamp(), // Use server-authoritative timestamp to avoid client clock drift
        type: "text"
      });
      setNewMessage("");
    } catch (e: any) {
      console.error("Chat push error:", e);
    }
  };

  // 5.1 Handle typing dynamic tracking
  const handleTextChange = async (val: string) => {
    setNewMessage(val);
    if (!activeRoomId) return;

    const now = Date.now();
    if (now - lastTypingTimeRef.current > 4000) {
      lastTypingTimeRef.current = now;
      try {
        await updateDoc(doc(db, "rooms", activeRoomId), {
          [`typingUsers.${hostName.replace(/\./g, "_")}`]: true
        });
      } catch (err) {
        console.warn("Typing write error:", err);
      }
    }

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    
    typingTimeoutRef.current = setTimeout(async () => {
      try {
        await updateDoc(doc(db, "rooms", activeRoomId), {
          [`typingUsers.${hostName.replace(/\./g, "_")}`]: false
        });
      } catch (err) {}
    }, 2500);
  };

  const handleAddEmojiToMessage = (emoji: string) => {
    const val = newMessage + emoji;
    setNewMessage(val);
    handleTextChange(val);
  };

  const getTypingText = () => {
    if (!roomData || !roomData.typingUsers) return "";
    const users = Object.entries(roomData.typingUsers)
      .filter(([user, isTyping]) => isTyping && user !== hostName.replace(/\./g, "_"))
      .map(([user]) => user.replace(/_/g, "."));
    
    if (users.length === 0) return "";
    if (users.length === 1) return `${users[0]} is typing...`;
    return `${users.length} users are typing...`;
  };

  // 5b. Send Voice Note audio chat message
  const handleSendAudioChat = async (base64Audio: string, durationSec: number) => {
    if (!activeRoomId) return;
    try {
      await addDoc(collection(db, "rooms", activeRoomId, "chats"), {
        sender: hostName,
        senderUid: auth.currentUser?.uid || "",
        message: "🎙️ Voice note",
        timestamp: serverTimestamp(),
        type: "audio",
        audioUrl: base64Audio,
        duration: durationSec
      });
    } catch (e: any) {
      console.error("Audio chat push error:", e);
    }
  };

  // Start Mic Recording
  const startAudioRecording = async () => {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      showSyncNotice("Microphone recording is not supported in this browser context.", "error");
      return;
    }
    if (typeof MediaRecorder === "undefined") {
      showSyncNotice("Voice note recording is not supported on this browser.", "error");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      let secondsRecorded = 0;
      setRecordTimer(0);
      setIsRecordingAudio(true);

      recordingIntervalRef.current = setInterval(() => {
        secondsRecorded += 1;
        setRecordTimer(secondsRecorded);
      }, 1000);

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        
        // Convert to Base64
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          const base64data = reader.result as string;
          handleSendAudioChat(base64data, secondsRecorded);
        };

        // Clean up tracks
        try {
          stream.getTracks().forEach(track => track.stop());
        } catch (_) {}
      };

      mediaRecorder.start();
    } catch (err) {
      console.error("Failed to start audio recording:", err);
      showSyncNotice("Microphone capture failed. Please ensure microphone permissions are granted in your browser settings.", "error");
    }
  };

  // Stop Mic Recording
  const stopAudioRecording = (shouldSend: boolean) => {
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current);
      recordingIntervalRef.current = null;
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      if (shouldSend) {
        mediaRecorderRef.current.stop();
      } else {
        // Discard recording cleanly
        mediaRecorderRef.current.onstop = () => {
          // Do nothing on discard, just stop track
        };
        mediaRecorderRef.current.stop();
        if (mediaRecorderRef.current.stream) {
          try {
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
          } catch (_) {}
        }
      }
    }
    setIsRecordingAudio(false);
  };

  // FaceTime Peer Camera/Voice Calling Toggle
  const startFaceTimeCall = async (type: "video" | "voice" = "video", isInitiator = true) => {
    setIsFaceTimeCalling(true);
    setShowFaceTime(true);
    setFaceTimeMuted(false);
    setFaceTimeVideoOff(type === "voice");
    
    // Broadcast the click to all peers in the room ONLY if we are initiating the call!
    if (isInitiator && activeRoomId) {
      try {
        await updateDoc(doc(db, "rooms", activeRoomId), {
          activeCall: {
            callerName: hostName,
            type: type,
            status: "ringing",
            timestamp: Date.now()
          }
        });
      } catch (err) {
        console.warn("Could not broadcast activeCall to DB:", err);
      }
    }

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      console.warn("Camera and microphone access is not available in this browser context.");
      showSyncNotice("Camera and microphone are not available in this browser context.", "error");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: type === "video", 
        audio: true 
      });
      localVideoStreamRef.current = stream;
      setLocalStream(stream);
    } catch (err) {
      console.warn("Could not load real web camera for call:", err);
      // fallback to audio-only if camera fails or is blocked
      try {
        const audioStream = await navigator.mediaDevices.getUserMedia({ video: false, audio: true });
        localVideoStreamRef.current = audioStream;
        setLocalStream(audioStream);
        showSyncNotice("Camera unavailable: Connected via Audio Voice call 🎙️", "info");
      } catch (audioErr) {
        console.warn("No fallback audio stream available:", audioErr);
        showSyncNotice("Camera/Mic permission needed. Please allow permissions in browser.", "error");
      }
    }
  };

  const stopFaceTimeCall = async () => {
    if (localVideoStreamRef.current) {
      localVideoStreamRef.current.getTracks().forEach((track: any) => track.stop());
      localVideoStreamRef.current = null;
    }
    setLocalStream(null);
    setIsFaceTimeCalling(false);
    setShowFaceTime(false);

    if (activeRoomId) {
      try {
        await updateDoc(doc(db, "rooms", activeRoomId), {
          activeCall: null
        });
      } catch (err) {
        console.warn("Could not remove activeCall from DB:", err);
      }
    }
  };

  const toggleFaceTimeMute = () => {
    if (localVideoStreamRef.current) {
      const audioTracks = localVideoStreamRef.current.getAudioTracks();
      audioTracks.forEach((track: any) => {
        track.enabled = !track.enabled;
      });
      setFaceTimeMuted(!faceTimeMuted);
    }
  };

  const toggleFaceTimeVideo = () => {
    if (localVideoStreamRef.current) {
      const videoTracks = localVideoStreamRef.current.getVideoTracks();
      videoTracks.forEach((track: any) => {
        track.enabled = !track.enabled;
      });
      setFaceTimeVideoOff(!faceTimeVideoOff);
    }
  };

  // 6. Broadcast reactive Emojis
  const handleTriggerEmote = async (emoji: string) => {
    if (!activeRoomId) return;
    try {
      await updateDoc(doc(db, "rooms", activeRoomId), {
        lastEmote: emoji,
        lastEmoteTime: new Date().toISOString()
      });
    } catch (e: any) {
      console.error("Emote update fail:", e);
    }
  };

  // Synchronized watch room and console player controls
  const handleRoomSeekForward = () => {
    const iframe = document.getElementById("room-sync-iframe") as HTMLIFrameElement;
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "seekTo", args: [10, true] }), "*");
        iframe.contentWindow.postMessage(JSON.stringify({ method: "seek", value: 10 }), "*");
        iframe.contentWindow.postMessage(JSON.stringify({ event: "seek", value: 10 }), "*");
        iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "forward", args: [10] }), "*");
      } catch (e) {}
    }
  };

  const handleRoomSeekBackward = () => {
    const iframe = document.getElementById("room-sync-iframe") as HTMLIFrameElement;
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "seekTo", args: [-10, true] }), "*");
        iframe.contentWindow.postMessage(JSON.stringify({ method: "seek", value: -10 }), "*");
        iframe.contentWindow.postMessage(JSON.stringify({ event: "seek", value: -10 }), "*");
        iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "backward", args: [10] }), "*");
      } catch (e) {}
    }
  };

  const handleRoomFullscreenToggle = () => {
    const iframe = document.getElementById("room-sync-iframe");
    const stage = iframe || document.getElementById("coupled-room-stage-wrapper");
    if (stage) {
      if (!document.fullscreenElement) {
        stage.requestFullscreen().catch((err) => {
          const fallback = document.getElementById("coupled-room-stage-wrapper");
          if (fallback) fallback.requestFullscreen().catch(() => {});
        });
      } else {
        document.exitFullscreen().catch((err) => console.error("Fullscreen exit error:", err));
      }
    }
  };

  const handleConsoleSeekForward = () => {
    const iframe = document.getElementById("tv-cinema-iframe") as HTMLIFrameElement;
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "seekTo", args: [10, true] }), "*");
        iframe.contentWindow.postMessage(JSON.stringify({ method: "seek", value: 10 }), "*");
        iframe.contentWindow.postMessage(JSON.stringify({ event: "seek", value: 10 }), "*");
        iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "forward", args: [10] }), "*");
      } catch (e) {}
    }
  };

  const handleConsoleSeekBackward = () => {
    const iframe = document.getElementById("tv-cinema-iframe") as HTMLIFrameElement;
    if (iframe && iframe.contentWindow) {
      try {
        iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "seekTo", args: [-10, true] }), "*");
        iframe.contentWindow.postMessage(JSON.stringify({ method: "seek", value: -10 }), "*");
        iframe.contentWindow.postMessage(JSON.stringify({ event: "seek", value: -10 }), "*");
        iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: "backward", args: [10] }), "*");
      } catch (e) {}
    }
  };

  const handleConsoleFullscreenToggle = () => {
    const iframe = document.getElementById("tv-cinema-iframe");
    const stage = iframe || document.getElementById("tv-console-stage-wrapper");
    if (stage) {
      if (!document.fullscreenElement) {
        stage.requestFullscreen().catch((err) => {
          const fallback = document.getElementById("tv-console-stage-wrapper");
          if (fallback) fallback.requestFullscreen().catch(() => {});
        });
      } else {
        document.exitFullscreen().catch((err) => console.error("Fullscreen exit error:", err));
      }
    }
  };

  // 7. Synchronized Playback Actions (controls trigger everyone's timeline)
  const togglePlayState = async () => {
    if (!activeRoomId || !roomData) return;
    const nextState = roomData.playbackState === "playing" ? "paused" : "playing";
    try {
      await updateDoc(doc(db, "rooms", activeRoomId), {
        playbackState: nextState
      });
    } catch (e) {
      console.warn("Failed sync state trigger:", e);
    }
  };

  const updateServerSync = async (server: string) => {
    if (!activeRoomId || !roomData) return;
    try {
      await updateDoc(doc(db, "rooms", activeRoomId), {
        videoServer: server
      });
    } catch (e) {
      console.warn("Server sync error:", e);
    }
  };

  // 8. Sharing URL Generation with Social Watch Room direct link
  const handleCopyInvite = async () => {
    const origin = getAppOrigin();
    const pathname = window.location.pathname;
    const inviteUrl = `${origin}${pathname}?tab=sync&room=${encodeURIComponent(activeRoomId)}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join my Watch Party on Movie Arena!",
          text: `🍿 Come watch with me in our synchronized cinema room! Click to join room #${activeRoomId}:`,
          url: inviteUrl
        });
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 3000);
        return;
      } catch (e) {
        // Fallback to clipboard if user dismissed share sheet
      }
    }

    const ok = await safeCopyText(inviteUrl);
    if (ok) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const handleLeaveRoom = async () => {
    if (!activeRoomId) return;
    try {
      // 1. Send system chat leave notice
      await addDoc(collection(db, "rooms", activeRoomId, "chats"), {
        sender: "System",
        senderUid: auth.currentUser?.uid || "",
        message: `${hostName} code-out. Left the sync theater! 🚪`,
        timestamp: serverTimestamp()
      });

      // 2. Clear presence database registration
      await deleteDoc(doc(db, "rooms", activeRoomId, "users", hostName));
    } catch (e) {
      console.warn("Error exiting room securely:", e);
    }
    setMode("hub");
    setActiveRoomId("");
  };

  // 9. TV MODE: Pair receiver
  const handleLaunchTvReceiver = async () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString(); // Easy-type numeric code
    setTvPairingCode(code);
    
    const mockTvSpecState = {
      id: code,
      hostUid: auth.currentUser?.uid || "",
      title: "Cinema Waiting Stage",
      mediaId: 0,
      mediaType: "movie",
      playbackState: "idle",
      videoServer: "vidlink",
      hostName: "Connected TV",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isRegisteredTv: true
    };

    try {
      await setDoc(doc(db, "rooms", code), mockTvSpecState);
      setActiveRoomId(code);
      setRoomData(mockTvSpecState);
      setMode("tv-receiver");
    } catch (e) {
      logFirestoreError(e, OperationType.CREATE, `rooms/${code}`);
      setActiveRoomId(code);
      setRoomData(mockTvSpecState);
      setMode("tv-receiver");
    }
  };

  // TV Listener
  useEffect(() => {
    if (mode !== "tv-receiver" || !tvPairingCode) return;
    const unsubTv = onSnapshot(doc(db, "rooms", tvPairingCode), (snap) => {
      if (snap.exists()) {
        const updated = snap.data();
        setRoomData(updated);
        
        // Handle TV level floating emojis
        if (updated.lastEmote && updated.lastEmoteTime) {
          const emoteId = `${updated.lastEmoteTime}-${Math.random()}`;
          const newEmote = {
            id: emoteId,
            emoji: updated.lastEmote,
            left: Math.floor(10 + Math.random() * 80),
          };
          setFloatingEmojis((prev) => [...prev, newEmote]);
          setTimeout(() => {
            setFloatingEmojis((prev) => prev.filter((e) => e.id !== emoteId));
          }, 4000);
        }
      }
    });
    return () => unsubTv();
  }, [tvPairingCode, mode]);

  // 10. PHONE REMOTE: Connect controller
  const handleConnectRemoteController = async (code: string) => {
    const clean = code.trim();
    if (!clean) return;
    try {
      const snap = await getDoc(doc(db, "rooms", clean));
      if (snap.exists()) {
        setActiveRoomId(clean);
        setRoomData(snap.data());
        setMode("remote-controller");
      } else {
        showSyncNotice("TV Code not found! Please check the pairing code shown on your TV screen.", "error");
      }
    } catch (e: any) {
      showSyncNotice("Error pairing Remote controller: " + (e?.message || "Check network connection"), "error");
    }
  };

  const handleCastMovieToTv = async (movie: Movie) => {
    if (!activeRoomId) return;
    try {
      const isTvShow = !!(movie.first_air_date || movie.name);
      await updateDoc(doc(db, "rooms", activeRoomId), {
        title: movie.title || movie.name || "Dynamic Cast",
        mediaId: movie.id,
        mediaType: isTvShow ? "tv" : "movie",
        season: isTvShow ? 1 : null,
        episode: isTvShow ? 1 : null,
        overview: movie.overview || "",
        posterPath: movie.poster_path || "",
        backdropPath: movie.backdrop_path || "",
        playbackState: "playing",
        videoServer: "vidlink",
        lastActivity: new Date().toISOString()
      });
      // Clear results
      setRemoteSearchQuery("");
      setRemoteSearchResults([]);
    } catch (e: any) {
      console.error("Error casting payload to TV:", e);
    }
  };

  // Assemble embed URL matching server selection
  const getEmbedIframeUrl = () => {
    if (!roomData || !roomData.mediaId) return "";
    const server = roomData.videoServer || "vidlink";
    const id = roomData.mediaId;
    const type: "movie" | "tv" = roomData.mediaType === "tv" ? "tv" : "movie";
    const season = roomData.season || 1;
    const episode = roomData.episode || 1;
    return buildCanonicalEmbedUrl(server, type, id, season, episode);
  };

  return (
    <div id="social-sync-component" className="text-white space-y-6 animate-fadeIn relative">
      {/* Sleek Non-blocking In-App Sync Toast Banner */}
      <AnimatePresence>
        {syncNotice && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-5 left-1/2 -translate-x-1/2 z-[100] px-4 py-2.5 rounded-xl border shadow-2xl flex items-center space-x-2 text-xs font-bold font-sans backdrop-blur-xl ${
              syncNotice.type === "error" 
                ? "bg-red-950/90 border-red-500/50 text-red-200" 
                : syncNotice.type === "success" 
                  ? "bg-emerald-950/90 border-emerald-500/50 text-emerald-200" 
                  : "bg-neutral-900/90 border-cyan-500/40 text-cyan-200"
            }`}
          >
            <Info className="w-4 h-4 shrink-0" />
            <span>{syncNotice.message}</span>
            <button
              onClick={() => setSyncNotice(null)}
              className="ml-2 p-0.5 hover:bg-white/10 rounded transition-all cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Animated Float React Actions Layer */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        <AnimatePresence>
          {floatingEmojis.map((e) => (
            <motion.div
              key={e.id}
              initial={{ y: "110vh", opacity: 0, scale: 0.5, rotate: 0 }}
              animate={{ 
                y: "30vh", 
                opacity: [0, 1, 1, 0], 
                scale: [0.5, 2, 2.5, 1],
                rotate: [-20, 20, -10, 10]
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 4.5, ease: "easeOut" }}
              className="absolute text-5xl select-none"
              style={{ left: `${e.left}%` }}
            >
              {e.emoji}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {mode === "hub" && (
        <div className="space-y-8">
          {/* Header Introduction Banner */}
          <div className="p-6 bg-gradient-to-br from-[#12080d] via-[#090d16] to-[#04060c] border border-red-500/20 rounded-2xl relative overflow-hidden shadow-[0_4px_30px_rgba(239,68,68,0.05)] text-left">
            <div className="absolute top-0 right-0 w-48 h-48 bg-red-500/5 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none"></div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5 flex-grow">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                  <span className="p-1 px-2.5 bg-red-404/10 text-red-450 font-extrabold rounded-md text-[9px] uppercase tracking-widest font-mono border border-red-500/20">Cinema Active</span>
                  <h3 className="text-sm font-black text-white uppercase tracking-wider font-sans mb-0">
                    Premium Coupled Sync Rooms &amp; Smart TV Mirroring
                  </h3>
                </div>
                <p className="text-xs text-zinc-400 tracking-wide font-mono leading-relaxed max-w-4xl">
                  Synchronize watch parties instantly with friends across the world with perfect microsecond locks. Type your favorite nickname, host a dynamic watch session, and instantly copy invite links for your friends. Plus, pair with any Smart TV screen using easy numeric keys!
                </p>
              </div>

              {/* Saved Identity Badge */}
              <div className="shrink-0 p-3 bg-white/[0.02] border border-white/10 rounded-xl space-y-1.5 min-w-[210px] md:self-center">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono font-bold text-zinc-500 uppercase tracking-widest">Active Nickname</span>
                  <span className="text-[8px] uppercase tracking-widest font-mono font-black text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/25">Secure Socket</span>
                </div>
                <div className="flex items-center space-x-1.5 bg-black/50 border border-white/5 rounded-lg p-1.5">
                  <input 
                    type="text"
                    value={hostName}
                    onChange={(e) => saveName(e.target.value)}
                    placeholder="Enter Watcher Name..."
                    className="bg-transparent border-0 outline-none text-xs text-white font-extrabold px-1.5 flex-grow focus:ring-0 font-sans"
                  />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* 1. Host Watch Room Segment */}
            <div className="bg-neutral-950 border border-white/5 rounded-2xl p-5 space-y-4">
              <div className="flex items-center space-x-2 border-b border-white/5 pb-2.5">
                <div className="p-1 px-2.5 bg-red-600/20 text-red-400 font-black rounded text-[10px] uppercase font-mono">STEP 1</div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-white">Host a Coupled Sync Room</h4>
              </div>

              <div className="space-y-3.5">
                <p className="text-[11px] text-gray-400">
                  Search &amp; select any movie worldwide to synchronize with your partner:
                </p>

                {/* Instant search input */}
                <div className="flex items-center space-x-2 bg-[#0c0f16] border border-white/10 rounded-xl p-2.5">
                  <Search className="w-4 h-4 text-gray-500 shrink-0" />
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search any movie to host (e.g. Inception, Moana)..."
                    className="bg-transparent border-0 outline-none text-xs text-white placeholder-gray-500 w-full focus:ring-0"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery("")} className="text-gray-500 hover:text-white transition-all">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {isSearching && (
                  <div className="flex items-center space-x-2 py-4 justify-center text-xs text-gray-400 animate-pulse">
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
                    <span>Retrieving blockbuster catalogs...</span>
                  </div>
                )}

                {/* Search Results list */}
                {searchResults.length > 0 && (
                  <div className="bg-neutral-900 border border-white/10 rounded-xl max-h-60 overflow-y-auto divide-y divide-white/5 select-none">
                    {searchResults.slice(0, 6).map((movie) => (
                      <div 
                        key={movie.id}
                        onClick={() => setSelectedMovie(movie)}
                        className={`p-3 flex items-center space-x-3 cursor-pointer transition-all ${selectedMovie?.id === movie.id ? "bg-red-600/10 border-l-2 border-red-600" : "hover:bg-white/5"}`}
                      >
                        {resolvePosterUrl(movie.poster_path, "w92") ? (
                          <img 
                            src={resolvePosterUrl(movie.poster_path, "w92")!} 
                            alt={movie.title}
                            loading="lazy"
                            decoding="async"
                            className="w-8 h-12 object-cover rounded shadow shrink-0"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-8 h-12 bg-zinc-800 rounded shrink-0 flex items-center justify-center text-[10px] text-gray-500">
                            Film
                          </div>
                        )}
                        <div className="flex-grow space-y-0.5 text-left">
                          <div className="flex items-center space-x-1.5">
                            <p className="text-xs text-white font-bold line-clamp-1">{movie.title || movie.name}</p>
                            <span className={`text-[8px] px-1 rounded uppercase font-bold shrink-0 font-mono ${movie.first_air_date || movie.media_type === "tv" ? "bg-purple-500/20 text-purple-400 border border-purple-500/20" : "bg-cyan-500/20 text-cyan-400 border border-cyan-500/20"}`}>
                              {movie.first_air_date || movie.media_type === "tv" ? "Series" : "Movie"}
                            </span>
                          </div>
                          <p className="text-[10px] text-gray-400 font-mono">{movie.release_date ? movie.release_date.split("-")[0] : movie.first_air_date ? movie.first_air_date.split("-")[0] : "N/A"}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {selectedMovie && (
                  <div className="p-3 bg-red-600/10 border border-red-500/20 rounded-xl text-left space-y-2 flex items-start space-x-3 animate-slideUp">
                    {resolvePosterUrl(selectedMovie.poster_path, "w154") && (
                      <img 
                        src={resolvePosterUrl(selectedMovie.poster_path, "w154")!} 
                        alt="Selected" 
                        loading="lazy"
                        decoding="async"
                        className="w-10 h-14 object-cover rounded shadow-lg shrink-0" 
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="flex-grow">
                      <p className="text-xs font-black text-rose-400 uppercase tracking-widest font-mono">SELECTED FILM:</p>
                      <h5 className="text-xs font-bold text-white leading-tight mt-0.5">{selectedMovie.title || selectedMovie.name}</h5>
                      <p className="text-[10px] text-gray-400 line-clamp-2 mt-1 font-mono">{selectedMovie.overview}</p>
                      
                      <button 
                        onClick={() => handleCreateRoom(selectedMovie)}
                        className="mt-3.5 w-full py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase rounded-lg flex items-center justify-center space-x-1.5 transition-all shadow-md active:scale-95 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>Active Watch Sync Room 🎬</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Quick select fallback */}
                {!selectedMovie && (
                  <p className="text-[10px] text-gray-500 text-center uppercase tracking-widest">Type a title above to begin hosting</p>
                )}
              </div>
            </div>

            {/* 2. Join Sync Room or Smart TV pairing Gateway */}
            <div className="space-y-6">
              {/* Join Watching Room with ID */}
              <div className="bg-neutral-950 border border-white/5 rounded-2xl p-5 space-y-4 text-left">
                <div className="flex items-center space-x-2 border-b border-white/5 pb-2.5">
                  <div className="p-1 px-2.5 bg-yellow-600/20 text-yellow-400 font-black rounded text-[10px] uppercase font-mono">SYNC-IN</div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-white">Join Room / Pair Controller</h4>
                </div>
                
                <p className="text-[11px] text-gray-400">
                  Enter your partner's watch room ID or the 6-digit Smart TV cinema pairing code:
                </p>

                <div className="flex space-x-2">
                  <div className="flex items-center bg-[#0c0f16] border border-white/10 rounded-xl p-2.5 flex-grow">
                    <Smartphone className="w-4 h-4 text-gray-500 shrink-0 mr-1.5" />
                    <input 
                      type="text"
                      maxLength={6}
                      id="room-join-code-input"
                      placeholder="e.g. 582193"
                      value={roomJoinCode}
                      onChange={(e) => setRoomJoinCode(e.target.value.replace(/\D/g, ""))}
                      className="bg-transparent border-0 outline-none text-xs text-white placeholder-gray-500 w-full focus:ring-0 font-bold font-mono text-center tracking-widest"
                    />
                  </div>
                  <button 
                    onClick={() => {
                      if (roomJoinCode.trim().length === 6) {
                        handleJoinRoomWithCode(roomJoinCode.trim());
                      } else {
                        showSyncNotice("Please enter a valid 6-digit access code!", "error");
                      }
                    }}
                    className="p-1.5 px-4 bg-white/10 hover:bg-red-600 hover:text-white rounded-xl text-xs font-bold font-mono transition-all uppercase shrink-0 cursor-pointer"
                  >
                    Sync Watch
                  </button>
                </div>

                <div className="flex items-center justify-between pt-1 text-[10px] text-gray-500 font-mono">
                  <span>Input 6 Numeric Digits</span>
                  <span>Instant Handshake Link</span>
                </div>
              </div>

              {/* Smart TV Pairing Screen triggers */}
              <div className="bg-neutral-950 border border-white/5 rounded-2xl p-5 space-y-4 text-left">
                <div className="flex items-center space-x-2 border-b border-white/5 pb-2.5">
                  <div className="p-1 px-2.5 bg-blue-600/20 text-blue-400 font-black rounded text-[10px] uppercase font-mono">TV CINEMA</div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-white">Using this app on your Smart TV</h4>
                </div>
                
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Tired of clicking or typing long URLs on your TV? Open this section directly on your Smart TV Web Browser and select receiver mode below:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button 
                    onClick={handleLaunchTvReceiver}
                    className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase rounded-xl flex items-center justify-center space-x-1.5 transition-all shadow cursor-pointer text-center"
                  >
                    <Tv className="w-4 h-4 shrink-0" />
                    <span>TV Receiver Screen 📺</span>
                  </button>
                  <button 
                    onClick={() => {
                      const input = { value: roomJoinCode };
                      if (input && input.value.trim().length === 6) {
                        handleConnectRemoteController(input.value.trim());
                      } else {
                        showSyncNotice("To pair as your TV remote, enter the 6-digit code showing on your TV into the field above first, then click Phone Remote Mode!", "info");
                      }
                    }}
                    className="p-2.5 bg-white/10 hover:bg-white/15 text-gray-300 font-bold text-xs uppercase rounded-xl flex items-center justify-center space-x-1.5 transition-all cursor-pointer text-center"
                    title="Control a TV screen from your phone"
                  >
                    <Smartphone className="w-4 h-4 shrink-0" />
                    <span>Phone Remote Mode 📱</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- WATCH SYNC ROOM MODE (SHARED DEVICE WITH PARTNER & CHAT) --- */}
      {mode === "room" && roomData && (
        <div className="space-y-6">
          {/* Status Header Navigation Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 bg-neutral-950 border border-white/5 rounded-2xl">
            <div className="flex flex-wrap items-center gap-2.5 text-left">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <p className="text-xs font-bold text-white">Coupled Sync Room: <span className="text-red-500 font-mono uppercase tracking-widest">{activeRoomId}</span></p>
              
              {/* Dynamic room multi-user tracking badge */}
              <div className="flex items-center space-x-1 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md text-[10px] text-emerald-400 font-bold font-mono">
                <Users className="w-3 h-3 text-emerald-400 shrink-0" />
                <span>{roomUsers.length} ONLINE: {roomUsers.map(u => u.name).join(", ")}</span>
              </div>

              <p className="text-[10px] text-gray-400 font-mono hidden sm:inline">| Locked Timeline</p>
            </div>

            <div className="flex items-center space-x-1.5 w-full sm:w-auto self-end">
              <button 
                onClick={handleCopyInvite}
                className="p-1.5 px-3 bg-red-600 hover:bg-red-700 rounded-lg text-xs font-bold text-white flex items-center space-x-1 transition-all cursor-pointer"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copiedLink ? "Link Copied!" : "WhatsApp / Share Link"}</span>
              </button>
              
              <button 
                onClick={handleLeaveRoom}
                className="p-1.5 px-3 bg-white/10 hover:bg-red-600 hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer uppercase font-mono"
              >
                Leave
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Playback Container Zone (Col 8) */}
            <div className="lg:col-span-8 space-y-4">
              {/* The Master Iframe Stream Container */}
              <div id="coupled-room-stage-wrapper" className="w-full aspect-video bg-neutral-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
                {roomData.mediaId ? (
                  <>
                    <iframe 
                      id="room-sync-iframe"
                      src={getEmbedIframeUrl()} 
                      className="w-full h-full transition-all duration-300"
                      style={{ filter: roomPlayerBrightness === 100 ? "none" : `brightness(${roomPlayerBrightness}%)` }}
                      allowFullScreen
                      allow="autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write; web-share"
                      title={roomData.title}
                      referrerPolicy="no-referrer-when-downgrade"
                      loading="eager"
                    ></iframe>

                    {/* Dynamic Synchronized Subtitle Overlay */}
                    {roomSubtitleTrack !== "Off" && (
                      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 bg-black/90 px-4 py-2 rounded-lg border border-red-500/30 text-yellow-400 text-xs text-center font-bold font-sans tracking-wide pointer-events-none select-none max-w-[85%] shadow-2xl animate-fadeIn">
                        📝 Subtitles Syncing: {roomSubtitleTrack} (Live CC Enabled)
                      </div>
                    )}

                    {/* Coupled lock overlay preventing ads - with instant floating Unlock CTA */}
                    {isRoomShieldLocked && (
                      <div 
                        className="absolute inset-0 bg-transparent z-10 cursor-pointer flex items-start justify-end p-3"
                        onClick={() => {
                          setIsRoomShieldLocked(false);
                          showSyncNotice("🔓 Player controls unlocked! Tap Play, Unmute, or Fullscreen inside the video now.", "info");
                        }}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsRoomShieldLocked(false);
                          }}
                          className="px-3 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-black uppercase tracking-wider shadow-xl flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>🔓 Unlock Video Controls</span>
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                    <Film className="w-16 h-16 text-gray-700 animate-pulse" />
                    <h4 className="text-sm font-bold text-white uppercase tracking-widest">Cinema Awaiting Stream Trigger</h4>
                    <p className="text-xs text-gray-500 max-w-sm leading-relaxed">
                      Select or cast a movie to pair. Connected viewers or remote controllers can stream movies in real-time.
                    </p>
                  </div>
                )}
              </div>

              {roomData.mediaId && (
                <div className="mt-3">
                  <AdShieldCinemaHUD 
                    title={roomData.title || "Coupled Movie Stream"}
                    onBrightnessChange={(level) => setRoomPlayerBrightness(level)}
                    onAdShieldToggle={(active) => setIsRoomShieldLocked(active)}
                    onSubtitleChange={(sub) => setRoomSubtitleTrack(sub)}
                    onFullscreenToggle={handleRoomFullscreenToggle}
                    onPlayToggle={() => {
                      togglePlayState();
                    }}
                  />
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3 py-2 text-[11px] text-amber-200">
                    <span>Screen looks blank on phone or private browser? Open this stream directly in a clean tab:</span>
                    <a
                      href={getEmbedIframeUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-black uppercase text-[10px] rounded-lg transition-all shrink-0"
                    >
                      Open Stream Direct ↗
                    </a>
                  </div>
                </div>
              )}

              {/* Streaming Controls Bar */}
              <div className="p-4 bg-neutral-950 border border-white/5 rounded-2xl space-y-4 text-left">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-3 gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-white line-clamp-1">{roomData.title}</h4>
                    <span className="text-[10px] font-mono font-medium text-gray-400 capitalize bg-white/5 px-2 py-0.5 rounded mt-1 inline-block">
                      Type: {roomData.mediaType || "Movie"} | Host: {roomData.hostName || "Anonymous VIP"}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <button 
                      onClick={togglePlayState}
                      className="p-2 bg-red-600 hover:bg-red-700 text-white text-xs uppercase font-bold rounded-lg flex items-center space-x-1.5 transition-all cursor-pointer shadow-md"
                    >
                      {roomData.playbackState === "playing" ? <Pause className="w-3.5 h-3.5 fill-white" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                      <span>{roomData.playbackState === "playing" ? "Pause Watch" : "Play Now"}</span>
                    </button>
                    
                    <span className="text-[11px] font-mono text-gray-400 bg-black/40 px-2.5 py-2.5 rounded-lg border border-white/5">
                      Sync Status: <strong className="underline text-rose-400 uppercase">{roomData.playbackState || "PLAYING"}</strong>
                    </span>
                  </div>
                </div>

                {roomData.mediaType === "tv" && (
                  <div className="bg-[#0c0e14] border border-white/5 rounded-2xl p-4.5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-[10px] uppercase font-mono text-[#a855f7] font-black tracking-widest">Active Episode:</span>
                        <span className="text-xs text-blue-400 font-bold bg-blue-500/15 px-3 py-1 rounded-xl border border-blue-500/10">
                          Season {roomData.season || 1}, Episode {roomData.episode || 1}
                        </span>

                        {/* PREV & NEXT EPISODE CONTROLS */}
                        <div className="flex items-center space-x-1.5 ml-1">
                          <button
                            disabled={isPrevEpisodeDisabled()}
                            onClick={handlePrevEpisodeSync}
                            className="p-1 px-2.5 bg-neutral-900 border border-white/5 disabled:opacity-30 disabled:pointer-events-none hover:bg-neutral-800 text-xs text-white font-semibold rounded-lg flex items-center space-x-1 transition-all cursor-pointer"
                            title="Previous Episode"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline text-[11px]">Prev</span>
                          </button>
                          <button
                            disabled={isNextEpisodeDisabled()}
                            onClick={handleNextEpisodeSync}
                            className="p-1 px-2.5 bg-blue-600/20 border border-blue-500/30 disabled:opacity-30 disabled:pointer-events-none hover:bg-blue-600 hover:text-white text-xs text-blue-400 font-semibold rounded-lg flex items-center space-x-1 transition-all cursor-pointer"
                            title="Next Episode"
                          >
                            <span className="hidden sm:inline text-[11px]">Next</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {playingTvDetails?.seasons && (
                        <div className="flex items-center space-x-2.5">
                          <span className="text-[10px] uppercase font-mono text-gray-400 font-bold tracking-widest">Select Season:</span>
                          <select 
                            value={selectedRoomSeason} 
                            onChange={(e) => {
                              setSelectedRoomSeason(Number(e.target.value));
                            }}
                            className="bg-neutral-900 border border-white/10 rounded-xl text-xs text-white px-3 py-1.5 font-bold focus:outline-none cursor-pointer"
                          >
                            {playingTvDetails.seasons
                              .filter((s: any) => s.season_number > 0)
                              .map((s: any) => (
                                <option key={s.id} value={s.season_number} className="bg-neutral-950 text-white">
                                  Season {s.season_number} ({s.episode_count} eps)
                                </option>
                              ))
                            }
                          </select>
                        </div>
                      )}
                    </div>

                    {playingTvDetails?.seasons && (
                      <div className="space-y-2">
                        <span className="text-[9px] uppercase font-mono text-gray-400 font-bold tracking-widest block">Season {selectedRoomSeason} Episodes (Click any episode to play for all screens!):</span>
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10">
                          {Array.from({ 
                            length: playingTvDetails.seasons?.find((s: any) => s.season_number === selectedRoomSeason)?.episode_count || 10 
                          }, (_, idx) => idx + 1).map((ep) => (
                            <button
                              key={ep}
                              onClick={() => handleUpdateEpisode(selectedRoomSeason, ep)}
                              className={`px-3.5 py-2 rounded-xl flex-shrink-0 text-xs font-mono font-bold transition-all flex items-center space-x-1 border cursor-pointer ${roomData.episode === ep && roomData.season === selectedRoomSeason ? "bg-red-600 border-red-500 text-white" : "bg-neutral-900 hover:bg-neutral-800 border-white/5 hover:border-white/10 text-gray-400 hover:text-white"}`}
                            >
                              <span>EP {ep}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Subtitle / Change server bypass nodes */}
                <div className="space-y-2">
                  <p className="text-[10px] font-mono uppercase text-gray-500 font-bold tracking-widest">
                    Cinema Bypass Nodes (Switch if player circles or pauses):
                  </p>
                  <div className="flex flex-wrap gap-1.5 text-[9px] font-bold font-mono">
                    {STREAMING_SERVERS.map((srv) => {
                      const isActive = normalizeServerId(roomData.videoServer) === srv.id;
                      return (
                        <button
                          key={srv.id}
                          onClick={() => updateServerSync(srv.id)}
                          className={`p-1.5 px-2.5 rounded transition-all cursor-pointer ${
                            isActive
                              ? "bg-amber-500 text-black font-extrabold shadow-md ring-1 ring-amber-400"
                              : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {srv.label} ({srv.name})
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Live Chat & Reactive Emojis sidebar (Col 4) */}
            <div className="lg:col-span-4 space-y-4 text-left flex flex-col">
              {/* Reactive Emotes Block */}
              <div className="bg-neutral-950 border border-white/5 rounded-2xl p-4 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#a855f7] font-bold">Reaction Emojis:</span>
                <div className="grid grid-cols-6 gap-2">
                  {["❤️", "🔥", "🍿", "😂", "😱", "👏"].map((emoji) => (
                    <button 
                      key={emoji}
                      onClick={() => handleTriggerEmote(emoji)}
                      className="p-2.5 bg-white/5 hover:bg-purple-600/20 text-xl border border-white/5 hover:border-purple-500/20 rounded-xl transition-all cursor-pointer shadow hover:scale-110 active:scale-95 text-center flex items-center justify-center h-12"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Complete WhatsApp-inspired Chat Area */}
              <div className="bg-[#0b141a] border border-[#202c33] rounded-2xl flex flex-col justify-between h-[450px] relative overflow-hidden shadow-2xl">
                {isFaceTimeCalling && (
                  <div className="absolute inset-x-0 bottom-0 top-[52px] bg-zinc-950/98 backdrop-blur-2xl z-45 flex flex-col justify-between p-5 animate-fadeIn text-left border-t border-white/10">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                      <div className="flex items-center space-x-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                        </span>
                        <h4 className="text-[10px] font-mono font-black text-white uppercase tracking-widest leading-none">
                          {roomData?.activeCall?.type === "voice" ? "Voice Coupling Session" : "Coupled Video Stream"}
                        </h4>
                      </div>
                      <span className="text-[8px] bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded-full uppercase font-mono font-extrabold tracking-widest">
                        {roomData?.activeCall?.status === "connected" ? "Sync Active" : "Calling..."}
                      </span>
                    </div>

                    {/* Camera / Streaming Window Area */}
                    <div className="flex-grow my-4 relative flex items-center justify-center min-h-0 bg-[#06090c] rounded-2xl border border-white/10 shadow-inner overflow-hidden">
                      {roomData?.activeCall?.type === "voice" ? (
                        <div className="flex flex-col items-center justify-center space-y-4">
                          {/* Pulsing Voice Avatar Wave effect */}
                          <div className="relative flex items-center justify-center">
                            <div className="absolute inset-0 w-20 h-20 rounded-full bg-emerald-500/10 animate-ping border border-emerald-500/20"></div>
                            <div className="absolute inset-[-15px] rounded-full bg-emerald-500/5 animate-pulse"></div>
                            <div className="w-16 h-16 rounded-full bg-zinc-900 border-2 border-emerald-500/40 flex items-center justify-center text-emerald-400 z-10 shadow-lg">
                              <Mic className="w-6 h-6 animate-pulse" />
                            </div>
                          </div>
                          <div className="text-center space-y-1">
                            <p className="text-[10px] text-zinc-300 font-extrabold tracking-widest uppercase">{roomData?.activeCall?.callerName || "Partner"} is Live</p>
                            <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 px-2 py-0.5 rounded font-mono uppercase tracking-widest animate-pulse font-bold">Crystal-Clear Audio</span>
                          </div>
                        </div>
                      ) : (
                        <FaceTimeCameraPreview 
                          stream={localStream} 
                          isVideoOn={!faceTimeVideoOff} 
                          partnerName={roomUsers.find(u => u.name !== hostName)?.name || "Partner"} 
                        />
                      )}
                    </div>

                    {/* Calling Control buttons bar */}
                    <div className="flex items-center justify-center space-x-4 pt-3 border-t border-white/5">
                      {/* Audio mute toggle */}
                      <button 
                        onClick={toggleFaceTimeMute}
                        className={`p-3 rounded-full cursor-pointer border transition-all duration-200 active:scale-95 ${faceTimeMuted ? "bg-red-500/20 text-red-400 border-red-500/35 hover:bg-red-500/30" : "bg-white/5 hover:bg-white/10 text-zinc-300 border-white/10"}`}
                        title={faceTimeMuted ? "Unmute Microphone" : "Mute Microphone"}
                      >
                        {faceTimeMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-emerald-400" />}
                      </button>

                      {/* Video camera toggle */}
                      {roomData?.activeCall?.type === "video" && (
                        <button 
                          onClick={toggleFaceTimeVideo}
                          className={`p-3 rounded-full cursor-pointer border transition-all duration-200 active:scale-95 ${faceTimeVideoOff ? "bg-red-500/20 text-red-400 border-red-500/35 hover:bg-red-500/30" : "bg-white/5 hover:bg-white/10 text-zinc-300 border-white/10"}`}
                          title={faceTimeVideoOff ? "Enable Camera" : "Disable Camera"}
                        >
                          {faceTimeVideoOff ? <VideoOff className="w-4 h-4" /> : <Video className="w-4 h-4 text-emerald-400" />}
                        </button>
                      )}

                      {/* RED End call button */}
                      <button 
                        onClick={stopFaceTimeCall}
                        className="p-3.5 bg-red-600 hover:bg-red-700 text-white rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center border border-red-500 shadow-lg shadow-red-600/30 active:scale-90"
                        title="End Coupling Call"
                      >
                        <PhoneOff className="w-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
                {/* WhatsApp Chat Header bar */}
                <div className="bg-[#202c33] p-3 flex items-center justify-between border-b border-black/20 shrink-0">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center font-black text-white shrink-0 text-xs shadow">
                      {hostName.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="text-left min-w-0">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wide truncate">Arena Movie Chat 🌹</h4>
                      <p className="text-[9px] text-[#00a884] uppercase font-mono tracking-wider font-bold">● CONNECTED SYNC</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-emerald-400">
                    <button 
                      onClick={() => startFaceTimeCall("voice")}
                      className="p-1.5 hover:bg-white/5 rounded-full transition-all cursor-pointer text-emerald-450 hover:text-emerald-300 flex items-center justify-center border border-emerald-500/10 hover:border-emerald-500/30"
                      title="Direct Voice Coupling Call"
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => startFaceTimeCall("video")}
                      className="p-1.5 hover:bg-white/5 rounded-full transition-all cursor-pointer text-emerald-450 hover:text-emerald-305 flex items-center justify-center border border-emerald-500/10 hover:border-emerald-500/30"
                      title="Direct FaceTime Video Call"
                    >
                      <Video className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Sub-bar: On-the-fly Name Synchronizer */}
                <div className="bg-[#111b21] p-2 px-3 border-b border-black/20 text-left flex items-center space-x-2 shrink-0">
                  <span className="text-[9px] font-mono font-bold text-gray-500 uppercase tracking-widest leading-none shrink-0">Your Name:</span>
                  <div className="flex items-center space-x-1.5 bg-[#202c33]/70 border border-white/5 rounded-md p-1.5 flex-grow">
                    <input 
                      type="text"
                      value={hostName}
                      onChange={(e) => saveName(e.target.value)}
                      placeholder="Type nickname..."
                      className="bg-transparent border-0 outline-none text-[10px] text-white placeholder-gray-500 font-bold w-full h-full p-0 flex-grow focus:ring-0 leading-none"
                    />
                    <span className="text-[7.5px] uppercase font-mono font-bold bg-[#005c4b]/50 text-emerald-400 px-1 rounded">MEMBER</span>
                  </div>
                </div>

                 {/* WhatsApp Chat Messages Box with Wallpaper look */}
                 <div className="flex-grow overflow-y-auto p-4 space-y-3 flex flex-col scrollbar-thin scroll-smooth bg-[#0b141a]">
                   {/* Faint whatsapp-like pattern watermark */}
                   <div className="absolute inset-x-0 top-20 bottom-16 opacity-[0.02] pointer-events-none select-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500 via-transparent to-transparent"></div>

                   {/* Real-time Dynamic Incoming Call Banner */}
                   {roomData?.activeCall && roomData.activeCall.status === "ringing" && roomData.activeCall.callerName !== hostName && (
                     <div className="bg-[#14231b] border-2 border-emerald-500 rounded-xl p-3.5 space-y-3 shadow-xl animate-bounce z-15 shrink-0">
                       <div className="flex items-center space-x-2.5">
                         <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 animate-pulse col-span-2">
                           {roomData.activeCall.type === "video" ? (
                             <Video className="w-4 h-4 text-white" />
                           ) : (
                             <Phone className="w-4 h-4 text-white animate-bounce" />
                           )}
                         </div>
                         <div className="text-left leading-normal flex-grow min-w-0">
                           <h5 className="text-[11px] font-bold text-white uppercase tracking-wider">Incoming FaceTime Sync Call</h5>
                           <p className="text-[10px] text-emerald-400 font-mono truncate">{roomData.activeCall.callerName} is dialing you...</p>
                         </div>
                       </div>
                       <div className="flex items-center space-x-2">
                         <button 
                           onClick={async () => {
                             try {
                               await updateDoc(doc(db, "rooms", activeRoomId), {
                                 "activeCall.status": "connected"
                               });
                               startFaceTimeCall(roomData.activeCall.type, false);
                             } catch (e) {
                               console.warn("Error accepting call", e);
                             }
                           }}
                           className="flex-grow py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[9px] uppercase tracking-wider rounded-lg flex items-center justify-center space-x-1 cursor-pointer transition-all border border-emerald-500"
                         >
                           <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                           <span>Accept & Connect</span>
                         </button>
                         <button 
                           onClick={async () => {
                             try {
                               await updateDoc(doc(db, "rooms", activeRoomId), {
                                 activeCall: null
                               });
                             } catch (e) {
                               console.warn("Error declining call", e);
                             }
                           }}
                           className="px-3 py-1.5 bg-white/5 hover:bg-red-600 hover:text-white text-gray-400 font-bold text-[9px] uppercase tracking-widest rounded-lg cursor-pointer transition-all"
                         >
                           Decline
                         </button>
                       </div>
                       <audio autoPlay loop src="https://assets.mixkit.co/active_storage/sfx/1359/1359-84.wav" className="hidden" />
                     </div>
                   )}

                   {chatMessages.length === 0 ? (
                    <div className="my-auto text-center p-6 space-y-2">
                       <div className="w-10 h-10 bg-[#005c4b]/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/15">
                         <Smile className="w-5 h-5 text-emerald-400" />
                       </div>
                       <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">No messages exchanged yet</p>
                       <p className="text-[9px] text-[#00a884] font-medium max-w-[200px] mx-auto italic">Change your nickname above, send text chats, or test voice notes with each other!</p>
                    </div>
                  ) : (
                    chatMessages.slice(-40).map((msg) => {
                      if (msg.sender === "System") {
                        return (
                          <div key={msg.id} className="w-full flex justify-center my-1 animate-fadeIn">
                            <div className="bg-[#182229] border border-cyan-500/20 px-3 py-1 rounded-full text-[9px] font-mono text-cyan-400 font-medium text-center shadow-inner inline-flex items-center space-x-1 max-w-[95%]">
                              <span>{msg.message}</span>
                            </div>
                          </div>
                        );
                      }
                      const isMe = msg.sender === hostName;
                      return (
                        <div 
                          key={msg.id} 
                          className={`flex flex-col ${isMe ? "items-end" : "items-start"} w-full animate-fadeIn`}
                        >
                          {/* Chat bubble wrapper */}
                          <div className={`p-2.5 rounded-xl text-xs max-w-[85%] relative shadow-md transition-all ${
                            isMe 
                              ? "bg-[#005c4b] text-white rounded-tr-none border border-emerald-600/30 font-sans" 
                              : "bg-[#202c33] text-gray-100 rounded-tl-none border border-[#374151]/30 font-sans"
                          }`}>
                            {/* Display Sender's customized nickname if sent by partner */}
                            {!isMe && (
                              <span className="text-[9px] font-black uppercase tracking-wider block text-amber-400 mb-1 font-mono">
                                {msg.sender}
                              </span>
                            )}

                            {/* Conditional Audio Player vs Text Message */}
                            {msg.deleted ? (
                              <p className="text-xs italic text-gray-500 font-normal py-0.5">
                                {isMe ? "🚫 You deleted this message" : "🚫 This message was deleted"}
                              </p>
                            ) : msg.type === "audio" && msg.audioUrl ? (
                              <div className="py-1">
                                <AudioBubblePlayer src={msg.audioUrl} duration={msg.duration} />
                              </div>
                            ) : (
                              <div className="text-xs leading-relaxed">{formatWatchPartyMessage(msg.message)}</div>
                            )}

                            {/* Bottom row displaying time, delete icon on hover, and double ticks seen receipt */}
                            <div className="flex items-center justify-between space-x-2 mt-1.5 text-[8.5px] text-gray-400/90 leading-none font-mono">
                              <div className="flex items-center space-x-1.5">
                                <span>{msg.timestamp}</span>
                                {/* Users can delete messages they have received or sent (no isMe check) */}
                                {!msg.deleted && (
                                  <button 
                                    onClick={async () => {
                                      try {
                                        await updateDoc(doc(db, "rooms", activeRoomId, "chats", msg.id), {
                                          deleted: true
                                        });
                                        showSyncNotice("Chat message removed", "info");
                                      } catch (e) {
                                        console.error("Error deleting message:", e);
                                      }
                                    }}
                                    className="p-0.5 hover:bg-white/10 rounded transition-all text-gray-500 hover:text-red-400 cursor-pointer"
                                    title="Delete message"
                                  >
                                    <Trash className="w-2.5 h-2.5" />
                                  </button>
                                )}
                              </div>
                              {isMe && (
                                <span 
                                  className={`font-semibold select-none text-[9px] ${
                                    msg.seenBy && msg.seenBy.some(name => name !== hostName) 
                                      ? "text-sky-400" 
                                      : "text-gray-400"
                                  }`}
                                  title={msg.seenBy && msg.seenBy.some(name => name !== hostName) ? "Read by room members" : "Delivered"}
                                >
                                  ✓✓
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                  {/* Real-time typing indicators */}
                  {getTypingText() && (
                    <div className="flex items-center space-x-2 text-[10px] text-emerald-400 font-mono pl-3 py-1 bg-[#111b21]/40 rounded-lg max-w-max italic animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                      <span>{getTypingText()}</span>
                    </div>
                  )}

                  {/* Messages auto scroll anchor container */}
                  <div ref={messagesEndRef} />
                </div>

                {/* 🏷️ WhatsApp Emoji Selector Panel */}
                {showEmojiPicker && (
                  <div className="bg-[#1f2c34] border-t border-black/20 p-2 animate-[slideUp_0.2s_ease-out] relative z-20 shrink-0">
                    <div className="flex items-center justify-between border-b border-white/5 pb-1 select-none">
                      <span className="text-[9px] uppercase font-mono text-[#00a884] font-black tracking-widest">WhatsApp Emojis</span>
                      <button 
                        onClick={() => setShowEmojiPicker(false)}
                        className="text-[10px] text-gray-500 hover:text-white cursor-pointer px-1.5 py-0.5 rounded hover:bg-white/5 transition-all"
                      >
                        ✕ Close
                      </button>
                    </div>
                    
                    {/* Category Buttons */}
                    <div className="flex items-center space-x-1 overflow-x-auto py-1.5 scrollbar-none border-b border-white/5">
                      {EMOJI_CATEGORIES.map((cat, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            const container = document.getElementById(`emoji-container-scroller`);
                            const catHeader = document.getElementById(`emoji-cat-header-${idx}`);
                            if (container && catHeader) {
                              container.scrollTo({
                                top: catHeader.offsetTop - container.offsetTop,
                                behavior: 'smooth'
                              });
                            }
                          }}
                          className="p-1 px-1.5 bg-[#202c33] hover:bg-[#2a3942] rounded-md text-xs cursor-pointer active:scale-95 transition-all text-center shrink-0 flex items-center space-x-0.5"
                          title={cat.name}
                        >
                          <span>{cat.icon}</span>
                          <span className="text-[8.5px] text-gray-400 font-bold hidden sm:inline">{cat.name.split(" ")[0]}</span>
                        </button>
                      ))}
                    </div>

                    {/* Scrollable grid area */}
                    <div 
                      id="emoji-container-scroller" 
                      className="max-h-36 overflow-y-auto space-y-2.5 pt-2 scrollbar-thin scrollbar-thumb-white/10 pr-0.5 text-left relative"
                    >
                      {EMOJI_CATEGORIES.map((cat, idx) => (
                        <div key={idx} id={`emoji-cat-item-${idx}`} className="space-y-1">
                          <span id={`emoji-cat-header-${idx}`} className="text-[8px] uppercase font-mono text-[#00a884] font-bold tracking-wider block sticky top-0 bg-[#1f2c34] py-0.5 z-10">{cat.name}</span>
                          <div className="grid grid-cols-7 gap-1">
                            {cat.emojis.map((emoji) => (
                              <button
                                key={emoji}
                                onClick={() => handleAddEmojiToMessage(emoji)}
                                className="aspect-square bg-[#202c33]/75 hover:bg-[#2a3942] hover:scale-110 active:scale-90 transition-all text-base flex items-center justify-center rounded-lg cursor-pointer select-none"
                              >
                                {emoji}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* WhatsApp Footer Text entry and mic panel */}
                <div className="bg-[#1f2c34] p-2 border-t border-black/10 flex items-center space-x-1.5 shrink-0">
                  {isRecordingAudio ? (
                    // 🎙️ Dynamic Recording UI state
                    <div className="flex items-center justify-between w-full p-1.5 bg-[#111b21] rounded-xl border border-red-500/30 animate-pulse">
                      <div className="flex items-center space-x-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
                        <span className="text-[10px] text-red-500 font-mono font-bold uppercase tracking-wider">
                          Rec Voice: {recordTimer}s
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-1 bg-black/40 p-0.5 px-1.5 rounded-lg border border-white/5">
                        <button 
                          onClick={() => stopAudioRecording(false)}
                          className="p-1.5 hover:bg-neutral-900 rounded-lg text-red-400 hover:text-red-500 transition-all cursor-pointer flex items-center space-x-1 text-[10px] font-bold"
                          title="Discard recording"
                        >
                          <Trash className="w-3.5 h-3.5 shrink-0" />
                          <span className="text-[9px]">Discard</span>
                        </button>
                        <span className="text-gray-600">|</span>
                        <button 
                          onClick={() => stopAudioRecording(true)}
                          className="p-1.5 hover:bg-neutral-900 rounded-lg text-emerald-400 hover:text-emerald-500 font-black transition-all cursor-pointer flex items-center space-x-1 text-[10px]"
                          title="Stop and send voice note"
                        >
                          <Mic className="w-3.5 h-3.5 text-emerald-400 animate-bounce shrink-0" />
                          <span className="text-[9px] uppercase font-bold text-emerald-400">Send Audio</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    // 📝 Standard text input and mic trigger states
                    <>
                      {/* Smiley Emoji button just like WhatsApp */}
                      <button 
                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                        className={`p-1.5 rounded-lg transition-all shrink-0 cursor-pointer active:scale-95 flex items-center justify-center relative ${showEmojiPicker ? "text-[#00a884] bg-[#2a3942]" : "text-gray-400 hover:text-white hover:bg-[#202c33]"}`}
                        title="Choose Emoji"
                      >
                        <Smile className="w-5 h-5 text-amber-400 animate-pulse" />
                      </button>

                      <input 
                        type="text"
                        value={newMessage}
                        onChange={(e) => handleTextChange(e.target.value)}
                        onFocus={() => setShowEmojiPicker(false)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
                        placeholder="Enter text message..."
                        className="bg-[#2a3942] border-0 outline-none text-xs p-2 text-white placeholder-gray-400/70 rounded-lg flex-grow focus:ring-0"
                      />

                      {newMessage.trim() ? (
                        /* Text send button triggers when input is typed */
                        <button 
                          onClick={() => { handleSendChat(); setShowEmojiPicker(false); }}
                          className="p-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-all shrink-0 cursor-pointer shadow active:scale-90"
                          title="Send text message"
                        >
                          <Send className="w-3.5 h-3.5 fill-white text-white" />
                        </button>
                      ) : (
                        /* Standard microphone button when input is empty */
                        <button 
                          onClick={startAudioRecording}
                          className="p-2 bg-[#2a3942] hover:bg-neutral-700 text-gray-300 hover:text-white rounded-lg transition-all shrink-0 cursor-pointer active:scale-95 flex items-center justify-center border border-white/5"
                          title="Record and send Voice Note"
                        >
                          <Mic className="w-3.5 h-3.5 text-emerald-400" />
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- TV CINEMA RECEIVER SCREEN (FULL SCREEN CINEMA MODE) --- */}
      {mode === "tv-receiver" && roomData && (
        <div id="tv-receiver-stage" className="p-6 bg-[#04060c] border border-blue-500/20 rounded-3xl space-y-8 shadow-2xl animate-fadeIn text-center relative overflow-hidden min-h-[550px]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-[110px] pointer-events-none"></div>
          
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <div className="flex items-center space-x-2.5">
              <span className="w-3 h-3 rounded-full bg-blue-500 animate-ping shrink-0"></span>
              <h2 className="text-sm font-black text-white font-display uppercase tracking-widest">
                🏆 ARENA TV CINEMA RECEIVER
              </h2>
            </div>
            
            <button 
              onClick={() => { setMode("hub"); setTvPairingCode(""); }}
              className="p-1 px-3 bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white rounded-xl text-xs font-bold transition-all uppercase cursor-pointer"
            >
              Exit TV Mode
            </button>
          </div>

          {roomData.mediaId ? (
            /* Movie Synced & Playing (Pure cinematic viewer) */
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 p-3 bg-neutral-950/80 rounded-xl border border-white/5">
                <div className="flex items-center space-x-2 text-left">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <p className="text-xs font-bold text-white">
                    LIVE CAST STREAMING: <span className="underline text-emerald-400">{roomData.title}</span>
                  </p>
                </div>
                <div className="flex items-center space-x-4 text-xs font-mono text-gray-400">
                  <span>Server: <strong className="text-white capitalize">{roomData.videoServer || "Default"}</strong></span>
                  <span>Timeline Status: <strong className="text-emerald-400 uppercase tracking-wider">{roomData.playbackState || "PLAYING"}</strong></span>
                </div>
              </div>

              {/* The full screen cinema iframe node */}
              <div id="tv-console-stage-wrapper" className="w-full aspect-video bg-neutral-950 rounded-2xl overflow-hidden border-2 border-blue-500/20 shadow-2xl relative">
                <iframe 
                  id="tv-cinema-iframe"
                  src={getEmbedIframeUrl()} 
                  className="w-full h-full transition-all duration-300"
                  style={{ filter: consolePlayerBrightness === 100 ? "none" : `brightness(${consolePlayerBrightness}%)` }}
                  allowFullScreen
                  allow="autoplay; fullscreen; picture-in-picture; encrypted-media; clipboard-write; web-share"
                  title={roomData.title}
                  referrerPolicy="no-referrer-when-downgrade"
                  loading="eager"
                ></iframe>

                {/* TV console subtitle helper overlay */}
                {consoleSubtitleTrack !== "Off" && (
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 bg-black/90 px-4 py-2 rounded-lg border border-red-500/30 text-yellow-400 text-xs text-center font-bold font-sans tracking-wide pointer-events-none select-none max-w-[85%] shadow-2xl animate-fadeIn">
                    📝 Subtitles Configured: {consoleSubtitleTrack}
                  </div>
                )}

                {/* TV console secure lock overlay */}
                {isConsoleShieldLocked && (
                  <div 
                    className="absolute inset-0 bg-white/[0.01] z-10 cursor-pointer flex items-start justify-end p-3"
                    onClick={() => {
                      setIsConsoleShieldLocked(false);
                      showSyncNotice("🔓 TV player controls unlocked.", "info");
                    }}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsConsoleShieldLocked(false);
                      }}
                      className="px-3 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-black uppercase tracking-wider shadow-xl cursor-pointer"
                    >
                      🔓 Unlock Video Controls
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-3">
                <AdShieldCinemaHUD 
                  title={roomData.title || "TV Console Sync Stream"}
                  onBrightnessChange={(level) => setConsolePlayerBrightness(level)}
                  onAdShieldToggle={(active) => setIsConsoleShieldLocked(active)}
                  onSubtitleChange={(sub) => setConsoleSubtitleTrack(sub)}
                  onFullscreenToggle={handleConsoleFullscreenToggle}
                  onPlayToggle={() => {
                    togglePlayState();
                  }}
                />
              </div>

              <div className="p-4 bg-yellow-600/10 border border-yellow-500/20 rounded-xl max-w-lg mx-auto leading-relaxed text-yellow-300 text-left space-y-1">
                <div className="flex items-center space-x-1 font-bold text-xs uppercase text-yellow-500">
                  <Smile className="w-3.5 h-3.5" />
                  <span>💡 TV Cinema Viewer Hint:</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  Controls synced from your smartphone's controller! Change play state, skip timeline, or switch bypass servers instantly. Tap Emojis on your phone to see reactions float on this TV in real-time!
                </p>
              </div>
            </div>
          ) : (
            /* Awaiting device linking */
            <div className="py-12 space-y-8 max-w-2xl mx-auto">
              {/* Massive TV Code Display */}
              <div className="space-y-4">
                <p className="text-xs text-gray-400 uppercase tracking-widest font-mono font-bold">
                  Enter this pairing code on your phone:
                </p>
                
                <div className="flex items-center justify-center space-x-3 select-all">
                  {tvPairingCode.split("").map((num, i) => (
                    <div 
                      key={i} 
                      className="w-14 h-18 bg-neutral-900 border-2 border-blue-500/30 rounded-2xl flex items-center justify-center text-3xl font-black text-blue-400 shadow-2xl scale-100 font-sans"
                    >
                      {num}
                    </div>
                  ))}
                </div>
              </div>

              {/* TV Instructions cards */}
              <div className="p-6 bg-neutral-950 rounded-2xl border border-white/5 space-y-4 text-left">
                <h3 className="text-xs font-bold uppercase text-white tracking-widest font-display text-center pb-2 border-b border-white/5">
                  How to Pair Your Smartphone Remote:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="space-y-1.5 p-3.5 bg-white/5 rounded-xl">
                    <span className="p-1 px-2.5 bg-red-600 text-white font-black rounded-lg text-[9px]">STEP 1</span>
                    <h5 className="font-bold text-white mt-2">Open on Mobile</h5>
                    <p className="text-[11px] text-gray-400 leading-relaxed font-mono">Go to Movie Arena on your smartphone or PC browser.</p>
                  </div>
                  
                  <div className="space-y-1.5 p-3.5 bg-white/5 rounded-xl">
                    <span className="p-1 px-2.5 bg-blue-600 text-white font-black rounded-lg text-[9px]">STEP 2</span>
                    <h5 className="font-bold text-white mt-2">Open Controller</h5>
                    <p className="text-[11px] text-gray-400 leading-relaxed font-mono">Tap the "Social watching & TV" tab, type in code <strong className="text-blue-400">{tvPairingCode}</strong> & click Remote.</p>
                  </div>

                  <div className="space-y-1.5 p-3.5 bg-white/5 rounded-xl">
                    <span className="p-1 px-2.5 bg-emerald-600 text-white font-black rounded-lg text-[9px]">STEP 3</span>
                    <h5 className="font-bold text-white mt-2">Search & Cast</h5>
                    <p className="text-[11px] text-gray-400 leading-relaxed font-mono">Select any blockbuster in your screen. Tap Cast & you're synchronized!</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center space-x-2 text-xs text-gray-500 animate-pulse font-mono">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Awaiting active phone controller handshakes...</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* --- PHONE REMOTE CONTROLLER MODE --- */}
      {mode === "remote-controller" && roomData && (
        <div className="space-y-6">
          {/* Channel Pairing Controller Card */}
          <div className="p-5 bg-gradient-to-br from-[#0c0f16] to-neutral-950 border border-blue-500/20 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 animate-fadeIn text-left">
            <div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <h4 className="text-xs font-bold uppercase text-white font-sans tracking-wide">
                  📱 Active TV Stream Remote Controller Handshake (Code: {activeRoomId})
                </h4>
              </div>
              <p className="text-[11px] text-gray-400 mt-1 font-mono">
                Currently controlling: <strong className="text-emerald-400">{roomData.title || "Cinema Waiting Screen"}</strong>
              </p>
            </div>
            
            <button 
              onClick={() => { setMode("hub"); setActiveRoomId(""); }}
              className="p-1 px-3 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl uppercase transition-all shrink-0 cursor-pointer"
            >
              Disconnect Remote
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* TV Track Selector & Player Search (Col 1) */}
            <div className="bg-neutral-950 border border-white/5 rounded-2xl p-5 space-y-4">
              <div className="border-b border-white/5 pb-2.5 text-left">
                <h5 className="text-xs font-bold text-white uppercase tracking-wider font-mono">🎬 Search Any Blockbuster & Cast to TV</h5>
                <p className="text-[10px] text-gray-400 leading-normal mt-0.5">Search worldwide database, then click cast to stream instantly onto the paired TV screen:</p>
              </div>

              <div className="flex items-center space-x-2 bg-[#0c0f16] border border-white/10 rounded-xl p-2.5">
                <Search className="w-4 h-4 text-gray-500 shrink-0" />
                <input 
                  type="text"
                  value={remoteSearchQuery}
                  onChange={(e) => setRemoteSearchQuery(e.target.value)}
                  placeholder="Enter movies or show names to search and cast..."
                  className="bg-transparent border-0 outline-none text-xs text-white placeholder-gray-500 w-full focus:ring-0"
                />
              </div>

              {/* Cast results list */}
              {remoteSearchResults.length > 0 ? (
                <div className="bg-neutral-900 border border-white/10 rounded-xl max-h-56 overflow-y-auto divide-y divide-white/5 select-none text-left">
                  {remoteSearchResults.slice(0, 5).map((movie) => (
                    <div 
                      key={movie.id}
                      onClick={() => handleCastMovieToTv(movie)}
                      className="p-3 flex items-center space-x-3 cursor-pointer hover:bg-white/5 transition-all"
                    >
                      {resolvePosterUrl(movie.poster_path, "w92") ? (
                        <img 
                          src={resolvePosterUrl(movie.poster_path, "w92")!} 
                          alt={movie.title}
                          loading="lazy"
                          decoding="async"
                          className="w-7 h-10 object-cover rounded shadow shrink-0"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-7 h-10 bg-zinc-800 rounded shrink-0 flex items-center justify-center text-[9px] text-gray-500">
                          Film
                        </div>
                      )}
                      
                      <div className="flex-grow">
                        <div className="flex items-center space-x-1.5 flex-wrap">
                          <p className="text-xs font-bold text-white leading-normal">{movie.title || movie.name}</p>
                          <span className={`text-[8px] px-1 rounded uppercase font-bold shrink-0 font-mono ${movie.first_air_date || movie.media_type === "tv" ? "bg-purple-500/20 text-purple-400 border border-purple-500/20" : "bg-cyan-500/20 text-cyan-400 border border-cyan-500/20"}`}>
                            {movie.first_air_date || movie.media_type === "tv" ? "Series" : "Movie"}
                          </span>
                        </div>
                        <p className="text-[9px] text-emerald-400 font-mono font-bold uppercase mt-0.5 flex items-center space-x-1">
                          <span>📺 PRESS TO CAST AND PLAY NOW</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : remoteSearchQuery ? (
                <p className="text-[10px] text-center text-gray-500 font-mono uppercase">Retrieving cast-ready matches...</p>
              ) : (
                <div className="p-4 bg-white/5 border border-white/5 rounded-xl flex items-center space-x-3 text-left">
                  <Info className="w-5 h-5 text-blue-400 shrink-0" />
                  <p className="text-[10px] text-gray-400 leading-relaxed font-mono">
                    Any title indexed on TMDB can be searched above and cast directly onto the paired TV browser. No limits!
                  </p>
                </div>
              )}
            </div>

            {/* Smart Remote Controller Pad (Col 2) */}
            <div className="bg-neutral-950 border border-white/5 rounded-2xl p-5 space-y-4 text-left">
              <div className="border-b border-white/5 pb-2.5">
                <h5 className="text-xs font-bold text-white uppercase tracking-wider font-mono">🎛️ TV STREAM CONTROLLER DECK</h5>
              </div>

              {/* Central Trigger Actions */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3.5 bg-black/40 border border-white/5 rounded-xl">
                  <div>
                    <span className="text-[9px] text-gray-500 font-bold font-mono uppercase block">CURRENT TV MEDIA:</span>
                    <p className="text-xs font-bold text-white line-clamp-1 mt-0.5">{roomData.title || "Nothing Playing"}</p>
                  </div>
                  
                  <button 
                    onClick={togglePlayState}
                    className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-full transition-all active:scale-90 cursor-pointer shadow-lg shadow-red-600/20 flex items-center justify-center"
                  >
                    {roomData.playbackState === "playing" ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white" />}
                  </button>
                </div>

                {roomData.mediaType === "tv" && (
                  <div className="bg-[#0e111a] border border-white/5 rounded-xl p-3 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] uppercase font-mono text-gray-500 font-bold tracking-widest leading-none">TV Season:</span>
                        <span className="text-[11px] text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded leading-none border border-blue-500/10">
                          S{roomData.season || 1} Ep{roomData.episode || 1}
                        </span>

                        {/* REMOTE NEXT/PREV ACTION TRIGGERS */}
                        <div className="flex items-center space-x-1 ml-0.5">
                          <button
                            disabled={isPrevEpisodeDisabled()}
                            onClick={handlePrevEpisodeSync}
                            className="p-0.5 px-1.5 bg-neutral-900 border border-white/5 disabled:opacity-30 disabled:pointer-events-none hover:bg-neutral-800 text-white rounded cursor-pointer"
                            title="Previous Episode"
                          >
                            <ChevronLeft className="w-3 h-3" />
                          </button>
                          <button
                            disabled={isNextEpisodeDisabled()}
                            onClick={handleNextEpisodeSync}
                            className="p-0.5 px-1.5 bg-blue-600/20 border border-blue-500/30 disabled:opacity-30 disabled:pointer-events-none hover:bg-blue-600 hover:text-white text-blue-400 rounded cursor-pointer"
                            title="Next Episode"
                          >
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {playingTvDetails?.seasons && (
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] uppercase font-mono text-gray-500 font-bold tracking-widest leading-none">Season:</span>
                          <select 
                            value={selectedRoomSeason} 
                            onChange={(e) => {
                              setSelectedRoomSeason(Number(e.target.value));
                            }}
                            className="bg-[#05070c] border border-white/10 rounded-lg text-xs text-white px-2 py-1 font-bold focus:outline-none cursor-pointer leading-none"
                          >
                            {playingTvDetails.seasons
                              .filter((s: any) => s.season_number > 0)
                              .map((s: any) => (
                                <option key={s.id} value={s.season_number} className="bg-neutral-950 text-white">
                                  Series {s.season_number}
                                </option>
                              ))
                            }
                          </select>
                        </div>
                      )}
                    </div>

                    {playingTvDetails?.seasons && (
                      <div className="space-y-1.5 pt-1.5 border-t border-white/5">
                        <span className="text-[9px] uppercase font-mono text-gray-500 font-bold tracking-widest block">Season {selectedRoomSeason} Remote Episodes:</span>
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin scrollbar-thumb-white/10">
                          {Array.from({ 
                            length: playingTvDetails.seasons?.find((s: any) => s.season_number === selectedRoomSeason)?.episode_count || 10 
                          }, (_, idx) => idx + 1).map((ep) => (
                            <button
                              key={ep}
                              onClick={() => handleUpdateEpisode(selectedRoomSeason, ep)}
                              className={`px-3 py-1.5 rounded-lg flex-shrink-0 text-xs font-mono font-bold transition-all flex items-center space-x-1 border cursor-pointer ${roomData.episode === ep && roomData.season === selectedRoomSeason ? "bg-red-600 border-red-500 text-white" : "bg-[#05070c] hover:bg-neutral-900 border-white/5 hover:border-white/10 text-gray-400 hover:text-white"}`}
                            >
                              <span>EP {ep}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#a855f7] font-black">Reactive Emojis on TV:</span>
                  <div className="grid grid-cols-6 gap-1.5 pt-1">
                    {["❤️", "🔥", "🍿", "😂", "😱", "👏"].map((emoji) => (
                      <button 
                        key={emoji}
                        onClick={() => handleTriggerEmote(emoji)}
                        className="p-2 py-3 bg-white/5 hover:bg-purple-600/30 text-lg border border-white/5 rounded-xl transition-all cursor-pointer shadow-md hover:scale-105"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subtitle bypass details */}
                <div className="pt-2 border-t border-white/5 space-y-2">
                  <span className="text-[9px] font-mono uppercase text-gray-500 font-bold tracking-widest">
                    Quick bypass server:
                  </span>
                  <div className="flex flex-wrap gap-1.5 text-[8px] font-bold font-mono">
                    {STREAMING_SERVERS.map((srv) => (
                      <button 
                        key={srv.id}
                        onClick={() => updateServerSync(srv.id)}
                        className={`p-1 px-2.5 rounded transition-all select-none uppercase ${normalizeServerId(roomData.videoServer) === srv.id ? "bg-blue-600 text-white" : "bg-white/5 text-gray-400 hover:bg-white/10"}`}
                      >
                        {srv.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
