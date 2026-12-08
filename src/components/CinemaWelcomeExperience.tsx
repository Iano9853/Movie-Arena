import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Film, 
  Sparkles, 
  Crown, 
  Zap, 
  Tv, 
  Volume2, 
  VolumeX, 
  Play, 
  CheckCircle2, 
  Award,
  ChevronRight,
  Clapperboard
} from "lucide-react";

interface CinemaWelcomeExperienceProps {
  user: any;
  profile: any;
  onEnterApp: () => void;
}

export default function CinemaWelcomeExperience({ 
  user, 
  profile, 
  onEnterApp 
}: CinemaWelcomeExperienceProps) {
  const [countdown, setCountdown] = useState<number | string>(3);
  const [phase, setPhase] = useState<"curtains" | "countdown" | "premiere" | "welcome">("curtains");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [secondsRemaining, setSecondsRemaining] = useState(8);

  const displayName = profile?.fullName || user?.displayName || user?.email?.split("@")[0] || "VIP Member";

  // Play subtle web audio sound effects if enabled
  const playCinemaChime = (freq: number = 440, type: OscillatorType = "sine", duration: number = 0.4) => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // Audio context might be restricted before interaction
    }
  };

  // Cinema sequence orchestrator
  useEffect(() => {
    // 1. Curtains open
    const t1 = setTimeout(() => {
      setPhase("countdown");
      playCinemaChime(523.25, "triangle", 0.3); // C5
    }, 1200);

    // 2. Countdown 3... 2... 1...
    const t2 = setTimeout(() => {
      setCountdown(2);
      playCinemaChime(587.33, "triangle", 0.3); // D5
    }, 2200);

    const t3 = setTimeout(() => {
      setCountdown(1);
      playCinemaChime(659.25, "triangle", 0.3); // E5
    }, 3200);

    const t4 = setTimeout(() => {
      setPhase("premiere");
      setCountdown("🎬");
      playCinemaChime(880, "sine", 0.8); // A5 fanfare
    }, 4200);

    // 3. Grand Welcome on Screen
    const t5 = setTimeout(() => {
      setPhase("welcome");
      playCinemaChime(1046.5, "sine", 1.2); // C6 chord
    }, 5200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  // Auto-launch countdown once welcome screen is revealed
  useEffect(() => {
    if (phase !== "welcome") return;
    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onEnterApp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase, onEnterApp]);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#030408] text-white flex flex-col items-center justify-between select-none">
      
      {/* Sound Toggle Header */}
      <div className="w-full z-40 px-6 py-4 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-black">
            J
          </div>
          <div>
            <span className="text-xs font-black tracking-widest uppercase bg-gradient-to-r from-amber-300 via-amber-400 to-amber-400 bg-clip-text text-transparent font-mono">
              Movie Arena Cinema 3D
            </span>
            <p className="text-[10px] text-zinc-400 font-mono">VIP Premiere Screening Stage</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-zinc-300 text-xs flex items-center gap-1.5 transition-all cursor-pointer"
            title={soundEnabled ? "Mute audio" : "Enable sound"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-zinc-500" />}
            <span className="text-[11px] font-mono hidden sm:inline">{soundEnabled ? "Audio Active" : "Muted"}</span>
          </button>

          <button
            onClick={onEnterApp}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-black uppercase tracking-wider text-white flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <span>Skip to Hub</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 3D Cinema Theater Chamber */}
      <div className="relative w-full flex-1 flex flex-col items-center justify-center perspective-[1200px] overflow-hidden px-4">
        
        {/* Overhead Projector Light Beam */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[550px] pointer-events-none opacity-40"
          style={{
            background: "conic-gradient(from 180deg at 50% 0%, rgba(255, 230, 180, 0.25) 0deg, rgba(6, 182, 212, 0.15) 30deg, transparent 60deg, transparent 300deg, rgba(244, 63, 94, 0.15) 330deg, rgba(255, 230, 180, 0.25) 360deg)",
            filter: "blur(20px)",
            transform: "perspective(800px) rotateX(25deg)"
          }}
        />

        {/* Ambient Projector Dust Particles Effect */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffd700_1px,transparent_1px)] [background-size:24px_24px] animate-pulse" />

        {/* 3D Curved Cinema Screen Frame */}
        <motion.div 
          initial={{ scale: 0.85, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative w-full max-w-4xl aspect-[16/9] max-h-[62vh] rounded-[2.5rem] bg-gradient-to-b from-zinc-950 via-[#0a0d16] to-[#04060b] border-4 border-zinc-800/80 shadow-[0_20px_90px_rgba(0,0,0,0.95),0_0_80px_rgba(245,158,11,0.18)] flex flex-col items-center justify-center p-6 text-center overflow-hidden z-20"
          style={{
            transform: "rotateX(2deg) scale(1.02)",
            boxShadow: "0 0 100px rgba(245, 158, 11, 0.15), inset 0 0 50px rgba(0,0,0,0.8)"
          }}
        >
          {/* Cinema Screen Inner Glow Edge */}
          <div className="absolute inset-0 border border-white/20 rounded-[2.2rem] pointer-events-none" />

          {/* Film Grain & Scanline Overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,1)_51%)] bg-[size:100%_4px]" />

          {/* SCREEN CONTENT: Curtains Animation */}
          <AnimatePresence>
            {phase === "curtains" && (
              <motion.div 
                key="curtains"
                className="absolute inset-0 flex z-30 pointer-events-none"
              >
                {/* Left Velvet Curtain */}
                <motion.div 
                  initial={{ x: 0 }}
                  animate={{ x: "-100%" }}
                  transition={{ duration: 1.8, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
                  className="w-1/2 h-full bg-gradient-to-r from-red-950 via-[#0d1018] to-red-800 border-r-4 border-amber-500/50 shadow-2xl relative overflow-hidden flex items-center justify-end pr-6"
                >
                  <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(90deg,#000,#000_15px,transparent_15px,transparent_30px)]" />
                  <span className="text-4xl">🎭</span>
                </motion.div>

                {/* Right Velvet Curtain */}
                <motion.div 
                  initial={{ x: 0 }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.8, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
                  className="w-1/2 h-full bg-gradient-to-l from-red-950 via-[#0d1018] to-red-800 border-l-4 border-amber-500/50 shadow-2xl relative overflow-hidden flex items-center justify-start pl-6"
                >
                  <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(90deg,#000,#000_15px,transparent_15px,transparent_30px)]" />
                  <span className="text-4xl">🍿</span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* SCREEN CONTENT: Vintage Film Countdown */}
          <AnimatePresence mode="wait">
            {(phase === "countdown" || phase === "premiere") && (
              <motion.div
                key={`countdown-${countdown}`}
                initial={{ scale: 0.2, opacity: 0, rotate: -20 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 1.6, opacity: 0, rotate: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex flex-col items-center justify-center z-10 space-y-4"
              >
                {/* 3D Film Leader Target Reticle */}
                <div className="relative w-36 h-36 rounded-full border-4 border-amber-400/80 flex items-center justify-center shadow-[0_0_40px_rgba(245,158,11,0.5)]">
                  <div className="absolute inset-2 rounded-full border border-dashed border-amber-400/60 animate-spin" style={{ animationDuration: '6s' }} />
                  <div className="absolute w-full h-[2px] bg-amber-400/40" />
                  <div className="absolute h-full w-[2px] bg-amber-400/40" />
                  <span className="text-6xl sm:text-7xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-b from-white via-amber-200 to-amber-500 drop-shadow-[0_4px_20px_rgba(245,158,11,0.8)]">
                    {countdown}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold tracking-widest uppercase text-amber-300/80">
                  {phase === "countdown" ? "Calibrating 4K Projection..." : "Movie Arena Ready 🎬"}
                </span>
              </motion.div>
            )}

            {/* SCREEN CONTENT: GRAND WELCOME TO MOVIE ARENA */}
            {phase === "welcome" && (
              <motion.div
                key="welcome-banner"
                initial={{ opacity: 0, scale: 0.85, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="flex flex-col items-center justify-center z-10 max-w-2xl px-4 space-y-4"
              >
                {/* Top VIP Marquee Header */}
                <motion.div 
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40 shadow-lg"
                >
                  <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
                  <span className="text-xs font-black uppercase tracking-widest text-amber-300 font-mono">
                    VIP PREMIERE ACCESS GRANTED
                  </span>
                  <Crown className="w-4 h-4 text-amber-400" />
                </motion.div>

                {/* Main Big Welcome Title */}
                <motion.h1 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white font-display leading-tight"
                >
                  Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">Movie Arena</span>,
                  <br />
                  <span className="text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.4)]">{displayName}!</span>
                </motion.h1>

                {/* VIP Rewards & Perks Banner */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="grid grid-cols-3 gap-2 sm:gap-3 w-full max-w-lg pt-1"
                >
                  <div className="p-2.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex flex-col items-center text-center">
                    <Award className="w-4 h-4 text-amber-400 mb-1" />
                    <span className="text-[11px] font-black text-amber-300 font-mono">+2,500 PTS</span>
                    <span className="text-[9px] text-zinc-400 uppercase">VIP Bonus</span>
                  </div>

                  <div className="p-2.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex flex-col items-center text-center">
                    <Film className="w-4 h-4 text-amber-400 mb-1" />
                    <span className="text-[11px] font-black text-amber-300 font-mono">UNLIMITED</span>
                    <span className="text-[9px] text-zinc-400 uppercase">Full Movies & TV</span>
                  </div>

                  <div className="p-2.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex flex-col items-center text-center">
                    <Tv className="w-4 h-4 text-amber-400 mb-1" />
                    <span className="text-[11px] font-black text-amber-300 font-mono">SWAHILI DUBS</span>
                    <span className="text-[9px] text-zinc-400 uppercase">DJ Afro & Mapacha</span>
                  </div>
                </motion.div>

                {/* Enter Action Button */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="pt-2 flex flex-col sm:flex-row items-center gap-3 w-full max-w-sm"
                >
                  <button
                    id="cinema-enter-now-button"
                    onClick={onEnterApp}
                    className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-500 to-amber-600 text-black font-black text-xs sm:text-sm tracking-wider uppercase shadow-[0_8px_30px_rgba(245,158,11,0.5)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer group"
                  >
                    <Play className="w-4 h-4 fill-black text-black transition-transform group-hover:scale-110" />
                    <span>Take Your Front-Row Seat</span>
                    <span className="text-[10px] bg-black/20 text-black px-2 py-0.5 rounded-md font-mono font-bold">
                      ({secondsRemaining}s)
                    </span>
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* 3D Cinema Theater Seating Rows Silhouette */}
        <div className="w-full max-w-5xl mt-[-20px] flex flex-col items-center relative z-10 pointer-events-none opacity-80">
          {/* Row 1 (Back seats) */}
          <div className="flex justify-center gap-3 sm:gap-4 w-full px-6 opacity-30">
            {[...Array(12)].map((_, i) => (
              <div key={`r1-${i}`} className="w-8 sm:w-12 h-6 sm:h-8 rounded-t-xl bg-gradient-to-t from-red-950 to-red-900 border-t border-red-800/40" />
            ))}
          </div>
          {/* Row 2 (Middle seats) */}
          <div className="flex justify-center gap-4 sm:gap-6 w-full px-4 mt-[-10px] opacity-60">
            {[...Array(10)].map((_, i) => (
              <div key={`r2-${i}`} className="w-10 sm:w-14 h-8 sm:h-10 rounded-t-xl bg-gradient-to-t from-red-950 to-red-800 border-t border-red-700/50 shadow-lg" />
            ))}
          </div>
          {/* Row 3 (Front VIP seats) */}
          <div className="flex justify-center gap-5 sm:gap-8 w-full px-2 mt-[-12px] opacity-90">
            {[...Array(8)].map((_, i) => (
              <div key={`r3-${i}`} className="w-12 sm:w-18 h-10 sm:h-12 rounded-t-2xl bg-gradient-to-t from-red-950 via-red-900 to-red-700 border-t-2 border-amber-500/40 shadow-2xl flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-amber-500/20" />
              </div>
            ))}
          </div>
          {/* Floor aisle ambient glow line */}
          <div className="w-full h-2 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent mt-1" />
        </div>

      </div>

      {/* Bottom Footer Info */}
      <div className="w-full z-40 px-6 py-3 text-center text-[10px] text-zinc-400 font-mono border-t border-white/5 bg-black/60">
        Continuous Dolby 4K Streaming & Swahili DJ Dub Audio Engine • Built with ❤️ for Cinema Enthusiasts
      </div>

    </div>
  );
}
