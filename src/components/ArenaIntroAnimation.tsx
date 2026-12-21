import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Volume2, VolumeX, SkipForward, Film } from "lucide-react";
import { safeGetStorage, safeSetStorage } from "../lib/safeWeb";
import {
  playArenaSignatureAura,
  unlockArenaSignatureAudio,
  type SignatureAuraHandle
} from "../utils/arenaSignatureAudio";
import { isSmartTvBrowser, isTvModeRequestedInUrl } from "../lib/smartTv";

interface ArenaIntroAnimationProps {
  onComplete: () => void;
  title?: string;
  autoPlaySound?: boolean;
}

export default function ArenaIntroAnimation({
  onComplete,
  title,
  autoPlaySound = true
}: ArenaIntroAnimationProps) {
  const isTvDevice = typeof window !== "undefined" && (isSmartTvBrowser() || isTvModeRequestedInUrl());
  // Cinematic 6.2s Movie Arena signature reveal synced to the Obsidian Monolith audio swell
  const [phase, setPhase] = useState<"reveal" | "dissolve">("reveal");
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    return safeGetStorage("arena_intro_muted") === "true";
  });

  const completedRef = useRef(false);
  const audioHandleRef = useRef<SignatureAuraHandle | null>(null);

  const handleFinish = (fadeAudio = false) => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (fadeAudio && audioHandleRef.current) {
      audioHandleRef.current.stop();
      audioHandleRef.current = null;
    }
    onComplete();
  };

  useEffect(() => {
    if (autoPlaySound && !isMuted) {
      audioHandleRef.current = playArenaSignatureAura({ muted: false });
    }

    // Dissolve smoothly at 5.45s while the hall reverb tail glides into the opening scene
    const dissolveTimer = window.setTimeout(() => {
      setPhase("dissolve");
    }, 5450);

    const finishTimer = window.setTimeout(() => {
      handleFinish(false);
    }, 6200);

    return () => {
      window.clearTimeout(dissolveTimer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    unlockArenaSignatureAudio();
    setIsMuted((prev) => {
      const next = !prev;
      safeSetStorage("arena_intro_muted", String(next));
      if (next) {
        audioHandleRef.current?.stop();
        audioHandleRef.current = null;
      } else {
        audioHandleRef.current = playArenaSignatureAura({ muted: false });
      }
      return next;
    });
  };

  return (
    <div
      onClick={() => handleFinish(true)}
      className={`fixed inset-0 z-[99999] bg-[#050508] flex items-center justify-center cursor-pointer select-none transition-opacity duration-500 ${
        phase === "dissolve" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Top Controls: Mute & Skip */}
      <div className="absolute top-6 right-6 z-30 flex items-center space-x-3 pointer-events-auto">
        <button
          type="button"
          onClick={toggleMute}
          className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white border border-white/10 transition-all cursor-pointer"
          title={isMuted ? "Unmute Intro Sound" : "Mute Intro Sound"}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleFinish(true);
          }}
          className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 text-xs font-mono flex items-center space-x-1.5 transition-all cursor-pointer"
          title="Skip Intro"
        >
          <span>Skip</span>
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Center Cinematic Presentation */}
      <div className="relative flex flex-col items-center justify-center text-center space-y-4 px-6 max-w-xl">
        {/* Skip heavy GPU blur-3xl animation on Smart TVs to keep playback silky-smooth */}
        {!isTvDevice && (
          <>
            <motion.div
              initial={{ scale: 0.65, opacity: 0.12 }}
              animate={{ scale: [0.65, 1.24, 1.02], opacity: [0.12, 0.58, 0.3] }}
              transition={{ duration: 1.5, times: [0, 0.35, 1], ease: "easeOut" }}
              className="absolute w-80 h-80 rounded-full bg-sky-500/20 blur-3xl pointer-events-none"
            />
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: [0.85, 1.65], opacity: [0.55, 0] }}
              transition={{ duration: 1.35, delay: 0.48, ease: "easeOut" }}
              className="absolute w-28 h-28 rounded-3xl border border-sky-400/45 pointer-events-none"
            />
          </>
        )}

        {/* Sculpted Movie Arena Emblem */}
        <motion.div
          initial={{ scale: 0.82, opacity: 0 }}
          animate={{ scale: [0.82, 1.07, 1], opacity: 1 }}
          transition={{ duration: 1.15, times: [0, 0.45, 1], ease: "easeOut" }}
          className="relative w-24 h-24 rounded-2xl bg-black/80 border border-sky-500/45 p-2.5 flex items-center justify-center shadow-2xl shadow-sky-500/20"
        >
          <img
            src="/movie_arena_icon.webp"
            alt="Movie Arena Logo"
            className="w-full h-full object-contain drop-shadow-[0_2px_14px_rgba(14,165,233,0.65)]"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Wordmark */}
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.22, ease: "easeOut" }}
          className="space-y-1"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display uppercase tracking-[0.2em] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
            MOVIE <span className="text-sky-400">ARENA</span>
          </h1>
          <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-zinc-400">
            ARENA PREMIERE PRESENTATION
          </p>
        </motion.div>

        {/* Optional Movie Title Banner */}
        {title && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs sm:text-sm font-semibold text-slate-200 max-w-md truncate"
          >
            <Film className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="truncate">{title}</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
