import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { 
  Search, 
  Mic, 
  X, 
  Sparkles, 
  Film, 
  Tv, 
  Smile, 
  Music, 
  History, 
  Download, 
  GraduationCap, 
  Radio,
  Flame,
  Volume2,
  Trophy,
  Zap,
  Disc,
  Clock,
  Heart
} from "lucide-react";

export type SectionThemeType = 
  | "cyan" 
  | "amber" 
  | "rose" 
  | "purple" 
  | "blue" 
  | "emerald" 
  | "violet" 
  | "gold" 
  | "crimson" 
  | "pink" 
  | "orange" 
  | "teal";

export interface QuickKeywordItem {
  label: string;
  query: string;
  icon?: string;
}

export interface Section3DSearchBarProps {
  sectionId: string;
  title: string;
  subtitle?: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  onSubmit?: (val: string) => void;
  onClear?: () => void;
  quickKeywords?: QuickKeywordItem[];
  theme?: SectionThemeType;
  isListening?: boolean;
  onStartVoice: () => void;
  badgeLabel?: string;
}

const themeConfigurations: Record<SectionThemeType, {
  border: string;
  borderFocus: string;
  glowShadow: string;
  accentText: string;
  badgeBg: string;
  badgeText: string;
  placeholder: string;
  bgGlowGradient: string;
  ringColor: string;
  voiceActiveBg: string;
  voiceRing: string;
  iconColor: string;
  floatingBadgeColor: string;
}> = {
  cyan: {
    border: "border-amber-500/40",
    borderFocus: "focus:border-amber-400/40",
    glowShadow: "shadow-[0_12px_35px_-5px_rgba(6,182,212,0.25)]",
    accentText: "text-amber-400",
    badgeBg: "bg-gradient-to-r from-amber-500 to-amber-500",
    badgeText: "text-amber-300",
    placeholder: "placeholder-amber-500/40",
    bgGlowGradient: "from-[#0d1018] via-neutral-900/90 to-neutral-950",
    ringColor: "focus:ring-amber-500/25",
    voiceActiveBg: "bg-amber-500 text-black border-amber-400/40 shadow-[0_0_20px_#06b6d4]",
    voiceRing: "ring-amber-400",
    iconColor: "text-amber-400",
    floatingBadgeColor: "border-amber-500/30 text-amber-300 bg-neutral-900/60"
  },
  amber: {
    border: "border-amber-500/50",
    borderFocus: "focus:border-amber-300",
    glowShadow: "shadow-[0_12px_35px_-5px_rgba(245,158,11,0.28)]",
    accentText: "text-amber-400",
    badgeBg: "bg-gradient-to-r from-amber-600 to-yellow-600",
    badgeText: "text-black font-black",
    placeholder: "placeholder-amber-500/40",
    bgGlowGradient: "from-amber-950/40 via-neutral-900/90 to-neutral-950",
    ringColor: "focus:ring-amber-500/25",
    voiceActiveBg: "bg-amber-500 text-black border-amber-300 shadow-[0_0_20px_#f59e0b]",
    voiceRing: "ring-amber-400",
    iconColor: "text-amber-400",
    floatingBadgeColor: "border-amber-500/30 text-amber-300 bg-amber-950/60"
  },
  rose: {
    border: "border-amber-500/40",
    borderFocus: "focus:border-amber-500/30",
    glowShadow: "shadow-[0_12px_35px_-5px_rgba(244,63,94,0.25)]",
    accentText: "text-amber-400",
    badgeBg: "bg-gradient-to-r from-amber-500 to-amber-500",
    badgeText: "text-white font-bold",
    placeholder: "placeholder-rose-500/40",
    bgGlowGradient: "from-[#0d1018] via-neutral-900/90 to-neutral-950",
    ringColor: "focus:ring-amber-500/25",
    voiceActiveBg: "bg-amber-500 text-black border-amber-500/30 shadow-[0_0_20px_#f43f5e]",
    voiceRing: "ring-amber-500",
    iconColor: "text-amber-400",
    floatingBadgeColor: "border-amber-500/30 text-amber-300 bg-amber-500/25"
  },
  purple: {
    border: "border-amber-500/40",
    borderFocus: "focus:border-amber-400/40",
    glowShadow: "shadow-[0_12px_35px_-5px_rgba(168,85,247,0.25)]",
    accentText: "text-amber-400",
    badgeBg: "bg-gradient-to-r from-amber-500 to-amber-500",
    badgeText: "text-white font-bold",
    placeholder: "placeholder-amber-500/40",
    bgGlowGradient: "from-[#0d1018] via-neutral-900/90 to-neutral-950",
    ringColor: "focus:ring-amber-500/25",
    voiceActiveBg: "bg-amber-500 text-black border-amber-400/40 shadow-[0_0_20px_#a855f7]",
    voiceRing: "ring-amber-400",
    iconColor: "text-amber-400",
    floatingBadgeColor: "border-amber-500/30 text-amber-300 bg-neutral-900/60"
  },
  blue: {
    border: "border-amber-500/40",
    borderFocus: "focus:border-amber-400/40",
    glowShadow: "shadow-[0_12px_35px_-5px_rgba(59,130,246,0.25)]",
    accentText: "text-amber-400",
    badgeBg: "bg-gradient-to-r from-amber-500 to-amber-500",
    badgeText: "text-white font-bold",
    placeholder: "placeholder-amber-500/40",
    bgGlowGradient: "from-[#0d1018] via-neutral-900/90 to-neutral-950",
    ringColor: "focus:ring-amber-500/25",
    voiceActiveBg: "bg-amber-500 text-black border-amber-400/40 shadow-[0_0_20px_#3b82f6]",
    voiceRing: "ring-amber-400",
    iconColor: "text-amber-400",
    floatingBadgeColor: "border-amber-500/30 text-amber-300 bg-neutral-900/60"
  },
  emerald: {
    border: "border-emerald-500/40",
    borderFocus: "focus:border-emerald-300",
    glowShadow: "shadow-[0_12px_35px_-5px_rgba(16,185,129,0.25)]",
    accentText: "text-emerald-400",
    badgeBg: "bg-gradient-to-r from-emerald-600 to-amber-500",
    badgeText: "text-white font-bold",
    placeholder: "placeholder-emerald-500/40",
    bgGlowGradient: "from-emerald-950/40 via-neutral-900/90 to-neutral-950",
    ringColor: "focus:ring-emerald-500/25",
    voiceActiveBg: "bg-emerald-500 text-black border-emerald-300 shadow-[0_0_20px_#10b981]",
    voiceRing: "ring-emerald-400",
    iconColor: "text-emerald-400",
    floatingBadgeColor: "border-emerald-500/30 text-emerald-300 bg-emerald-950/60"
  },
  violet: {
    border: "border-amber-500/40",
    borderFocus: "focus:border-amber-400/40",
    glowShadow: "shadow-[0_12px_35px_-5px_rgba(139,92,246,0.25)]",
    accentText: "text-amber-400",
    badgeBg: "bg-gradient-to-r from-amber-500 to-amber-500",
    badgeText: "text-white font-bold",
    placeholder: "placeholder-amber-500/40",
    bgGlowGradient: "from-[#0d1018] via-neutral-900/90 to-neutral-950",
    ringColor: "focus:ring-amber-500/25",
    voiceActiveBg: "bg-amber-500 text-black border-amber-400/40 shadow-[0_0_20px_#8b5cf6]",
    voiceRing: "ring-amber-400",
    iconColor: "text-amber-400",
    floatingBadgeColor: "border-amber-500/30 text-amber-300 bg-neutral-900/60"
  },
  gold: {
    border: "border-yellow-500/40",
    borderFocus: "focus:border-yellow-300",
    glowShadow: "shadow-[0_12px_35px_-5px_rgba(234,179,8,0.28)]",
    accentText: "text-yellow-400",
    badgeBg: "bg-gradient-to-r from-yellow-500 to-amber-600",
    badgeText: "text-black font-black",
    placeholder: "placeholder-yellow-500/40",
    bgGlowGradient: "from-yellow-950/40 via-neutral-900/90 to-neutral-950",
    ringColor: "focus:ring-yellow-500/25",
    voiceActiveBg: "bg-yellow-400 text-black border-yellow-200 shadow-[0_0_20px_#eab308]",
    voiceRing: "ring-yellow-400",
    iconColor: "text-yellow-400",
    floatingBadgeColor: "border-yellow-500/30 text-yellow-300 bg-yellow-950/60"
  },
  crimson: {
    border: "border-red-500/40",
    borderFocus: "focus:border-red-300",
    glowShadow: "shadow-[0_12px_35px_-5px_rgba(239,68,68,0.28)]",
    accentText: "text-red-400",
    badgeBg: "bg-gradient-to-r from-red-600 to-amber-500",
    badgeText: "text-white font-bold",
    placeholder: "placeholder-red-500/40",
    bgGlowGradient: "from-red-950/40 via-neutral-900/90 to-neutral-950",
    ringColor: "focus:ring-red-500/25",
    voiceActiveBg: "bg-red-600 text-white border-red-300 shadow-[0_0_20px_#ef4444]",
    voiceRing: "ring-red-400",
    iconColor: "text-red-400",
    floatingBadgeColor: "border-red-500/30 text-red-300 bg-red-950/60"
  },
  pink: {
    border: "border-amber-500/40",
    borderFocus: "focus:border-amber-400/40",
    glowShadow: "shadow-[0_12px_35px_-5px_rgba(236,72,153,0.28)]",
    accentText: "text-amber-400",
    badgeBg: "bg-gradient-to-r from-amber-500 to-amber-500",
    badgeText: "text-white font-bold",
    placeholder: "placeholder-amber-500/40",
    bgGlowGradient: "from-[#0d1018] via-neutral-900/90 to-neutral-950",
    ringColor: "focus:ring-amber-500/25",
    voiceActiveBg: "bg-amber-500 text-black border-amber-400/40 shadow-[0_0_20px_#ec4899]",
    voiceRing: "ring-amber-400",
    iconColor: "text-amber-400",
    floatingBadgeColor: "border-amber-500/30 text-amber-300 bg-neutral-900/60"
  },
  orange: {
    border: "border-amber-500/40",
    borderFocus: "focus:border-amber-400/40",
    glowShadow: "shadow-[0_12px_35px_-5px_rgba(249,115,22,0.28)]",
    accentText: "text-amber-400",
    badgeBg: "bg-gradient-to-r from-amber-500 to-amber-600",
    badgeText: "text-white font-bold",
    placeholder: "placeholder-amber-500/40",
    bgGlowGradient: "from-[#0d1018] via-neutral-900/90 to-neutral-950",
    ringColor: "focus:ring-amber-500/25",
    voiceActiveBg: "bg-amber-500 text-black border-amber-400/40 shadow-[0_0_20px_#f97316]",
    voiceRing: "ring-amber-400",
    iconColor: "text-amber-400",
    floatingBadgeColor: "border-amber-500/30 text-amber-300 bg-neutral-900/60"
  },
  teal: {
    border: "border-amber-500/40",
    borderFocus: "focus:border-amber-400/40",
    glowShadow: "shadow-[0_12px_35px_-5px_rgba(20,184,166,0.25)]",
    accentText: "text-amber-400",
    badgeBg: "bg-gradient-to-r from-amber-500 to-emerald-600",
    badgeText: "text-white font-bold",
    placeholder: "placeholder-amber-500/40",
    bgGlowGradient: "from-[#0d1018] via-neutral-900/90 to-neutral-950",
    ringColor: "focus:ring-amber-500/25",
    voiceActiveBg: "bg-amber-500 text-black border-amber-400/40 shadow-[0_0_20px_#14b8a6]",
    voiceRing: "ring-amber-400",
    iconColor: "text-amber-400",
    floatingBadgeColor: "border-amber-500/30 text-amber-300 bg-neutral-900/60"
  }
};

