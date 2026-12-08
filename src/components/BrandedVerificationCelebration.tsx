import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Film,
  Sparkles,
  CheckCircle2,
  Tv,
  Download,
  Zap,
  Radio,
  MessageSquare,
  Search,
  Layers,
  ArrowRight,
  Crown,
  Play,
  Mail,
  ShieldCheck,
  ChevronRight,
  Headphones,
  Award,
  Globe
} from "lucide-react";

interface BrandedVerificationCelebrationProps {
  userEmail?: string;
  userName?: string;
  onEnterCinema: () => void;
  onOpenEmailPreview?: () => void;
}

export default function BrandedVerificationCelebration({
  userEmail = "VIP Member",
  userName,
  onEnterCinema,
  onOpenEmailPreview
}: BrandedVerificationCelebrationProps) {
  const [activeTab, setActiveTab] = useState<"welcome" | "features" | "guide">("welcome");
  const [copiedLink, setCopiedLink] = useState(false);

  const displayName = userName || userEmail.split("@")[0] || "VIP Streamer";

  // Play subtle celebratory audio chime
  useEffect(() => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const playNote = (freq: number, delay: number, dur: number) => {
        setTimeout(() => {
          try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + dur);
          } catch (e) {}
        }, delay);
      };
      playNote(523.25, 100, 0.4); // C5
      playNote(659.25, 300, 0.4); // E5
      playNote(783.99, 500, 0.4); // G5
      playNote(1046.5, 750, 0.8); // C6 Fanfare
    } catch (e) {}
  }, []);

  const featuresList = [
    {
      id: "servers",
      icon: Zap,
      title: "9 Edge Streaming Nodes",
      color: "from-amber-500 to-amber-500",
      badge: "Zero Buffering",
      desc: "Instant multi-server switching across VidLink PRO, VidSrc Fast, AutoEmbed, VidFast 4K, 2Embed VIP, NontonGo, VidRock, VidSrc TO & MoviesAPI."
    },
    {
      id: "asian",
      icon: Globe,
      title: "Asian Drama & Anime Vault",
      color: "from-amber-500 to-amber-500",
      badge: "C-Drama & K-Drama",
      desc: "Thousands of Chinese Wuxia/Xianxia historical legends, Korean drama blockbusters, and Japanese Anime in 4K UHD."
    },
    {
      id: "djafro",
      icon: Headphones,
      title: "DJ Afro & African Cinema",
      color: "from-emerald-500 to-amber-500",
      badge: "Kenyan Classics",
      desc: "High-energy East African movie commentaries from DJ Afro Amigos, DJ Smith, DJ Sky, and DJ Migo with synced audio."
    },
    {
      id: "download",
      icon: Download,
      title: "Universal Video Downloader",
      color: "from-amber-500 to-amber-500",
      badge: "Offline MP4 / MKV",
      desc: "Extract direct high-speed video links from Wootly, Luluvdo, AV1 Opus and Doodstream to save videos for offline watching."
    },
    {
      id: "tvcast",
      icon: Tv,
      title: "Smart TV Room Sync",
      color: "from-amber-500 to-amber-500",
      badge: "Wireless Pairing",
      desc: "Cast directly to any Smart TV using a simple 6-digit numeric pairing code, or watch simultaneously with friends in live sync rooms."
    },
    {
      id: "ai",
      icon: MessageSquare,
      title: "Popcorn AI Assistant",
      color: "from-amber-500 to-amber-500",
      badge: "Live Subtitles",
      desc: "Real-time AI movie recommendations and live multi-language subtitle translation (English, Swahili, Spanish, French)."
    }
  ];

  const guideSteps = [
    {
      step: "01",
      title: "Explore & Instant Search",
      desc: "Use the top search bar or quick genre chips (Hollywood, K-Drama, C-Drama, DJ Afro, Zombie, Anime) to locate any title in milliseconds.",
      icon: Search,
      badgeColor: "text-amber-400 border-amber-500/30 bg-amber-500/10"
    },
    {
      step: "02",
      title: "Buffer-Free Server Switching",
      desc: "Hit 'Watch Now' on any movie or TV series. If a server is slow or blank on your browser, tap 'Next Fast Node' (Servers 1 through 9) or 'Open Stream Direct' for instant playback.",
      icon: Layers,
      badgeColor: "text-amber-400 border-amber-500/30 bg-amber-500/10"
    },
    {
      step: "03",
      title: "Download for Offline Viewing",
      desc: "Click 'Download Engine' under any title to copy direct MP4 links or launch downloads compatible with IDM, ADM, and mobile browsers.",
      icon: Download,
      badgeColor: "text-amber-400 border-amber-500/30 bg-amber-500/10"
    },
    {
      step: "04",
      title: "Wireless Smart TV Casting",
      desc: "Open 'TV Room / Sync Room' in the top bar. Open the app on your TV browser, grab the 6-digit pair code, and enter it on your phone to cast immediately.",
      icon: Tv,
      badgeColor: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
    },
    {
      step: "05",
      title: "24/7 CEO & AI Support",
      desc: "Need any movie added or stream fixed? Tap Popcorn AI in the bottom right or message CEO Ian Mwangangi (+254713020146 / mutinditechnologies@gmail.com).",
      icon: MessageSquare,
      badgeColor: "text-amber-400 border-amber-500/30 bg-amber-500/10"
    }
  ];

  return (
    <div className="fixed inset-0 z-[10000] bg-[#07070c] text-white overflow-y-auto flex flex-col items-center justify-start p-4 sm:p-6 md:p-10 selection:bg-amber-500 selection:text-black">
      
      {/* Ambient background glow elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-amber-500/20 via-amber-500/10 to-transparent blur-[140px] rounded-full" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-amber-500/10 blur-[130px] rounded-full" />
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-amber-500/15 blur-[150px] rounded-full" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
      </div>

      {/* Main Container Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative w-full max-w-4xl bg-[#0c0d16]/95 border border-amber-500/30 rounded-3xl p-6 sm:p-8 md:p-12 shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(6,182,212,0.15)] backdrop-blur-2xl my-auto z-10"
      >
        
        {/* Top Celebration Badge & Brand Banner */}
        <div className="flex flex-col items-center text-center space-y-4 mb-8">
          
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500/20 via-amber-500/20 to-emerald-500/20 border border-amber-400/40 px-4 py-1.5 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.3)] animate-pulse">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span className="text-xs font-black uppercase tracking-widest text-amber-300 font-mono">
              Official Email Verification Success • VIP Pass Active
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white uppercase flex items-center justify-center gap-3 flex-wrap">
              <span>🍿 MOVIE</span>
              <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
                ARENA
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-amber-200/70 font-mono uppercase tracking-wider">
              Ultra HD Cinema • Sports Stadium • Nature Documentaries • Smart TV Sync
            </p>
          </div>

          {/* User Confirmation Callout */}
          <div className="w-full bg-gradient-to-r from-[#0d1018] via-[#0d1018] to-emerald-950/40 border border-amber-500/40 rounded-2xl p-5 sm:p-6 shadow-inner text-left sm:text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-amber-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-emerald-500/30">
                <CheckCircle2 className="w-8 h-8 text-white stroke-[2.5]" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-white">
                  Welcome to the Family, <span className="text-amber-300">{displayName}</span>! 🎉
                </h2>
                <p className="text-xs sm:text-sm text-zinc-300 mt-1 leading-relaxed">
                  Your email (<span className="text-amber-400 font-mono">{userEmail}</span>) is now officially confirmed. You have unlocked unlimited, zero-buffering 4K streaming access!
                </p>
              </div>
            </div>

            {/* Perks Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5 pt-4 border-t border-amber-500/20">
              <div className="bg-black/40 border border-white/5 rounded-xl p-2.5 text-center">
                <span className="text-[10px] font-mono text-amber-400 font-bold block">🎁 WELCOME BONUS</span>
                <span className="text-xs font-black text-white">+2,500 VIP Points</span>
              </div>
              <div className="bg-black/40 border border-white/5 rounded-xl p-2.5 text-center">
                <span className="text-[10px] font-mono text-amber-400 font-bold block">⚡ STREAM SPEED</span>
                <span className="text-xs font-black text-white">9 Edge Nodes</span>
              </div>
              <div className="bg-black/40 border border-white/5 rounded-xl p-2.5 text-center">
                <span className="text-[10px] font-mono text-emerald-400 font-bold block">📥 OFFLINE DOWNLOADS</span>
                <span className="text-xs font-black text-white">Direct MP4 Engine</span>
              </div>
              <div className="bg-black/40 border border-white/5 rounded-xl p-2.5 text-center">
                <span className="text-[10px] font-mono text-amber-400 font-bold block">📡 CASTING</span>
                <span className="text-xs font-black text-white">Smart TV Pairing</span>
              </div>
            </div>

          </div>
        </div>

        {/* Navigation Tabs (Welcome Overview, Features, Navigation Guide) */}
        <div className="flex items-center justify-center gap-2 mb-6 border-b border-white/10 pb-4 flex-wrap">
          <button
            onClick={() => setActiveTab("welcome")}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === "welcome"
                ? "bg-amber-500 text-black shadow-lg shadow-amber-500/30 font-black scale-105"
                : "bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
            }`}
          >
            <Crown className="w-3.5 h-3.5" />
            <span>VIP Overview</span>
          </button>
          
          <button
            onClick={() => setActiveTab("features")}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === "features"
                ? "bg-amber-500 text-black shadow-lg shadow-amber-500/30 font-black scale-105"
                : "bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Platform Features</span>
          </button>

          <button
            onClick={() => setActiveTab("guide")}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === "guide"
                ? "bg-amber-500 text-black shadow-lg shadow-amber-500/30 font-black scale-105"
                : "bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>App Navigation Guide</span>
          </button>
        </div>

        {/* Tab Content Display */}
        <div className="min-h-[260px] mb-8">
          
          {/* TAB 1: VIP WELCOME OVERVIEW */}
          {activeTab === "welcome" && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="bg-black/40 border border-white/10 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>Your Account is Fully Protected</span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    By verifying your email, your custom watchlist, watch history, synchronized TV room pairing codes, and VIP points are safely linked to your personal cloud profile.
                  </p>
                  <div className="text-[11px] text-zinc-400 bg-white/5 p-2.5 rounded-lg border border-white/5 font-mono">
                    ✓ Authenticated ID: <span className="text-amber-300">{userEmail}</span><br/>
                    ✓ Membership Status: <span className="text-amber-400 font-bold">Lifetime VIP Streaming Pass</span>
                  </div>
                </div>

                <div className="bg-black/40 border border-white/10 rounded-2xl p-5 space-y-3">
                  <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span>Dedicated Creator & Support Access</span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Movie Arena is engineered with continuous updates. If you ever need a missing movie or encounter any playback issue, our team is available 24/7.
                  </p>
                  <div className="text-[11px] text-zinc-300 bg-white/5 p-2.5 rounded-lg border border-white/5 font-mono space-y-1">
                    <div>📱 CEO WhatsApp: <span className="text-emerald-400 font-bold">+254713020146</span></div>
                    <div>✉️ Direct Email: <span className="text-amber-300">mutinditechnologies@gmail.com</span></div>
                  </div>
                </div>

              </div>

              {/* Fast Start Banner */}
              <div className="bg-gradient-to-r from-[#0d1018] to-[#0d1018] border border-amber-500/20 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-amber-500/20 rounded-xl text-amber-300">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Ready to Dive into Cinema?</h4>
                    <p className="text-[11px] text-zinc-300">Over 50,000+ Movies, Asian Dramas, and Animation Sagas are waiting for you.</p>
                  </div>
                </div>
                
                {onOpenEmailPreview && (
                  <button
                    onClick={onOpenEmailPreview}
                    className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-amber-300 text-xs font-bold rounded-xl border border-amber-500/30 transition-all flex items-center space-x-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>View Branded Welcome Email</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {/* TAB 2: PLATFORM FEATURES */}
          {activeTab === "features" && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5"
            >
              {featuresList.map((f) => {
                const IconComponent = f.icon;
                return (
                  <div
                    key={f.id}
                    className="bg-black/50 border border-white/10 hover:border-amber-500/40 rounded-2xl p-4 transition-all hover:bg-black/70 flex flex-col justify-between space-y-2 group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white shadow-md`}>
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-mono font-bold text-amber-300 bg-neutral-900/60 border border-amber-500/30 px-2 py-0.5 rounded-full">
                          {f.badge}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors">
                        {f.title}
                      </h4>
                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {/* TAB 3: APP NAVIGATION GUIDE */}
          {activeTab === "guide" && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-3"
            >
              {guideSteps.map((step) => {
                const StepIcon = step.icon;
                return (
                  <div
                    key={step.step}
                    className="bg-black/40 border border-white/10 rounded-2xl p-3.5 sm:p-4 flex items-start space-x-3.5 transition-all hover:border-amber-500/30"
                  >
                    <div className="flex flex-col items-center justify-center flex-shrink-0">
                      <span className={`text-xs font-mono font-black border px-2 py-1 rounded-lg ${step.badgeColor}`}>
                        {step.step}
                      </span>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center space-x-2">
                        <StepIcon className="w-3.5 h-3.5 text-amber-400" />
                        <h4 className="text-xs font-bold text-white">{step.title}</h4>
                      </div>
                      <p className="text-[11.5px] text-zinc-300 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

        </div>

        {/* Bottom Call to Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
          
          <div className="text-xs text-zinc-400 text-center sm:text-left">
            <span className="text-white font-bold">Movie Arena</span> • High Speed Cinema Engine
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-center">
            {onOpenEmailPreview && (
              <button
                onClick={onOpenEmailPreview}
                className="px-4 py-3 bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white rounded-2xl text-xs font-bold transition-all border border-white/10 cursor-pointer flex items-center space-x-1.5"
              >
                <Mail className="w-4 h-4 text-amber-400" />
                <span>Branded Email</span>
              </button>
            )}

            <button
              onClick={onEnterCinema}
              className="flex-1 sm:flex-none px-8 py-3.5 bg-gradient-to-r from-amber-500 via-amber-500 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-black font-black text-xs uppercase tracking-wider rounded-2xl transition-all shadow-[0_0_30px_rgba(6,182,212,0.5)] active:scale-95 cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>ENTER CINEMA LOUNGE</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </motion.div>

    </div>
  );
}
