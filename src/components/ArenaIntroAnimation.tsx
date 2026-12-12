import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, VolumeX, SkipForward, Film, Sparkles } from "lucide-react";
import { safeGetStorage, safeSetStorage } from "../lib/safeWeb";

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
  // Fast, punchy, elegant 2.2s Hollywood studio signature (Warm gold on obsidian)
  const [phase, setPhase] = useState<"reveal" | "dissolve">("reveal");
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    return safeGetStorage("arena_intro_muted") === "true";
  });

  const completedRef = useRef(false);

  const handleFinish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  // 🎵 Soft, Warm Cinema Sting (Gentle, elegant 1.8s audio)
  const playStudioChime = () => {
    if (isMuted) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.exponentialRampToValueAtTime(0.2, now + 0.2);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
      masterGain.connect(ctx.destination);

      // Warm sub-bass note (50Hz)
      const subOsc = ctx.createOscillator();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(50, now);
      subOsc.frequency.exponentialRampToValueAtTime(40, now + 1.6);
      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.3, now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
      subOsc.connect(subGain);
      subGain.connect(masterGain);
      subOsc.start(now);
      subOsc.stop(now + 1.8);

      // Warm gold chime (C4, E4, G4)
      [261.63, 329.63, 392.00].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.04);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.01, now);
        g.gain.linearRampToValueAtTime(0.08, now + 0.15);
        g.gain.exponentialRampToValueAtTime(0.001, now + 1.7);
        osc.connect(g);
        g.connect(masterGain);
        osc.start(now + idx * 0.04);
        osc.stop(now + 1.8);
      });
    } catch (_) {}
  };

  useEffect(() => {
    if (autoPlaySound) {
      playStudioChime();
    }

    // Step to dissolve at 1.8s, finish at 2.2s
    const dissolveTimer = setTimeout(() => {
      setPhase("dissolve");
    }, 1800);

    const finishTimer = setTimeout(() => {
      handleFinish();
    }, 2200);

    return () => {
      clearTimeout(dissolveTimer);
      clearTimeout(finishTimer);
    };
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(prev => {
      const next = !prev;
      safeSetStorage("arena_intro_muted", String(next));
      return next;
    });
  };

  return (
    <div 
      onClick={handleFinish}
      className={`fixed inset-0 z-[99999] bg-[#050508] flex items-center justify-center cursor-pointer select-none transition-opacity duration-400 ${
        phase === "dissolve" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Top Controls: Mute & Skip */}
      <div className="absolute top-6 right-6 z-30 flex items-center space-x-3 pointer-events-auto">
        <button
          onClick={toggleMute}
          className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white border border-white/10 transition-all"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            handleFinish();
          }}
          className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 text-xs font-mono flex items-center space-x-1.5 transition-all"
          title="Skip Intro"
        >
          <span>Skip</span>
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Center Cinematic Presentation */}
      <div className="relative flex flex-col items-center justify-center text-center space-y-4 px-6 max-w-xl">
        {/* Soft Golden Halo Background */}
        <div className="absolute w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

        {/* Sculpted Movie Arena Emblem */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-24 h-24 rounded-2xl bg-black/80 border border-amber-500/40 p-2.5 flex items-center justify-center shadow-2xl shadow-amber-500/10"
        >
          <img 
            src="/movie_arena_icon.webp" 
            alt="Movie Arena Logo" 
            className="w-full h-full object-contain drop-shadow-[0_2px_14px_rgba(245,158,11,0.6)]" 
            referrerPolicy="no-referrer" 
          />
        </motion.div>

        {/* Wordmark */}
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="space-y-1"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display uppercase tracking-[0.2em] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
            MOVIE <span className="text-amber-400">ARENA</span>
          </h1>
          <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-zinc-400">
            ARENA PREMIERE PRESENTATION
          </p>
        </motion.div>

        {/* Optional Movie Title Pill */}
        {title && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300 max-w-md truncate"
          >
            <Film className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate">{title}</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