/* =========================================================================
   🎬 THEMATIC 3D ANIMATION HERO SHOWCASE COMPONENTS (BY SECTION)
   ========================================================================= */

// 🥷 1. ANIME: 3D Chakra Energy Orb + Spinning Metallic Shuriken + Floating Sakura Petals
export const Anime3DAnimation: React.FC = () => {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-none select-none">
      {/* 3D Pulsing Chakra Energy Core */}
      <motion.div
        animate={{
          scale: [1, 1.25, 0.95, 1.15, 1],
          opacity: [0.6, 0.9, 0.7, 1, 0.6],
          rotate: 360
        }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        className="absolute inset-1 rounded-full bg-gradient-to-r from-amber-500 via-amber-500 to-amber-400 blur-sm opacity-70"
      />
      
      {/* Outer rotating Chakra rings with 3D tilt */}
      <motion.div
        animate={{ rotateZ: 360, rotateX: [15, -15, 15] }}
        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
        className="absolute inset-0 rounded-full border-2 border-dashed border-amber-400/60"
      />
      
      <motion.div
        animate={{ rotateZ: -360, rotateY: [20, -20, 20] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
        className="absolute inset-1.5 rounded-full border border-amber-400/60"
      />

      {/* 3D Spinning Ninja Shuriken Star */}
      <motion.div
        animate={{ rotateZ: 360, scale: [0.95, 1.05, 0.95] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
        className="relative z-10 w-7 h-7 md:w-8 md:h-8 flex items-center justify-center drop-shadow-[0_0_12px_rgba(244,63,94,0.9)]"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-white stroke-amber-500 stroke-2">
          {/* 4-point aerodynamic ninja shuriken */}
          <path d="M50 0 L58 38 L95 42 L62 60 L78 95 L50 68 L22 95 L38 60 L5 42 L42 38 Z" fill="url(#shuriken-metal)" />
          <circle cx="50" cy="50" r="10" fill="#111" stroke="#ec4899" strokeWidth="3" />
          <defs>
            <linearGradient id="shuriken-metal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Floating Sakura Blossom Petals floating in 3D space */}
      <motion.div
        animate={{
          x: [-14, 18, -14],
          y: [-12, 14, -12],
          rotateZ: [0, 180, 360],
          opacity: [0, 0.9, 0]
        }}
        transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
        className="absolute text-xs"
      >
        🌸
      </motion.div>
      <motion.div
        animate={{
          x: [16, -16, 16],
          y: [10, -14, 10],
          rotateZ: [360, 180, 0],
          opacity: [0, 0.8, 0]
        }}
        transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut", delay: 1 }}
        className="absolute text-[10px]"
      >
        🌸
      </motion.div>
    </div>
  );
};

// 🎬 2. MOVIES: 3D Rotating Cinema Film Reel + Snapping Clapperboard + Sweeping Hollywood Spotlights
export const Movies3DAnimation: React.FC = () => {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-none select-none">
      {/* Hollywood Sweeping 3D Spotlight Cone */}
      <motion.div
        animate={{
          rotate: [-35, 35, -35],
          opacity: [0.15, 0.35, 0.15]
        }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute -top-6 w-16 h-28 bg-gradient-to-b from-amber-400/30 via-amber-500/10 to-transparent blur-md origin-top"
      />

      {/* 3D Spinning Golden Film Reel */}
      <motion.div
        animate={{ rotateZ: 360 }}
        transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
        className="relative z-10 w-9 h-9 md:w-11 md:h-11 rounded-full bg-gradient-to-tr from-neutral-900 via-neutral-800 to-neutral-700 border-2 border-amber-400/80 shadow-[0_0_15px_rgba(6,182,212,0.6)] flex items-center justify-center"
      >
        {/* Celluloid Film Sprocket Cutouts */}
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <div
            key={deg}
            className="absolute w-2 h-2 rounded-full bg-black border border-amber-400/60"
            style={{
              transform: `rotate(${deg}deg) translate(13px)`
            }}
          />
        ))}
        {/* Center Axle */}
        <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-400 border border-white shadow-inner flex items-center justify-center">
          <div className="w-1 h-1 rounded-full bg-black" />
        </div>
      </motion.div>

      {/* Floating 3D Clapperboard icon badge snapping */}
      <motion.div
        animate={{
          y: [-2, 2, -2],
          rotateZ: [-5, 5, -5]
        }}
        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
        className="absolute -bottom-1 -right-1 z-20 bg-black/90 text-amber-400 text-[10px] p-1 rounded-lg border border-amber-400/50 shadow-md"
      >
        🎬
      </motion.div>
    </div>
  );
};

// 🇰🇪 3. SWAHILI / DJ AFRO: 3D DJ Turntable Vinyl with Bouncing Tonearm & Kenyan Flag Equalizer
export const Swahili3DAnimation: React.FC = () => {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-none select-none">
      {/* 3D Ambient Soundwave Flare */}
      <motion.div
        animate={{
          scale: [0.9, 1.25, 0.9],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-500 via-red-500 to-green-500 blur-md opacity-40"
      />

      {/* 3D Spinning DJ Vinyl Record */}
      <motion.div
        animate={{ rotateZ: 360 }}
        transition={{ repeat: Infinity, duration: 2.8, ease: "linear" }}
        className="relative z-10 w-9 h-9 md:w-11 md:h-11 rounded-full bg-black border-2 border-amber-400/80 shadow-[0_0_18px_rgba(245,158,11,0.6)] flex items-center justify-center"
      >
        {/* Vinyl Microgroove Rings */}
        <div className="absolute inset-1 rounded-full border border-white/10" />
        <div className="absolute inset-2 rounded-full border border-white/15" />
        <div className="absolute inset-3 rounded-full border border-white/10" />

        {/* Center Kenyan Flag Colorway Label */}
        <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-red-600 via-black to-emerald-600 border border-amber-300 flex items-center justify-center shadow">
          <div className="w-1 h-1 rounded-full bg-white animate-ping" />
        </div>
      </motion.div>

      {/* 3D Bouncing DJ Tonearm & Microphone */}
      <motion.div
        animate={{
          rotateZ: [-8, 4, -8],
          y: [-1, 2, -1]
        }}
        transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
        className="absolute -top-1 -right-1 z-20 text-[11px] bg-neutral-900/90 p-1 rounded-lg border border-amber-400/50 shadow"
      >
        🎙️
      </motion.div>
    </div>
  );
};

// 📺 4. TV SHOWS: 3D Retro CRT Television with Antenna Glow & Dimensional Ribbon Bars
export const Tv3DAnimation: React.FC = () => {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-none select-none">
      {/* CRT Scanline Pulse */}
      <motion.div
        animate={{
          scale: [0.95, 1.15, 0.95],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        className="absolute inset-1 rounded-2xl bg-amber-500/30 blur-md"
      />

      {/* 3D TV Set Box */}
      <motion.div
        animate={{
          y: [-2, 2, -2],
          rotateY: [-8, 8, -8]
        }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className="relative z-10 w-9 h-8 md:w-11 md:h-9 bg-gradient-to-b from-neutral-800 to-neutral-950 rounded-xl border-2 border-amber-400/40 shadow-[0_0_15px_rgba(59,130,246,0.6)] flex flex-col items-center justify-center p-1"
      >
        {/* Antenna Rabbit Ears */}
        <div className="absolute -top-2 flex space-x-2">
          <div className="w-0.5 h-2.5 bg-amber-400 -rotate-25 origin-bottom" />
          <div className="w-0.5 h-2.5 bg-amber-400 rotate-25 origin-bottom" />
        </div>

        {/* CRT Glass Screen */}
        <div className="w-full h-full bg-gradient-to-tr from-[#0d1018] via-[#0d1018] to-amber-500 rounded-md flex items-center justify-center overflow-hidden relative">
          <motion.div
            animate={{ x: [-20, 20, -20] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-4 h-1 bg-white/70 blur-[1px] rounded"
          />
          <div className="absolute bottom-0.5 right-0.5 w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </motion.div>

      {/* Floating 3D Series Badge */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], rotateZ: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute -bottom-1 -left-1 z-20 text-[10px] bg-neutral-900 p-0.5 rounded border border-amber-400/40 shadow"
      >
        🍿
      </motion.div>
    </div>
  );
};

// 🧸 5. CARTOONS & J KIDS: 3D Bouncing Star with Playful Wink + Wobbling Iridescent Bubbles
export const Cartoons3DAnimation: React.FC = () => {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-none select-none">
      {/* Rainbow Glow Halo */}
      <motion.div
        animate={{
          scale: [0.9, 1.25, 0.9],
          rotate: 360
        }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 via-yellow-400 to-amber-400 blur-md opacity-40"
      />

      {/* 3D Bouncing Cartoon Star with Eyes */}
      <motion.div
        animate={{
          y: [-4, 4, -4],
          rotateZ: [-10, 10, -10],
          scale: [1, 1.1, 1]
        }}
        transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        className="relative z-10 w-9 h-9 md:w-11 md:h-11 flex items-center justify-center drop-shadow-[0_0_15px_rgba(16,185,129,0.8)]"
      >
        <span className="text-2xl md:text-3xl">⭐</span>
      </motion.div>

      {/* Wobbling 3D Magic Bubbles */}
      <motion.div
        animate={{
          y: [-12, -2, -12],
          x: [6, -6, 6],
          scale: [0.7, 1.1, 0.7],
          opacity: [0.3, 0.9, 0.3]
        }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        className="absolute top-0 right-0 text-xs"
      >
        🫧
      </motion.div>
      <motion.div
        animate={{
          y: [2, 12, 2],
          x: [-8, 8, -8],
          scale: [0.8, 1.2, 0.8],
          opacity: [0.4, 1, 0.4]
        }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-0 left-0 text-xs"
      >
        ✨
      </motion.div>
    </div>
  );
};

// 🫰 6. K-DRAMA: 3D Floating Korean Finger Heart + Glowing Rose Petals + Hangul Tag
export const Kdrama3DAnimation: React.FC = () => {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-none select-none">
      {/* Romantic Pink Aurora Glow */}
      <motion.div
        animate={{
          scale: [0.9, 1.2, 0.9],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-500 via-amber-500 to-amber-500 blur-md opacity-50"
      />

      {/* 3D Floating Finger Heart */}
      <motion.div
        animate={{
          y: [-3, 3, -3],
          scale: [1, 1.12, 1],
          rotateZ: [-6, 6, -6]
        }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="relative z-10 text-2xl md:text-3xl drop-shadow-[0_0_14px_rgba(244,63,94,0.9)]"
      >
        🫰
      </motion.div>

      {/* Floating 3D Sparkle Hearts */}
      <motion.div
        animate={{
          y: [-10, 10, -10],
          x: [10, -10, 10],
          opacity: [0, 1, 0]
        }}
        transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
        className="absolute top-0 right-0 text-xs"
      >
        💖
      </motion.div>
    </div>
  );
};

// 🎵 7. MUSIC & SOUNDTRACKS: 3D Subwoofer Bass Cone Pumping + Orbiting Holographic Notes
export const Music3DAnimation: React.FC = () => {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-none select-none">
      {/* Bass Pulse Wave */}
      <motion.div
        animate={{
          scale: [0.85, 1.35, 0.85],
          opacity: [0.5, 0.9, 0.5]
        }}
        transition={{ repeat: Infinity, duration: 0.8, ease: "easeOut" }}
        className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-500 blur-md opacity-40"
      />

      {/* 3D Speaker Subwoofer Cone */}
      <motion.div
        animate={{
          scale: [1, 1.18, 0.95, 1.12, 1]
        }}
        transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
        className="relative z-10 w-9 h-9 md:w-11 md:h-11 rounded-full bg-gradient-to-tr from-neutral-950 via-neutral-800 to-neutral-700 border-2 border-amber-400/40 shadow-[0_0_16px_rgba(168,85,247,0.7)] flex items-center justify-center"
      >
        <div className="w-5 h-5 rounded-full bg-[#131826] border border-amber-400/40 flex items-center justify-center shadow-inner">
          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-400 shadow" />
        </div>
      </motion.div>

      {/* Orbiting Musical Treble Notes in 3D */}
      <motion.div
        animate={{
          rotateZ: 360,
          scale: [0.9, 1.1, 0.9]
        }}
        transition={{ repeat: Infinity, duration: 3.5, ease: "linear" }}
        className="absolute inset-0 flex items-start justify-center"
      >
        <span className="text-xs text-amber-300 -mt-2 drop-shadow-[0_0_8px_#06b6d4]">𝄞</span>
      </motion.div>
      <motion.div
        animate={{
          rotateZ: -360,
          scale: [1.1, 0.9, 1.1]
        }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        className="absolute inset-0 flex items-end justify-center"
      >
        <span className="text-xs text-amber-400 -mb-2 drop-shadow-[0_0_8px_#ec4899]">♫</span>
      </motion.div>
    </div>
  );
};

// 🎒 8. HIGH SCHOOL: 3D Graduation Cap with Swinging Tassel + Gliding Origami Plane
export const HighSchool3DAnimation: React.FC = () => {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-none select-none">
      {/* 3D Floating Graduation Cap */}
      <motion.div
        animate={{
          y: [-3, 3, -3],
          rotateZ: [-8, 8, -8],
          rotateY: [15, -15, 15]
        }}
        transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
        className="relative z-10 text-2xl md:text-3xl drop-shadow-[0_0_14px_rgba(139,92,246,0.8)]"
      >
        🎓
      </motion.div>

      {/* Gliding Origami Love Note Plane in 3D arc */}
      <motion.div
        animate={{
          x: [-16, 16, -16],
          y: [8, -8, 8],
          rotateZ: [15, -15, 15],
          opacity: [0.4, 1, 0.4]
        }}
        transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
        className="absolute text-xs"
      >
        ✈️
      </motion.div>
    </div>
  );
};

// 🏆 9. REALITY TV: 3D Bonfire Flame + Gleaming Golden Winner Trophy
export const Reality3DAnimation: React.FC = () => {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-none select-none">
      {/* Flickering Bonfire Ember Core */}
      <motion.div
        animate={{
          scale: [0.9, 1.25, 0.95, 1.15, 0.9],
          opacity: [0.5, 0.9, 0.6, 1, 0.5]
        }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        className="absolute inset-1 rounded-full bg-gradient-to-t from-red-600 via-amber-500 to-yellow-300 blur-md opacity-60"
      />

      {/* 3D Golden Winner Trophy */}
      <motion.div
        animate={{
          y: [-2, 2, -2],
          scale: [1, 1.08, 1],
          rotateY: [-15, 15, -15]
        }}
        transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
        className="relative z-10 text-2xl md:text-3xl drop-shadow-[0_0_15px_rgba(245,158,11,0.9)]"
      >
        🏆
      </motion.div>

      {/* Floating Fire Embers */}
      <motion.div
        animate={{
          y: [-12, -2, -12],
          opacity: [0, 1, 0]
        }}
        transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        className="absolute -top-1 text-xs"
      >
        🔥
      </motion.div>
    </div>
  );
};

// 📥 10. DOWNLOADS: 3D High-Speed Cyber Laser Beam into Storage Disk Drive
export const Downloads3DAnimation: React.FC = () => {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-none select-none">
      {/* Emerald Storage Radar Pulse */}
      <motion.div
        animate={{
          scale: [0.9, 1.3, 0.9],
          opacity: [0.4, 0.8, 0.4]
        }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        className="absolute inset-0 rounded-full bg-emerald-500/30 blur-md"
      />

      {/* 3D Storage Drive Base */}
      <motion.div
        animate={{
          y: [-2, 2, -2],
          rotateX: [15, -15, 15]
        }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        className="relative z-10 w-9 h-9 md:w-11 md:h-11 rounded-2xl bg-neutral-900 border-2 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.7)] flex flex-col items-center justify-center p-1"
      >
        <motion.div
          animate={{
            y: [-4, 4, -4],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
          className="text-emerald-400 font-mono font-black text-sm"
        >
          ⬇️
        </motion.div>
        <div className="w-full h-1 bg-neutral-800 rounded-full overflow-hidden mt-0.5">
          <motion.div
            animate={{ width: ["0%", "100%", "0%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="h-full bg-emerald-400"
          />
        </div>
      </motion.div>
    </div>
  );
};

// 🍿 11. HISTORY: 3D Time-Warp Hourglass with Quantum Sand
export const History3DAnimation: React.FC = () => {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-none select-none">
      <motion.div
        animate={{
          rotateZ: [0, 180, 180, 360],
          scale: [1, 1.1, 1, 1.1]
        }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="relative z-10 text-2xl md:text-3xl drop-shadow-[0_0_14px_rgba(20,184,166,0.8)]"
      >
        ⏳
      </motion.div>
    </div>
  );
};

// 📅 12. COMING SOON: 3D Countdown Mechanism & Gold Ticket Stub
export const ComingSoon3DAnimation: React.FC = () => {
  return (
    <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center pointer-events-none select-none">
      <motion.div
        animate={{
          rotateZ: 360
        }}
        transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
        className="absolute inset-1 rounded-full border-2 border-dashed border-yellow-400/60"
      />
      <motion.div
        animate={{
          y: [-2, 2, -2],
          scale: [1, 1.1, 1]
        }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="relative z-10 text-2xl md:text-3xl drop-shadow-[0_0_15px_rgba(234,179,8,0.8)]"
      >
        🎟️
      </motion.div>
    </div>
  );
};

/* =========================================================================
   MAIN 3D INTERACTIVE SEARCH CONSOLE COMPONENT
   ========================================================================= */

export const Section3DSearchBar: React.FC<Section3DSearchBarProps> = ({
  sectionId,
  title,
  subtitle,
  placeholder,
  value,
  onChange,
  onSubmit,
  onClear,
  quickKeywords = [],
  theme = "cyan",
  isListening = false,
  onStartVoice,
  badgeLabel
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 3D Tilt Motion Physics Coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for realistic physical inertia and damping
  const springConfig = { damping: 20, stiffness: 260, mass: 0.6 };
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-9, 9]);

  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);

  const currentTheme = themeConfigurations[theme] || themeConfigurations.cyan;

  const handleSearchTrigger = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (inputRef.current) {
      inputRef.current.blur(); // Dismiss phone virtual keyboard
    }
    if (onSubmit) {
      onSubmit(value);
    } else {
      onChange(value);
    }

    // Smoothly scroll to results container on mobile and desktop
    setTimeout(() => {
      const resultsAnchor = document.getElementById("search-results-anchor") || document.getElementById("main-content-grid");
      if (resultsAnchor) {
        resultsAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  };

  // Handle subtle 3D hover tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = (e.clientX - rect.left) / width - 0.5;
    const mouseYPos = (e.clientY - rect.top) / height - 0.5;
    mouseX.set(mouseXPos);
    mouseY.set(mouseYPos);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Render Section-Tailored 3D Graphic Animation
  const renderSection3DGraphic = () => {
    switch (sectionId) {
      case "anime":
        return <Anime3DAnimation />;
      case "movies":
        return <Movies3DAnimation />;
      case "swahili":
        return <Swahili3DAnimation />;
      case "tv":
      case "arena_tv":
        return <Tv3DAnimation />;
      case "j_kids":
      case "cartoons":
      case "animations":
        return <Cartoons3DAnimation />;
      case "kdrama":
        return <Kdrama3DAnimation />;
      case "music":
        return <Music3DAnimation />;
      case "highschool":
        return <HighSchool3DAnimation />;
      case "reality":
        return <Reality3DAnimation />;
      case "downloads":
        return <Downloads3DAnimation />;
      case "history":
        return <History3DAnimation />;
      case "coming_soon":
        return <ComingSoon3DAnimation />;
      default:
        return <Movies3DAnimation />;
    }
  };

  return (
    <div 
      className="w-full relative select-none"
      style={{ perspective: "1200px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      ref={containerRef}
    >
      <motion.div
        style={{
          rotateX: rotateXSpring,
          rotateY: rotateYSpring,
          transformStyle: "preserve-3d"
        }}
        initial={{ opacity: 0, y: 15, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`relative w-full rounded-2xl md:rounded-3xl p-4 md:p-5.5 bg-gradient-to-b ${currentTheme.bgGlowGradient} border-2 ${currentTheme.border} ${currentTheme.glowShadow} backdrop-blur-xl transition-all duration-300`}
      >
        {/* Dynamic 3D ambient light flare in the background */}
        <div 
          className="absolute -top-10 -right-10 w-44 h-44 rounded-full opacity-20 blur-3xl pointer-events-none transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle, currentColor 0%, transparent 70%)`
          }}
        />

        {/* Header Ribbon with Section Identity and 3D Thematic Graphic Showcase */}
        <div 
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5"
          style={{ transform: "translateZ(25px)" }}
        >
          <div className="flex items-center space-x-3">
            {/* Custom Thematic 3D Animation Graphic for Section */}
            <motion.div 
              whileHover={{ scale: 1.1, rotateZ: 5 }}
              className={`p-1.5 rounded-2xl bg-neutral-950/80 border ${currentTheme.border} shadow-lg flex items-center justify-center shrink-0 overflow-visible`}
            >
              {renderSection3DGraphic()}
            </motion.div>

            <div className="space-y-0.5 text-left">
              <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                <h4 className="text-xs md:text-sm font-black font-display uppercase tracking-wider text-white flex items-center gap-1.5">
                  {title}
                </h4>
                {badgeLabel && (
                  <span className={`text-[9px] font-mono font-extrabold uppercase px-2 py-0.5 rounded-full border ${currentTheme.floatingBadgeColor} shadow-sm hidden sm:inline-block`}>
                    {badgeLabel}
                  </span>
                )}
              </div>
              {subtitle && (
                <p className="text-[10px] md:text-[11px] text-gray-400 font-sans line-clamp-1">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {/* Voice Search Status Pill on Header */}
          <div className="flex items-center space-x-2 self-start sm:self-auto">
            {isListening ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center space-x-1.5 px-3 py-1 bg-red-600/90 border border-red-400 text-white rounded-full shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-pulse"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                <span className="text-[10px] font-mono font-black uppercase tracking-wider">🎙️ Listening...</span>
              </motion.div>
            ) : (
              <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest bg-black/50 border border-white/5 px-2.5 py-1 rounded-lg">
                Voice & Type Search
              </span>
            )}
          </div>
        </div>

        {/* 3D Search Input Console Frame */}
        <form 
          onSubmit={handleSearchTrigger}
          className="relative w-full"
          style={{ transform: "translateZ(35px)" }}
        >
          <div className="relative flex items-center">
            {/* Search Icon */}
            <div className="absolute left-3.5 md:left-4.5 pointer-events-none flex items-center justify-center">
              <Search className={`w-4 h-4 md:w-5 md:h-5 ${currentTheme.iconColor} transition-colors`} />
            </div>

            {/* Input Field */}
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearchTrigger(e);
                }
              }}
              placeholder={placeholder}
              className={`w-full bg-black/85 text-white font-bold text-xs md:text-sm border-2 ${currentTheme.border} ${currentTheme.borderFocus} ${currentTheme.placeholder} rounded-xl md:rounded-2xl py-3 md:py-3.5 pl-10 md:pl-12 pr-32 sm:pr-40 md:pr-48 transition-all duration-300 shadow-inner focus:outline-none focus:ring-4 ${currentTheme.ringColor}`}
            />

            {/* Action Buttons: Clear + Voice Mic + Animated 3D ENTER Button */}
            <div className="absolute right-1.5 md:right-2 flex items-center space-x-1 sm:space-x-1.5">
              {/* Clear Text Button */}
              {value && (
                <button
                  type="button"
                  onClick={() => {
                    onChange("");
                    if (onClear) onClear();
                    inputRef.current?.focus();
                  }}
                  className="p-1 md:p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all cursor-pointer"
                  title="Clear Search"
                  aria-label="Clear Search Input"
                >
                  <X className="w-3.5 h-3.5 md:w-4 md:h-4" />
                </button>
              )}

              {/* 3D Animated Microphone Button */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={(e) => {
                  e.preventDefault();
                  onStartVoice();
                }}
                className={`w-[32px] h-[32px] md:w-[38px] md:h-[38px] rounded-lg md:rounded-xl flex items-center justify-center border transition-all duration-300 cursor-pointer ${
                  isListening
                    ? `${currentTheme.voiceActiveBg} animate-bounce font-black`
                    : "bg-neutral-800/90 hover:bg-neutral-700/90 border-white/10 text-gray-200 hover:text-white shadow"
                }`}
                title={isListening ? "Listening... Speak now!" : "Click or Tap to Search with Voice"}
                aria-label="Activate Voice Search"
              >
                {isListening ? (
                  <Mic className="w-3.5 h-3.5 md:w-4 md:h-4 animate-pulse" />
                ) : (
                  <Mic className={`w-3.5 h-3.5 md:w-4 md:h-4 ${currentTheme.accentText}`} />
                )}
              </motion.button>

              {/* 🌟 3D ANIMATED ENTER & SEARCH TRIGGER BUTTON */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.06, y: -1 }}
                whileTap={{ scale: 0.94, y: 1 }}
                className={`h-[32px] md:h-[38px] px-2.5 sm:px-3.5 rounded-lg md:rounded-xl flex items-center justify-center space-x-1 border font-sans font-black text-xs transition-all duration-200 cursor-pointer ${
                  value.trim().length > 0
                    ? `${currentTheme.badgeBg} ${currentTheme.badgeText} border-white/40 shadow-lg shadow-black/60`
                    : "bg-neutral-800/80 hover:bg-neutral-700 text-gray-300 border-white/10"
                }`}
                title="Press or Tap Enter to search results immediately"
                aria-label="Search Submit"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline font-mono uppercase tracking-wider text-[11px] font-black">Search ↵</span>
                <span className="sm:hidden font-mono font-black text-xs">↵</span>
              </motion.button>
            </div>
          </div>
        </form>

        {/* 3D Real-time Audio Waveform Visualizer when Voice Search is Active */}
        {isListening && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -5 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            style={{ transform: "translateZ(40px)" }}
            className={`mt-3 p-3 rounded-xl bg-black/80 border ${currentTheme.border} flex flex-col sm:flex-row items-center justify-between gap-2.5 shadow-lg animate-fadeIn`}
          >
            <div className="flex items-center space-x-2 text-left">
              <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5">
                  <span>🎙️ Voice Recognition Engaged</span>
                  <span className={`text-[10px] ${currentTheme.accentText} font-mono`}>({sectionId.toUpperCase()})</span>
                </p>
                <p className="text-[10px] text-gray-300">
                  Speak clearly into your microphone... Say any movie, series, cartoon, anime or song!
                </p>
              </div>
            </div>

            {/* 3D Equalizer Spectrum Bars */}
            <div className="flex items-end space-x-1.5 h-6 px-3 py-1 bg-neutral-900/90 border border-white/10 rounded-lg shrink-0">
              <motion.span 
                animate={{ height: ["4px", "20px", "8px", "18px", "4px"] }} 
                transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }} 
                className="w-1 bg-amber-400 rounded-full" 
              />
              <motion.span 
                animate={{ height: ["12px", "6px", "24px", "10px", "12px"] }} 
                transition={{ repeat: Infinity, duration: 0.7, ease: "easeInOut", delay: 0.1 }} 
                className="w-1 bg-amber-400 rounded-full" 
              />
              <motion.span 
                animate={{ height: ["8px", "22px", "14px", "6px", "8px"] }} 
                transition={{ repeat: Infinity, duration: 0.9, ease: "easeInOut", delay: 0.2 }} 
                className="w-1 bg-amber-400 rounded-full" 
              />
              <motion.span 
                animate={{ height: ["16px", "4px", "18px", "24px", "16px"] }} 
                transition={{ repeat: Infinity, duration: 0.75, ease: "easeInOut", delay: 0.15 }} 
                className="w-1 bg-emerald-400 rounded-full" 
              />
              <motion.span 
                animate={{ height: ["6px", "18px", "8px", "14px", "6px"] }} 
                transition={{ repeat: Infinity, duration: 0.85, ease: "easeInOut", delay: 0.05 }} 
                className="w-1 bg-amber-400 rounded-full" 
              />
            </div>
          </motion.div>
        )}

        {/* Quick Keyword 1-Tap Exploration Pills */}
        {quickKeywords.length > 0 && !value && (
          <div 
            className="mt-3.5 flex items-center space-x-2 overflow-x-auto scrollbar-none pb-1 pt-1"
            style={{ transform: "translateZ(20px)" }}
          >
            <span className="text-[10px] font-mono font-black uppercase tracking-wider text-gray-400 shrink-0 flex items-center space-x-1">
              <Flame className="w-3 h-3 text-amber-400" />
              <span>Trending:</span>
            </span>
            {quickKeywords.map((item, idx) => (
              <motion.button
                key={`${sectionId}-kw-${idx}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => onChange(item.query)}
                className={`px-3 py-1 rounded-xl text-[11px] font-bold border transition-all cursor-pointer shrink-0 flex items-center space-x-1 bg-black/60 border-white/10 text-gray-300 hover:text-white hover:border-white/20`}
              >
                {item.icon && <span>{item.icon}</span>}
                <span>{item.label}</span>
              </motion.button>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Section3DSearchBar;
