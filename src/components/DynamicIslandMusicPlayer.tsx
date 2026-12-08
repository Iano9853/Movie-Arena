import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  VolumeX, 
  Music, 
  Sparkles, 
  ListMusic, 
  Plus, 
  ChevronDown, 
  ChevronUp, 
  Repeat, 
  Shuffle, 
  X,
  Volume1,
  Mic2,
  RotateCcw,
  Film
} from "lucide-react";
import { CinemaTrack, INITIAL_CINEMA_TRACKS, LyricLine } from "../data/cinemaMusicTracks";
import { safeGetStorage, safeSetStorage, safeGetStorageArray, sanitizeExternalUrl } from "../lib/safeWeb";

interface DynamicIslandMusicPlayerProps {
  isMovieStreaming?: boolean;
  onCustomSongAdd?: (track: CinemaTrack) => void;
  isLoggedIn?: boolean;
  userProfile?: any;
}

export default function DynamicIslandMusicPlayer({ 
  isMovieStreaming = false,
  onCustomSongAdd,
  isLoggedIn = false,
  userProfile
}: DynamicIslandMusicPlayerProps) {
  // Persistence for user dismissing the top disc/island player
  const [isDiscDismissed, setIsDiscDismissed] = useState<boolean>(() => {
    return safeGetStorage("arena_disc_dismissed") === "true";
  });

  // Listen to custom event when user clicks the Server Switcher compact music dock to reopen
  useEffect(() => {
    const handleReopen = () => {
      setIsDiscDismissed(false);
      safeSetStorage("arena_disc_dismissed", "false");
    };
    window.addEventListener("arena-reopen-music-disc", handleReopen);
    window.addEventListener("jmh-reopen-music-disc", handleReopen);
    return () => {
      window.removeEventListener("arena-reopen-music-disc", handleReopen);
      window.removeEventListener("jmh-reopen-music-disc", handleReopen);
    };
  }, []);

  const handleDismissDisc = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {}
    }
    setIsPlaying(false);
    setAutoplayBlocked(false);
    setIsExpanded(false);
    setIsDiscDismissed(true);
    safeSetStorage("arena_disc_dismissed", "true");
    // Dispatch event to inform server dock or any listener
    window.dispatchEvent(new CustomEvent("arena-music-disc-dismissed-state", { detail: { dismissed: true } }));
  };

  const handleRestoreDisc = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setIsDiscDismissed(false);
    safeSetStorage("arena_disc_dismissed", "false");
    window.dispatchEvent(new CustomEvent("arena-music-disc-dismissed-state", { detail: { dismissed: false } }));
  };
  // Playlist State - Always ensures Official Anthem is present as #1
  const [playlist, setPlaylist] = useState<CinemaTrack[]>(() => {
    const primary = safeGetStorageArray<CinemaTrack>("arena_custom_playlist", (t) => Boolean(t && typeof t === "object"));
    const parsed = primary.length > 0
      ? primary
      : safeGetStorageArray<CinemaTrack>("jmh_custom_playlist", (t) => Boolean(t && typeof t === "object"));
    if (parsed.length > 0) {
      const safeTracks = parsed
        .map((t) => {
          if (t.id === "track-official-anthem") {
            return { ...t, lyrics: INITIAL_CINEMA_TRACKS[0].lyrics, url: INITIAL_CINEMA_TRACKS[0].url };
          }
          const safeUrl = sanitizeExternalUrl(t.url, { allowRelative: true });
          const safeCover = sanitizeExternalUrl(t.coverArt, { allowRelative: true }) || INITIAL_CINEMA_TRACKS[0].coverArt;
          return safeUrl ? { ...t, url: safeUrl, coverArt: safeCover } : null;
        })
        .filter((t): t is CinemaTrack => Boolean(t));

      if (safeTracks.length > 0) {
        const hasAnthem = safeTracks.some(t => t.id === "track-official-anthem");
        return hasAnthem ? safeTracks : [INITIAL_CINEMA_TRACKS[0], ...safeTracks];
      }
    }
    return INITIAL_CINEMA_TRACKS;
  });

  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(() => {
    const saved = safeGetStorage("arena_active_track_idx") || safeGetStorage("jmh_active_track_idx");
    if (saved !== null) {
      const idx = parseInt(saved, 10);
      return isNaN(idx) ? 0 : idx;
    }
    return 0;
  });

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [activeViewMode, setActiveViewMode] = useState<"player" | "lyrics" | "tracklist">("player");
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(() => {
    const saved = safeGetStorage("arena_music_volume") || safeGetStorage("jmh_music_volume");
    const parsed = saved !== null ? parseFloat(saved) : 0.8;
    return isNaN(parsed) ? 0.8 : parsed;
  });
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [repeatMode, setRepeatMode] = useState<"off" | "all" | "one">("all");
  const [autoPauseOnStream, setAutoPauseOnStream] = useState<boolean>(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);

  // Custom song form state
  const [newTitle, setNewTitle] = useState("");
  const [newArtist, setNewArtist] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newCover, setNewCover] = useState("");
  const [newTag, setNewTag] = useState("Custom Track");

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lyricsContainerRef = useRef<HTMLDivElement | null>(null);
  const activeLyricRef = useRef<HTMLDivElement | null>(null);

  const currentTrack: CinemaTrack = playlist[currentTrackIndex] || playlist[0] || INITIAL_CINEMA_TRACKS[0];

  // Active Lyric calculation for Spotify-style display
  const activeLyricIndex = React.useMemo(() => {
    if (!currentTrack.lyrics || currentTrack.lyrics.length === 0) return -1;
    for (let i = currentTrack.lyrics.length - 1; i >= 0; i--) {
      if (currentTime >= currentTrack.lyrics[i].time) {
        return i;
      }
    }
    return 0;
  }, [currentTime, currentTrack.lyrics]);

  const activeLyricLine = currentTrack.lyrics && activeLyricIndex >= 0 ? currentTrack.lyrics[activeLyricIndex] : null;

  // Auto-scroll lyrics container when active lyric changes
  useEffect(() => {
    if (activeViewMode === "lyrics" && activeLyricRef.current && lyricsContainerRef.current) {
      activeLyricRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  }, [activeLyricIndex, activeViewMode]);

  const [activeAudioSrc, setActiveAudioSrc] = useState<string>(() => currentTrack?.url || INITIAL_CINEMA_TRACKS[0].url);

  // Synchronous audio player helper that survives browser autoplay restrictions
  const playTrackSynchronously = (track: CinemaTrack, startTime: number = 0) => {
    const audio = audioRef.current;
    if (!audio) return;

    const streamUrl = track.url;
    setActiveAudioSrc(streamUrl);
    audio.src = streamUrl;
    audio.volume = isMuted ? 0 : volume;
    if (startTime > 0) {
      audio.currentTime = startTime;
    }

    setAutoplayBlocked(false);
    audio.play().then(() => {
      setIsPlaying(true);
      setAutoplayBlocked(false);
    }).catch((err) => {
      console.warn("[DynamicIsland] Direct play notice, trying stream proxy:", err);
      // Attempt proxy fallback if direct external stream is blocked
      const proxyUrl = `/api/audio/stream?url=${encodeURIComponent(track.url)}`;
      setActiveAudioSrc(proxyUrl);
      audio.src = proxyUrl;
      audio.play().then(() => {
        setIsPlaying(true);
        setAutoplayBlocked(false);
      }).catch((proxyErr) => {
        console.warn("[DynamicIsland] Autoplay token needed:", proxyErr);
        setAutoplayBlocked(true);
        setIsPlaying(false);
      });
    });
  };

  // Sync track when index changes
  useEffect(() => {
    if (currentTrack && currentTrack.url) {
      const audio = audioRef.current;
      if (audio) {
        audio.volume = isMuted ? 0 : volume;
        if (isPlaying) {
          playTrackSynchronously(currentTrack);
        } else {
          setActiveAudioSrc(currentTrack.url);
          audio.src = currentTrack.url;
        }
      }
    }
  }, [currentTrackIndex]);

  // Handle Volume & Mute
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
    safeSetStorage("arena_music_volume", volume.toString());
  }, [volume, isMuted]);

  // Handle Movie Stream Auto-pause
  useEffect(() => {
    if (isMovieStreaming && autoPauseOnStream && isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    }
  }, [isMovieStreaming, autoPauseOnStream]);

  // Active track index persistence
  useEffect(() => {
    safeSetStorage("arena_active_track_idx", currentTrackIndex.toString());
  }, [currentTrackIndex]);

  // Playback Control Handlers with synchronous user gesture preservation
  const togglePlay = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      setAutoplayBlocked(false);
      if (!audio.src || audio.src === "" || audio.src === window.location.href) {
        playTrackSynchronously(currentTrack, currentTime);
      } else {
        audio.play().then(() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        }).catch(() => {
          playTrackSynchronously(currentTrack, currentTime);
        });
      }
    }
  };

  const handleNextTrack = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setAutoplayBlocked(false);

    if (repeatMode === "one" && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
      return;
    }

    let nextIdx = 0;
    if (isShuffle) {
      nextIdx = Math.floor(Math.random() * playlist.length);
    } else {
      nextIdx = (currentTrackIndex + 1) % playlist.length;
    }
    setCurrentTrackIndex(nextIdx);
    const nextTrack = playlist[nextIdx] || playlist[0];
    playTrackSynchronously(nextTrack, 0);
  };

  const handlePrevTrack = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setAutoplayBlocked(false);

    if (currentTime > 3 && audioRef.current) {
      audioRef.current.currentTime = 0;
      return;
    }

    const prevIdx = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    setCurrentTrackIndex(prevIdx);
    const prevTrack = playlist[prevIdx] || playlist[0];
    playTrackSynchronously(prevTrack, 0);
  };

  const handleSelectTrack = (idx: number, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setCurrentTrackIndex(idx);
    const track = playlist[idx];
    if (track) {
      playTrackSynchronously(track, 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const seekTime = parseFloat(e.target.value);
    setCurrentTime(seekTime);
    if (audioRef.current) {
      audioRef.current.currentTime = seekTime;
    }
  };

  const jumpToLyricTime = (time: number) => {
    setCurrentTime(time);
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = time;
      if (!isPlaying) {
        audio.play().then(() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        }).catch(() => {});
      }
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Add custom song handler
  const handleAddNewSong = (e: React.FormEvent) => {
    e.preventDefault();
    const safeUrl = sanitizeExternalUrl(newUrl);
    if (!newTitle.trim() || !safeUrl) return;
    const safeCover = sanitizeExternalUrl(newCover) || "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop&q=80";

    const newSong: CinemaTrack = {
      id: `custom-track-${Date.now()}`,
      title: newTitle.trim(),
      artist: newArtist.trim() || "Movie Arena VIP Artist",
      url: safeUrl,
      coverArt: safeCover,
      genre: "Custom VIP Stream",
      tag: newTag.trim() || "VIP Playlist"
    };

    const updated = [newSong, ...playlist];
    setPlaylist(updated);
    safeSetStorage("arena_custom_playlist", JSON.stringify(updated));

    if (onCustomSongAdd) onCustomSongAdd(newSong);

    setCurrentTrackIndex(0);
    setShowAddModal(false);
    setNewTitle("");
    setNewArtist("");
    setNewUrl("");
    setNewCover("");
    playTrackSynchronously(newSong, 0);
  };

  const handleResetToOfficialSoundtrack = () => {
    setPlaylist(INITIAL_CINEMA_TRACKS);
    safeSetStorage("arena_custom_playlist", JSON.stringify(INITIAL_CINEMA_TRACKS));
    setCurrentTrackIndex(0);
    playTrackSynchronously(INITIAL_CINEMA_TRACKS[0], 0);
  };

  // State to toggle mini disc vs expanded pill below name
  const [isDiscPillExpanded, setIsDiscPillExpanded] = useState<boolean>(true);

  return (
    <>
      {/* 🏝️ MODE A: SIGNED OUT -> TOP DYNAMIC ISLAND */}
      {!isLoggedIn && !isDiscDismissed && (
        <div 
          id="arena-dynamic-island"
          className="fixed top-2.5 sm:top-3.5 left-1/2 -translate-x-1/2 z-[9999] pointer-events-auto select-none"
        >
          <motion.div
            layout
            initial={{ y: -30, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            onClick={() => {
              if (!isExpanded) setIsExpanded(true);
            }}
            className="relative overflow-hidden cursor-pointer transition-all duration-300 rounded-[28px] sm:rounded-[32px] bg-[#07090e]/95 border border-amber-500/35 ring-1 ring-white/10 shadow-[0_12px_45px_rgba(0,0,0,0.85)] w-[90vw] sm:w-[380px] md:w-[420px] py-2 px-3 sm:px-3.5"
          >
            {/* Subtle Ambient Radial Glow */}
            <div className="absolute -top-10 -right-10 w-36 h-36 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />

            {/* Compact Island Pill View */}
            <div className="flex items-center justify-between gap-2 sm:gap-3">
              {/* Left: Spinning 3D Vinyl & Hub Badge */}
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <div className="relative flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-amber-500/40 shadow-inner bg-black flex items-center justify-center">
                  <img
                    src={currentTrack.coverArt}
                    alt={currentTrack.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/movie_arena_logo.png"; }}
                    className={`w-full h-full object-cover rounded-full ${
                      isPlaying ? "animate-spin" : ""
                    }`}
                    style={{ animationDuration: "6s" }}
                  />
                  {/* Center vinyl pin */}
                  <div className="absolute w-2.5 h-2.5 rounded-full bg-zinc-950 border border-amber-400/80 shadow" />
                </div>

                {/* Song & Live Lyric Subtitle Ticker */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-black uppercase tracking-wider text-amber-400 font-mono bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 truncate">
                      🍿 ARENA 3D
                    </span>
                    {activeLyricLine && isPlaying && (
                      <span className="text-[9px] font-mono text-amber-300 font-bold bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 flex items-center gap-1">
                        <Mic2 className="w-2.5 h-2.5 text-amber-400" />
                        <span>LYRICS</span>
                      </span>
                    )}
                    {autoplayBlocked && (
                      <span className="text-[9px] text-amber-300 animate-pulse font-bold">
                        Tap play ♫
                      </span>
                    )}
                  </div>
                  
                  {/* Title or Active Lyric Ticker */}
                  {activeLyricLine && isPlaying ? (
                    <motion.p 
                      key={activeLyricLine.text}
                      initial={{ opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs font-bold text-amber-300 truncate leading-tight mt-0.5 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                    >
                      ♫ {activeLyricLine.text}
                    </motion.p>
                  ) : (
                    <p className="text-xs font-bold text-white truncate leading-tight mt-0.5">
                      {currentTrack.title}
                    </p>
                  )}

                  <p className="text-[10px] text-zinc-400 truncate">
                    {currentTrack.artist}
                  </p>
                </div>
              </div>

              {/* Center Right: Animated Audio Equalizer Waveform */}
              <div className="flex items-end gap-0.5 sm:gap-1 h-4 px-1 flex-shrink-0">
                {[40, 90, 60, 100, 75, 45, 85].map((height, i) => (
                  <span
                    key={i}
                    className={`w-0.5 sm:w-1 rounded-full bg-gradient-to-t from-amber-400 to-amber-400 transition-all duration-200 ${
                      isPlaying ? "animate-pulse" : "opacity-30"
                    }`}
                    style={{
                      height: isPlaying ? `${Math.max(20, (height * (i % 2 === 0 ? 0.9 : 1.1)) % 100)}%` : "20%",
                      animationDelay: `${i * 0.15}s`,
                      animationDuration: "0.6s"
                    }}
                  />
                ))}
              </div>

              {/* Right: Quick Action Controls */}
              <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                <button
                  id="island-play-pause-btn"
                  type="button"
                  onClick={togglePlay}
                  className="w-8 h-8 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_12px_rgba(245,158,11,0.4)] cursor-pointer"
                  title={isPlaying ? "Pause Music" : "Play Music"}
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5 fill-black" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-black ml-0.5" />
                  )}
                </button>

                <button
                  id="island-next-track-btn"
                  type="button"
                  onClick={handleNextTrack}
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                  title="Next Song"
                >
                  <SkipForward className="w-3 h-3" />
                </button>

                <button
                  id="island-expand-btn"
                  type="button"
                  onClick={() => setIsExpanded(true)}
                  className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-amber-300 flex items-center justify-center transition-all cursor-pointer"
                  title="Expand Soundstage"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {/* Dismiss X button */}
                <button
                  id="island-dismiss-btn"
                  type="button"
                  onClick={handleDismissDisc}
                  className="w-7 h-7 rounded-full bg-white/5 hover:bg-red-500/20 text-zinc-400 hover:text-red-400 flex items-center justify-center transition-all cursor-pointer"
                  title="Hide Player"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* 💿 MODE B: SIGNED IN / LOGGED IN -> COMPACT FLOATING VINYL DISC ABOVE MOBILE DOCK */}
      {isLoggedIn && !isDiscDismissed && (
        <div 
          id="arena-rotating-track-disc"
          className="fixed bottom-20 md:bottom-5 right-3 sm:right-5 z-[60] pointer-events-auto select-none font-sans"
        >
          <motion.div
            layout
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="flex items-center gap-2 bg-[#0b0e16]/95 hover:bg-[#101421] border border-amber-500/35 hover:border-amber-400/60 p-1.5 pr-2.5 rounded-full shadow-[0_8px_28px_rgba(0,0,0,0.8)] ring-1 ring-white/10 transition-colors group"
          >
            {/* 3D Rotating Vinyl Record Disc */}
            <div 
              onClick={() => setIsExpanded(true)}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex-shrink-0 cursor-pointer group-hover:scale-105 transition-transform"
              title="Click to open full cinema soundstage & lyrics"
            >
              {/* Outer Vinyl Grooves Layer */}
              <div 
                className={`w-full h-full rounded-full border border-amber-500/40 p-1 shadow-lg bg-[radial-gradient(circle_at_center,#1a1a1a_0%,#000000_65%,#111111_85%,#222222_100%)] flex items-center justify-center relative overflow-hidden ${
                  isPlaying ? "animate-spin" : ""
                }`}
                style={{ animationDuration: "5s" }}
              >
                {/* Vinyl Grooves Rings */}
                <div className="absolute inset-1 rounded-full border border-white/5 pointer-events-none" />
                <div className="absolute inset-2 rounded-full border border-white/10 pointer-events-none" />
                <div className="absolute inset-3 rounded-full border border-amber-500/20 pointer-events-none" />

                {/* Center Album Label */}
                <img
                  src={currentTrack.coverArt}
                  alt={currentTrack.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/movie_arena_logo.png"; }}
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full object-cover border border-amber-400/80 shadow"
                />

                {/* Spindle hole */}
                <div className="absolute w-1.5 h-1.5 rounded-full bg-black border border-amber-300 shadow" />
              </div>

              {/* Tonearm Stylus Indicator */}
              <div 
                className={`absolute -top-1 -right-0.5 w-3 h-3 transition-transform duration-300 pointer-events-none ${
                  isPlaying ? "rotate-12 translate-x-0" : "-rotate-45 translate-x-1"
                }`}
              >
                <div className="w-0.5 h-3 bg-gradient-to-b from-amber-400 to-zinc-400 rounded-full shadow-sm" />
                <div className="w-1.5 h-1 bg-amber-300 rounded-xs -mt-0.5 shadow" />
              </div>

              {/* Pulse Aura when playing */}
              {isPlaying && (
                <div className="absolute -inset-0.5 rounded-full border border-amber-400/40 animate-ping pointer-events-none" />
              )}
            </div>

            {/* Companion Track Details & Action Capsule */}
            <div className="flex items-center gap-2 min-w-0 max-w-[170px] sm:max-w-[220px]">
              <div 
                onClick={() => setIsExpanded(true)}
                className="min-w-0 flex-1 cursor-pointer"
                title={`${currentTrack.title} - ${currentTrack.artist} (Click to open soundstage)`}
              >
                <div className="flex items-center gap-1">
                  <span className="text-[8px] font-mono font-black text-amber-400 bg-amber-500/15 px-1 py-0.2 rounded border border-amber-500/30 truncate">
                    DISC
                  </span>
                  {activeLyricLine && isPlaying ? (
                    <span className="text-[8px] font-mono text-amber-300 font-bold truncate">
                      ♫ {activeLyricLine.text}
                    </span>
                  ) : (
                    <span className="text-[8px] font-mono text-zinc-400 truncate">
                      {userProfile?.fullName ? `${userProfile.fullName.split(" ")[0]}'s Audio` : "VIP Cinema Audio"}
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-bold text-white truncate leading-tight mt-0.5 hover:text-amber-300 transition-colors">
                  {currentTrack.title}
                </p>
              </div>

              {/* Mini Waveform & Controls */}
              <div className="flex items-center gap-1 shrink-0">
                {/* Mini Equalizer */}
                <div 
                  onClick={() => setIsExpanded(true)}
                  className="flex items-end gap-0.5 h-3.5 px-0.5 cursor-pointer"
                  title="Equalizer active"
                >
                  {[35, 80, 55, 100, 65].map((bar, i) => (
                    <span
                      key={i}
                      className={`w-0.5 rounded-full bg-gradient-to-t from-amber-400 to-amber-400 transition-all duration-150 ${
                        isPlaying ? "opacity-100 animate-pulse" : "opacity-30"
                      }`}
                      style={{
                        height: isPlaying ? `${Math.max(25, (bar * ((i + 1) % 2 === 0 ? 1.1 : 0.8)) % 100)}%` : "20%",
                        animationDelay: `${i * 0.12}s`
                      }}
                    />
                  ))}
                </div>

                {/* Play / Pause Toggle */}
                <button
                  id="track-disc-play-pause-btn"
                  type="button"
                  onClick={togglePlay}
                  className="w-6 h-6 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-black flex items-center justify-center hover:scale-110 active:scale-90 transition-all shadow-md shadow-amber-500/30 cursor-pointer"
                  title={isPlaying ? "Pause Track" : "Play Track"}
                >
                  {isPlaying ? (
                    <Pause className="w-2.5 h-2.5 fill-black" />
                  ) : (
                    <Play className="w-2.5 h-2.5 fill-black ml-0.5" />
                  )}
                </button>

                {/* Next Track Button */}
                <button
                  id="track-disc-next-btn"
                  type="button"
                  onClick={handleNextTrack}
                  className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                  title="Next Track"
                >
                  <SkipForward className="w-2.5 h-2.5" />
                </button>

                {/* Expand Full Soundstage */}
                <button
                  id="track-disc-expand-modal-btn"
                  type="button"
                  onClick={() => setIsExpanded(true)}
                  className="w-5 h-5 rounded-full bg-white/5 hover:bg-amber-500/20 text-zinc-400 hover:text-amber-400 flex items-center justify-center transition-all cursor-pointer"
                  title="Open Full Soundstage & Lyrics"
                >
                  <ChevronDown className="w-3 h-3" />
                </button>

                {/* Dismiss X button */}
                <button
                  id="track-disc-dismiss-btn"
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleDismissDisc(e);
                  }}
                  aria-label="Close music player"
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-red-500/30 text-zinc-300 hover:text-red-300 flex items-center justify-center transition-colors cursor-pointer touch-manipulation"
                  title="Dismiss Track Disc"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* 🎭 HIGH-FIDELITY SOUNDSTAGE CINEMA AUDIO MODAL (Opens on click in both modes) */}
      <AnimatePresence>
        {isExpanded && (
          <div 
            className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md overflow-y-auto overscroll-contain"
            onClick={() => setIsExpanded(false)}
          >
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[500px] max-h-[90dvh] overflow-y-auto my-auto bg-[#07090e]/98 backdrop-blur-2xl border border-amber-500/40 rounded-3xl p-4 sm:p-6 shadow-[0_25px_70px_rgba(0,0,0,0.95),0_0_35px_rgba(245,158,11,0.2)] ring-1 ring-white/15 space-y-3.5 relative"
            >
              {/* Subtle Ambient Radial Glow */}
              <div className="absolute -top-12 -right-12 w-44 h-44 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-44 h-44 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

              {/* Modal Header Bar */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="p-2 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase tracking-wider font-display flex items-center gap-2">
                      <span>Movie Arena Soundstage</span>
                      <span className="text-[9px] font-mono text-amber-400 font-normal bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                        DOLBY 3D
                      </span>
                    </h4>
                    <p className="text-[10px] text-zinc-400 font-mono">
                      {isLoggedIn ? "🎧 VIP Track Disc Soundstage" : "🏝️ Dynamic Island Cinema Audio"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* View Mode Switcher Pills */}
                  <div className="flex items-center p-0.5 bg-black/60 border border-white/10 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setActiveViewMode("player")}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                        activeViewMode === "player"
                          ? "bg-amber-500 text-black shadow-sm"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      Player
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveViewMode("lyrics")}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                        activeViewMode === "lyrics"
                          ? "bg-amber-500 text-black shadow-sm"
                          : "text-zinc-400 hover:text-white"
                      }`}
                      title="Spotify-style Synchronized Lyrics"
                    >
                      <Mic2 className="w-3 h-3" />
                      <span>Lyrics</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveViewMode("tracklist")}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
                        activeViewMode === "tracklist"
                          ? "bg-amber-500 text-black shadow-sm"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      <ListMusic className="w-3 h-3" />
                      <span>Tracks</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAddModal(true)}
                    className="p-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs flex items-center gap-1 transition-all cursor-pointer"
                    title="Insert Custom Song URL"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleDismissDisc}
                    className="px-2.5 py-1.5 rounded-xl bg-red-500/15 hover:bg-red-500/30 border border-red-500/30 text-red-300 hover:text-white text-[10px] font-bold transition-all cursor-pointer"
                    title="Stop Music & Close Player"
                  >
                    Stop &amp; Hide
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsExpanded(false)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-400 hover:text-white transition-all cursor-pointer"
                    title="Minimize Soundstage"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* ================= VIEW 1: SPOTIFY-STYLE REAL-TIME SYNCHRONIZED LYRICS ================= */}
              {activeViewMode === "lyrics" ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <Mic2 className="w-4 h-4 text-amber-400 animate-pulse" />
                      <span className="text-xs font-black text-white uppercase tracking-wider">
                        Synchronized Cinema Lyrics
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400">
                      Tap any line to jump ♫
                    </span>
                  </div>

                  {currentTrack.lyrics && currentTrack.lyrics.length > 0 ? (
                    <div 
                      ref={lyricsContainerRef}
                      className="h-64 sm:h-72 overflow-y-auto space-y-3.5 p-3 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-md custom-scrollbar relative"
                    >
                      {currentTrack.lyrics.map((line, idx) => {
                        const isActive = idx === activeLyricIndex;
                        const isPast = idx < activeLyricIndex;

                        return (
                          <div
                            key={idx}
                            ref={isActive ? activeLyricRef : null}
                            onClick={() => jumpToLyricTime(line.time)}
                            className={`group cursor-pointer transition-all duration-300 rounded-xl p-2.5 relative ${
                              isActive
                                ? "bg-gradient-to-r from-amber-500/25 via-amber-500/20 to-amber-500/20 border border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.25)] scale-[1.02]"
                                : isPast
                                ? "opacity-40 hover:opacity-80 hover:bg-white/5"
                                : "opacity-75 hover:opacity-100 hover:bg-white/5"
                            }`}
                          >
                            {/* Section Header if available */}
                            {line.section && (
                              <div className="flex items-center gap-1.5 mb-1">
                                <span className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                                  isActive 
                                    ? "bg-amber-400 text-black font-black" 
                                    : "bg-white/10 text-zinc-400"
                                }`}>
                                  {line.section}
                                </span>
                              </div>
                            )}

                            {/* Main Lyric Text */}
                            <p className={`font-sans tracking-wide leading-relaxed transition-all ${
                              isActive
                                ? "text-base sm:text-lg font-black text-amber-300 drop-shadow-[0_0_12px_rgba(245,158,11,0.7)]"
                                : isPast
                                ? "text-xs sm:text-sm font-medium text-zinc-500"
                                : "text-xs sm:text-sm font-semibold text-zinc-200"
                            }`}>
                              {line.text}
                            </p>

                            {/* Time badge on hover */}
                            <span className="absolute right-2.5 top-2.5 text-[9px] font-mono text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 px-1.5 py-0.5 rounded border border-white/10">
                              {formatTime(line.time)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="h-48 flex flex-col items-center justify-center text-center p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                      <Music className="w-8 h-8 text-zinc-500" />
                      <p className="text-xs text-zinc-400">
                        No synchronized lyrics available for this track yet.
                      </p>
                      <button
                        type="button"
                        onClick={handleResetToOfficialSoundtrack}
                        className="text-xs text-amber-400 hover:text-amber-300 underline font-bold cursor-pointer"
                      >
                        Switch to Official Anthem with Lyrics
                      </button>
                    </div>
                  )}
                </div>
              ) : activeViewMode === "tracklist" ? (
                /* ================= VIEW 2: TRACKLIST QUEUE ================= */
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold text-zinc-400 px-1">
                    <span>Playlist queue ({playlist.length})</span>
                    <button
                      type="button"
                      onClick={handleResetToOfficialSoundtrack}
                      className="text-[10px] text-amber-400 hover:underline flex items-center gap-1 font-mono cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset to Official</span>
                    </button>
                  </div>

                  <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar">
                    {playlist.map((track, idx) => {
                      const isSelected = idx === currentTrackIndex;
                      return (
                        <div
                          key={track.id || idx}
                          onClick={(e) => handleSelectTrack(idx, e)}
                          className={`flex items-center justify-between p-2.5 rounded-xl text-xs transition-all cursor-pointer ${
                            isSelected
                              ? "bg-amber-500/20 border border-amber-500/40 text-white font-bold shadow-md"
                              : "bg-white/5 hover:bg-white/10 text-zinc-300"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-5 text-center font-mono text-[10px] text-zinc-500">
                              {isSelected ? "♫" : `${idx + 1}`}
                            </span>
                            <img
                              src={track.coverArt}
                              alt=""
                              referrerPolicy="no-referrer"
                              onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/movie_arena_logo.png"; }}
                              className="w-7 h-7 rounded-lg object-cover flex-shrink-0 border border-white/10"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold leading-tight flex items-center gap-1">
                                <span>{track.title}</span>
                                {track.lyrics && (
                                  <Mic2 className="w-3 h-3 text-amber-400 shrink-0" />
                                )}
                              </p>
                              <p className="text-[10px] text-zinc-400 truncate">
                                {track.artist}
                              </p>
                            </div>
                          </div>

                          <span className="text-[9px] font-mono text-amber-400 font-bold bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 flex-shrink-0 ml-2">
                            {track.tag || "TRACK"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* ================= VIEW 3: MAIN SOUNDSTAGE PLAYER ================= */
                <div className="space-y-3">
                  {/* Track Presentation Row */}
                  <div className="flex items-center gap-3.5">
                    {/* 3D Vinyl Album Artwork */}
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-xl flex-shrink-0 bg-black group">
                      <img
                        src={currentTrack.coverArt}
                        alt={currentTrack.title}
                        referrerPolicy="no-referrer"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/movie_arena_logo.png"; }}
                        className={`w-full h-full object-cover ${
                          isPlaying ? "scale-105" : "scale-100"
                        } transition-all duration-700`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                      
                      {/* Playing Vinyl Pulse Glow */}
                      {isPlaying && (
                        <div className="absolute inset-0 border-2 border-amber-400/80 rounded-2xl animate-pulse pointer-events-none" />
                      )}

                      <span className="absolute bottom-1 right-1 text-[8px] font-mono font-black text-amber-300 bg-black/80 px-1.5 py-0.5 rounded border border-amber-500/30">
                        {currentTrack.tag || "CINEMA"}
                      </span>
                    </div>

                    {/* Track Details & Spectrum */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-amber-400/90 uppercase tracking-widest font-mono">
                          {currentTrack.genre || "Soundtrack"}
                        </span>
                        <span className="text-[10px] text-zinc-400 font-mono">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-black text-white truncate font-display">
                        {currentTrack.title}
                      </h3>
                      <p className="text-xs text-zinc-400 truncate">
                        {currentTrack.artist}
                      </p>

                      {/* Live Lyric Snippet in Main Player */}
                      {activeLyricLine && (
                        <div 
                          onClick={() => setActiveViewMode("lyrics")}
                          className="pt-0.5 flex items-center gap-1.5 text-xs text-amber-300 font-bold truncate cursor-pointer hover:underline"
                        >
                          <Mic2 className="w-3 h-3 text-amber-400 shrink-0 animate-pulse" />
                          <span className="truncate">"{activeLyricLine.text}"</span>
                        </div>
                      )}

                      {/* Multi-frequency Equalizer Bars */}
                      <div className="flex items-end gap-1 h-3 pt-1">
                        {[35, 80, 50, 95, 70, 40, 85, 60, 90, 45, 75, 100, 65, 30].map((bar, i) => (
                          <span
                            key={i}
                            className={`flex-1 rounded-full bg-gradient-to-t from-amber-500 via-amber-400 to-amber-400 transition-all duration-150 ${
                              isPlaying ? "opacity-100" : "opacity-25"
                            }`}
                            style={{
                              height: isPlaying ? `${Math.max(15, (bar * ((i + 1) % 3 === 0 ? 1.1 : 0.85)) % 100)}%` : "15%",
                              animationDelay: `${i * 0.08}s`
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Progress Scrub Bar */}
              <div className="space-y-1">
                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-400 hover:accent-amber-300"
                />
              </div>

              {/* Playback Controls Row */}
              <div className="flex items-center justify-between pt-1">
                {/* Shuffle Mode */}
                <button
                  type="button"
                  onClick={() => setIsShuffle(prev => !prev)}
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    isShuffle 
                      ? "text-amber-400 bg-amber-500/20 border border-amber-500/40" 
                      : "text-zinc-400 hover:text-white"
                  }`}
                  title={isShuffle ? "Shuffle: ON" : "Shuffle: OFF"}
                >
                  <Shuffle className="w-4 h-4" />
                </button>

                {/* Previous Track */}
                <button
                  type="button"
                  onClick={handlePrevTrack}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-200 hover:text-white transition-all cursor-pointer active:scale-95"
                  title="Previous Song"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                {/* Big Center Play / Pause Button */}
                <button
                  id="expanded-play-btn"
                  type="button"
                  onClick={togglePlay}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-black flex items-center justify-center shadow-[0_0_25px_rgba(245,158,11,0.55)] hover:scale-105 active:scale-95 transition-all cursor-pointer font-bold"
                  title={isPlaying ? "Pause Music" : "Play Music"}
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 fill-black" />
                  ) : (
                    <Play className="w-5 h-5 fill-black ml-0.5" />
                  )}
                </button>

                {/* Next Track */}
                <button
                  type="button"
                  onClick={handleNextTrack}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-zinc-200 hover:text-white transition-all cursor-pointer active:scale-95"
                  title="Next Song"
                >
                  <SkipForward className="w-4 h-4" />
                </button>

                {/* Repeat Mode */}
                <button
                  type="button"
                  onClick={() => {
                    if (repeatMode === "off") setRepeatMode("all");
                    else if (repeatMode === "all") setRepeatMode("one");
                    else setRepeatMode("off");
                  }}
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    repeatMode !== "off" 
                      ? "text-amber-400 bg-amber-500/20 border border-amber-500/40" 
                      : "text-zinc-400 hover:text-white"
                  }`}
                  title={`Repeat: ${repeatMode.toUpperCase()}`}
                >
                  <Repeat className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom Volume & Auto-Pause Bar */}
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10 text-xs text-zinc-400">
                {/* Volume slider & mute */}
                <div className="flex items-center gap-2 flex-1 max-w-[180px]">
                  <button
                    type="button"
                    onClick={() => setIsMuted(prev => !prev)}
                    className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    title={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4 text-amber-400" />
                    ) : volume < 0.5 ? (
                      <Volume1 className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-amber-400" />
                    )}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      setVolume(parseFloat(e.target.value));
                      if (isMuted) setIsMuted(false);
                    }}
                    className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                </div>

                {/* Auto-pause toggle when movie starts */}
                <label className="flex items-center gap-1.5 cursor-pointer text-[10px] font-mono text-zinc-400 hover:text-zinc-200">
                  <input
                    type="checkbox"
                    checked={autoPauseOnStream}
                    onChange={(e) => setAutoPauseOnStream(e.target.checked)}
                    className="rounded bg-zinc-900 border-zinc-700 text-amber-500 focus:ring-0 cursor-pointer"
                  />
                  <span>Pause on Movie Play</span>
                </label>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 🎵 ADD CUSTOM SONG MODAL */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto overscroll-contain">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-md max-h-[90dvh] overflow-y-auto my-auto bg-zinc-950 border border-amber-500/40 rounded-3xl p-6 shadow-2xl space-y-4 relative"
            >
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <Music className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">Add Custom Cinema Track</h3>
                  <p className="text-xs text-zinc-400">Paste your audio stream / mp3 URL directly</p>
                </div>
              </div>

              <form onSubmit={handleAddNewSong} className="space-y-3 text-xs">
                <div>
                  <label className="block text-zinc-300 font-bold mb-1">Song Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. My Favorite Movie Theme"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-amber-400 placeholder:text-zinc-600"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-bold mb-1">Artist / DJ Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Hans Zimmer / DJ Afro"
                    value={newArtist}
                    onChange={(e) => setNewArtist(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-amber-400 placeholder:text-zinc-600"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-bold mb-1">Audio URL (.mp3, .aac, stream link) *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://example.com/song.mp3"
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-amber-400/40 placeholder:text-zinc-600 font-mono text-[11px]"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-bold mb-1">Album Art / Thumbnail URL (Optional)</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={newCover}
                    onChange={(e) => setNewCover(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-amber-400 placeholder:text-zinc-600 font-mono text-[11px]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-black hover:brightness-110 active:scale-95 transition-all shadow-lg cursor-pointer"
                  >
                    Add to Soundstage
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 🔊 Native HTML5 Audio Node for Dynamic Island Playback */}
      <audio
        ref={audioRef}
        id="arena-cinema-audio-node"
        src={activeAudioSrc}
        preload="auto"
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          setCurrentTime(a.currentTime);
          if (!isNaN(a.duration)) setDuration(a.duration);
        }}
        onLoadedMetadata={(e) => {
          const a = e.currentTarget;
          if (!isNaN(a.duration)) setDuration(a.duration);
        }}
        onPlay={() => {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        }}
        onPause={() => {
          setIsPlaying(false);
        }}
        onEnded={() => {
          handleNextTrack();
        }}
        onError={(e) => {
          console.warn("[Audio Node Warning]:", e);
          if (currentTrack?.url && !activeAudioSrc.startsWith("/api/audio/stream")) {
            const fallbackProxy = `/api/audio/stream?url=${encodeURIComponent(currentTrack.url)}`;
            setActiveAudioSrc(fallbackProxy);
            const audio = audioRef.current;
            if (audio) {
              audio.src = fallbackProxy;
              if (isPlaying) {
                audio.play().catch(() => {});
              }
            }
          }
        }}
      />
    </>
  );
}
