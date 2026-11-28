import React, { useState, useEffect, useRef } from "react";
import { 
  Shield, Check, Play, Pause, Volume2, VolumeX, HelpCircle, 
  Languages, Subtitles, HelpCircle as GuideIcon, Sparkles, Sliders, Laptop, Film, Zap
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { setMasterAudioGain, setDialogueClarifier, maximizeMovieVolume } from "../utils/audioBooster";

interface AdShieldCinemaHUDProps {
  title: string;
  onBrightnessChange?: (brightness: number) => void;
  onAdShieldToggle?: (active: boolean) => void;
  onLanguageChange?: (lang: string) => void;
  onSubtitleChange?: (sub: string) => void;
  onPlayToggle?: (playing: boolean) => void;
  onFullscreenToggle?: () => void;
  onSeekBackward?: () => void;
  isStrictAdblockActive?: boolean;
  onStrictAdblockToggle?: (active: boolean) => void;
  isAmbientGlowActive?: boolean;
  onAmbientGlowToggle?: (active: boolean) => void;
  ambientGlowColor?: "cyan" | "purple" | "blue" | "gold" | "rose" | "emerald" | "crimson" | "amber" | "indigo" | "sunset" | "aurora" | "plasma" | "dynamic";
  onAmbientGlowColorChange?: (color: "cyan" | "purple" | "blue" | "gold" | "rose" | "emerald" | "crimson" | "amber" | "indigo" | "sunset" | "aurora" | "plasma" | "dynamic") => void;
  ambientGlowIntensity?: number;
  onAmbientGlowIntensityChange?: (intensity: number) => void;
  ambilightPulseMode?: "slow" | "music" | "bass" | "theater" | "off";
  onAmbilightPulseModeChange?: (mode: "slow" | "music" | "bass" | "theater" | "off") => void;
  cinematicScene?: "dialogue" | "suspense" | "action" | "landscape";
  ambientGlowStyle?: "classic" | "split" | "quad-zone" | "aurora-borealis" | "nebula-lava";
  onAmbientGlowStyleChange?: (style: "classic" | "split" | "quad-zone" | "aurora-borealis" | "nebula-lava") => void;
  isAiDirectorActive?: boolean;
  onAiDirectorToggle?: (active: boolean) => void;
  aiDirectorLog?: string;
  onReplayIntro?: () => void;
}

export default function AdShieldCinemaHUD({ 
  title, 
  onBrightnessChange, 
  onAdShieldToggle,
  onLanguageChange,
  onSubtitleChange,
  onPlayToggle,
  onFullscreenToggle,
  onSeekBackward,
  isStrictAdblockActive = false,
  onStrictAdblockToggle,
  isAmbientGlowActive = true,
  onAmbientGlowToggle,
  ambientGlowColor = "cyan",
  onAmbientGlowColorChange,
  ambientGlowIntensity = 100,
  onAmbientGlowIntensityChange,
  ambilightPulseMode = "theater",
  onAmbilightPulseModeChange,
  cinematicScene = "dialogue",
  ambientGlowStyle = "classic",
  onAmbientGlowStyleChange,
  isAiDirectorActive = true,
  onAiDirectorToggle,
  aiDirectorLog = "AI Director: Standby",
  onReplayIntro
}: AdShieldCinemaHUDProps) {
  // Toggle states
  const [shieldActive, setShieldActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(300); // Default to 300% Super Cinema Boost for loud, punchy film audio
  const [isDialogueClarifierActive, setIsDialogueClarifierActive] = useState(true);
  const [brightness, setBrightness] = useState(100);
  const [selectedLanguage, setSelectedLanguage] = useState("Original (English)");
  const [selectedSubtitle, setSelectedSubtitle] = useState("Off");

  useEffect(() => {
    // Automatically apply 300% volume gain boost on cinema player load
    setMasterAudioGain(3.0);
    setDialogueClarifier(true);
  }, []);

  const handleVolumeBoost = (val: number) => {
    setVolume(val);
    setMasterAudioGain(val / 100);
    triggerAlert(`🔊 Cinema Master Sound Booster: ${val}% Gain Active! (Maximized for clear dialogue)`);
  };

  const handleQuickMaxSound = () => {
    const maxVal = maximizeMovieVolume();
    setVolume(maxVal);
    setIsDialogueClarifierActive(true);
    triggerAlert("⚡ MAXIMUM CINEMA SOUND ACTIVATED! 300% Gain & Vocal Clarifier ON! If watching on an embed server, also slide its internal player volume to 100%!");
  };
  
  // Tab panels in selector console
  const [activeMenu, setActiveMenu] = useState<"audio" | "subs" | "help" | "ambient" | null>(null);
  const [alertMsg, setAlertMsg] = useState<string | null>(null);
  const alertTimeoutRef = useRef<any>(null);

  const triggerAlert = (msg: string) => {
    setAlertMsg(msg);
    if (alertTimeoutRef.current) clearTimeout(alertTimeoutRef.current);
    alertTimeoutRef.current = setTimeout(() => {
      setAlertMsg(null);
    }, 3000);
  };

  const handleShieldToggle = () => {
    const nextState = !shieldActive;
    setShieldActive(nextState);
    if (onAdShieldToggle) {
      onAdShieldToggle(nextState);
    }
    triggerAlert(
      nextState 
        ? "🛡️ AD SHIELD LOCKED: Accidental touch-blocker activated over player! Zero popups!" 
        : "🔓 AD SHIELD UNLOCKED: Direct touches allowed for choosing native controls!"
    );
  };

  const handleBrightnessSlider = (val: number) => {
    setBrightness(val);
    if (onBrightnessChange) {
      onBrightnessChange(val);
    }
  };

  const handleLanguageSelect = (lang: string) => {
    setSelectedLanguage(lang);
    setActiveMenu(null);
    if (onLanguageChange) {
      onLanguageChange(lang);
    }
    
    if (lang.includes("DJ Afro") || lang.includes("DJ Smith") || lang.includes("DJ Migo")) {
      triggerAlert(`🎙️ Commentary Enabled: '${lang}' initialized! Enjoy the hilarious voice narration.`);
    } else {
      triggerAlert(`🔊 Track swapped to: ${lang}. (See Settings gear in player for native changes)`);
    }
  };

  const handleSubtitleSelect = (sub: string) => {
    setSelectedSubtitle(sub);
    setActiveMenu(null);
    if (onSubtitleChange) {
      onSubtitleChange(sub);
    }
    triggerAlert(`📝 Subtitles: '${sub}' loaded.`);
  };

  // Supported languages list including custom regional DJ commentaries
  const LANGUAGES = [
    { name: "Original (English)", label: "Raw Studio English Feed" },
    { name: "Swahili Commentary (DJ Afro Edition)", desc: "🔥 Ultimate funny vernacular translation active" },
    { name: "Swahili Commentary (DJ Smith)", desc: "⚡ Fast-paced tactical kinetic voice overlay" },
    { name: "Swahili Commentary (DJ Migo Edition)", desc: "🚀 Cinematic premium commentary" },
    { name: "Multi-Audio (Spanish Stream)", label: "Dubbed Latin Track (Recommended Server 3)" },
    { name: "Multi-Audio (French Stream)", label: "European French Dub (Recommended Server 6)" }
  ];

  const SUBTITLES = [
    { name: "Off", desc: "Pure audio-only mode" },
    { name: "English [CC]", desc: "Full closed captions" },
    { name: "Kiswahili [Auto]", desc: "Standard Swahili translation text" },
    { name: "Spanish CC", desc: "Subtítulos en español" }
  ];

  return (
    <div 
      id="ad-shield-player-hud"
      className="w-full bg-gradient-to-b from-[#0c0f17] to-[#040608] border border-white/10 rounded-xl p-4 space-y-4 shadow-xl select-none"
    >
      {/* ⚠️ SPECIAL PROMISE NOTICE */}
      <div className="bg-gradient-to-r from-red-950/40 via-[#0c0f17] to-red-950/40 border border-red-500/20 p-3 rounded-lg text-[11px] text-zinc-300 leading-normal flex items-start space-x-2.5">
        <span className="text-lg shrink-0">🍿</span>
        <div>
          <strong className="text-red-400">Movie Arena Zero-Ad Promise:</strong> Currently we can't support pure absolute ad-blocking natively due to streaming host restrictions, but we promise a zero-ad session! Just click the <strong className="text-white hover:underline cursor-pointer">"X"</strong> whenever an overlay ad appears. You only have to do this **twice** and that's it! After those two clicks, your player will play perfectly uninterrupted!
        </div>
      </div>

      {/* 🔊 CINEMA AUDIO AMPLIFIER & DIALOGUE BOOST NOTICE */}
      <div className="bg-gradient-to-r from-emerald-950/40 via-[#0c0f17] to-cyan-950/40 border border-emerald-500/20 p-2.5 rounded-lg text-[11px] text-zinc-300 flex items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <span className="text-base shrink-0 animate-pulse">🔊</span>
          <div>
            <span className="text-emerald-400 font-bold uppercase tracking-wider text-[10px]">Cinema Audio Booster (Active 300%): </span>
            <span className="text-gray-300 text-[10px]">Quiet movie audio is amplified with speech clarifier EQ. If using Server 1-6 embed, also make sure its internal video sound icon is unmuted and set to 100%!</span>
          </div>
        </div>
        <button
          onClick={handleQuickMaxSound}
          className="shrink-0 px-2.5 py-1 rounded bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 font-mono font-bold text-[9px] uppercase tracking-wider transition-all cursor-pointer"
        >
          ⚡ Boost 300%
        </button>
      </div>

      {/* Toast alert banner layout inside HUD console */}
      <AnimatePresence>
        {alertMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            className="p-3 bg-red-600/20 border border-red-500/40 rounded-lg text-[#ef4444] text-xs font-semibold flex items-center space-x-2 shadow-md"
          >
            <Sparkles className="w-4 h-4 text-rose-400 shrink-0 animate-spin" />
            <span className="font-sans font-medium text-white">{alertMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP CONSOLE WRAPPER - Live info & Action Status switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-3">
        
        {/* Playback Stats meta labels */}
        <div className="text-left space-y-1">
          <div className="flex items-center space-x-1.5">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[9px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest bg-emerald-950/35 px-2 py-0.5 rounded border border-emerald-500/10">
              Direct Cinema Live Feed
            </span>
          </div>
          <h4 className="text-xs font-extrabold text-[#f3f4f6]" title={title}>
            🎥 CONTROL CONSOLE: {title || "NOW PLAYING"}
          </h4>
        </div>

        {/* Ad Controls Toggles flex container */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Ad-Blocker Lock Switcher Toggle */}
          <button
            onClick={handleShieldToggle}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase tracking-wider transition-all duration-300 shadow cursor-pointer ${
              shieldActive 
                ? "bg-emerald-600/20 border-emerald-500/40 text-emerald-400 hover:bg-emerald-600/30" 
                : "bg-red-600/20 border-red-500/40 text-red-400 hover:bg-red-600/30"
            }`}
            title="Locks player mouse clicks to protect you from redirection ads"
          >
            <Shield className={`w-3.5 h-3.5 ${shieldActive ? "animate-pulse" : ""}`} />
            <span>AD-SHIELD OVERLAY: {shieldActive ? "🔒 INSTANT LOCK (NO DIRECT CLICK)" : "🔓 CHOOSE SETTINGS"}</span>
          </button>

          {/* Strict Browser-level Sandbox ad blocker toggle */}
          <button
            onClick={() => {
              const next = !isStrictAdblockActive;
              if (onStrictAdblockToggle) onStrictAdblockToggle(next);
              triggerAlert(
                next 
                  ? "🛡️ STRICT SANDBOX ACTIVE: Browser-level ad popups blocked (may restrict some servers)." 
                  : "⚡ UNRESTRICTED PLAYBACK ACTIVE: All 9 servers run with full 4K acceleration and zero hangs!"
              );
            }}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase tracking-wider transition-all duration-300 shadow cursor-pointer ${
              isStrictAdblockActive 
                ? "bg-blue-600/20 border-blue-500/40 text-blue-400 hover:bg-blue-600/30 animate-pulse" 
                : "bg-emerald-600/15 border-emerald-500/30 text-emerald-400 hover:bg-emerald-600/25"
            }`}
            title="Toggle between Unrestricted 4K Acceleration (Recommended for all servers) and Strict Sandbox"
          >
            <Shield className={`w-3.5 h-3.5 ${isStrictAdblockActive ? "text-cyan-400" : "text-emerald-400"}`} />
            <span>STREAM ENGINE: {isStrictAdblockActive ? "🛡️ STRICT SANDBOX" : "⚡ UNRESTRICTED 4K (ZERO HANGS)"}</span>
          </button>
        </div>

      </div>

      {/* MID PANEL COMPONENT: Menu controls dashboard */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        
        {/* Left indicators: Direct sliders */}
        <div className="flex flex-wrap items-center gap-3.5 bg-neutral-900/40 p-1.5 px-3 rounded-lg border border-white/5">
          {/* Custom video brightness via safe CSS overlays */}
          <div className="flex items-center space-x-2 shrink-0">
            <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">☀️ Brightness:</span>
            <input 
              type="range"
              min="30"
              max="150"
              value={brightness}
              onChange={(e) => handleBrightnessSlider(Number(e.target.value))}
              className="w-20 h-1 rounded-lg appearance-none cursor-pointer bg-neutral-750 accent-amber-400"
              title="Adjust video brightness natively with CSS filters"
            />
            <span className="text-[10px] font-mono text-gray-400 min-w-[24px]">{brightness}%</span>
          </div>

          {/* Active Cinema Volume Booster (up to 400% Super Gain) */}
          <div className="flex flex-wrap items-center gap-2 shrink-0 border-l border-white/5 pl-3">
            <button
              onClick={() => {
                const nextVol = volume === 0 ? 300 : 0;
                handleVolumeBoost(nextVol);
              }}
              className="text-red-400 hover:text-white cursor-pointer"
              title="Mute / Boost Volume"
            >
              {volume === 0 ? <VolumeX className="w-3.5 h-3.5 text-gray-500" /> : <Volume2 className="w-3.5 h-3.5 text-red-500 animate-pulse" />}
            </button>
            <span className="text-[10px] text-red-400 font-bold uppercase tracking-wider">Sound Boost:</span>
            <input 
              type="range"
              min="50"
              max="400"
              step="10"
              value={volume}
              onChange={(e) => handleVolumeBoost(Number(e.target.value))}
              className="w-20 h-1 rounded-lg appearance-none cursor-pointer bg-neutral-750 accent-red-500"
              title="Boost low movie and film volume up to 400%"
            />
            <span className="text-[10px] font-mono text-emerald-400 font-extrabold min-w-[28px]">{volume}%</span>

            {/* Quick Boost Preset Buttons */}
            <div className="flex items-center space-x-1">
              {[100, 200, 300, 400].map((preset) => (
                <button
                  key={preset}
                  onClick={() => handleVolumeBoost(preset)}
                  className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold transition-all cursor-pointer ${
                    volume === preset 
                      ? "bg-red-600 text-white font-black shadow" 
                      : "bg-white/5 text-zinc-400 hover:text-white"
                  }`}
                  title={`Set sound boost to ${preset}%`}
                >
                  {preset}%
                </button>
              ))}
            </div>

            {/* 1-Tap Instant Movie Volume Maximizer */}
            <button
              onClick={handleQuickMaxSound}
              className="px-2 py-0.5 rounded-lg bg-gradient-to-r from-amber-500 to-red-600 hover:from-amber-400 hover:to-red-500 text-white font-mono font-black text-[9px] uppercase tracking-wider shadow-sm transition-all cursor-pointer flex items-center gap-1 active:scale-95"
              title="Instantly maximize film volume and dialogue clarity to 300%"
            >
              <Zap className="w-2.5 h-2.5" />
              <span>⚡ Max Sound</span>
            </button>
          </div>
        </div>

        {/* Right buttons: Switch settings overlays tab panel selection */}
        <div className="flex items-center space-x-2">
          
          {onReplayIntro && (
            <button 
              onClick={onReplayIntro}
              className="p-2 px-3 rounded-lg border border-amber-500/40 bg-amber-950/40 hover:bg-amber-500 hover:text-black text-amber-300 text-[10px] font-bold uppercase tracking-wide flex items-center space-x-1.5 transition-all cursor-pointer shadow-sm hover:shadow-amber-500/20"
              title="Play Movie Arena Studios Royal Intro Animation"
            >
              <Film className="w-3.5 h-3.5 text-amber-400" />
              <span>Intro 🎬</span>
            </button>
          )}

          <button 
            onClick={() => setActiveMenu(activeMenu === "audio" ? null : "audio")}
            className={`p-2 px-3 rounded-lg border text-[10px] font-bold uppercase tracking-wide flex items-center space-x-1.5 transition-all cursor-pointer ${
              activeMenu === "audio" 
                ? "bg-red-600 text-white border-red-500" 
                : "bg-[#121620] border-white/5 text-gray-300 hover:bg-white/5"
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>Audio Dubs / Commentary</span>
          </button>

          <button 
            onClick={() => setActiveMenu(activeMenu === "subs" ? null : "subs")}
            className={`p-2 px-3 rounded-lg border text-[10px] font-bold uppercase tracking-wide flex items-center space-x-1.5 transition-all cursor-pointer ${
              activeMenu === "subs" 
                ? "bg-red-600 text-white border-red-500" 
                : "bg-[#121620] border-white/5 text-gray-300 hover:bg-white/5"
            }`}
          >
            <Subtitles className="w-3.5 h-3.5" />
            <span>Subtitles ({selectedSubtitle})</span>
          </button>

          <button 
            onClick={() => setActiveMenu(activeMenu === "ambient" ? null : "ambient")}
            className={`p-2 px-3 rounded-lg border text-[10px] font-bold uppercase tracking-wide flex items-center space-x-1.5 transition-all cursor-pointer ${
              activeMenu === "ambient" 
                ? "bg-cyan-600 text-white border-cyan-500 shadow-md shadow-cyan-500/10" 
                : "bg-[#121620] border-white/5 text-gray-300 hover:bg-white/5"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Ambient Glow ({isAmbientGlowActive ? "ON" : "OFF"})</span>
          </button>

          <button 
            onClick={() => setActiveMenu(activeMenu === "help" ? null : "help")}
            className={`p-2 rounded-lg border text-[10px] font-bold uppercase flex items-center justify-center transition-all cursor-pointer ${
              activeMenu === "help" 
                ? "bg-blue-600 text-white border-blue-500" 
                : "bg-neutral-800 border-white/5 text-gray-400 hover:text-white"
            }`}
            title="Show Cinema Guide"
          >
            <GuideIcon className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* BOTTOM DROPDOWNS: Config panel details */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-[#090d13]/95 border border-white/5 rounded-lg p-3 text-left space-y-3 shadow-inner"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
              <span className="text-[9px] font-mono font-black text-rose-500 uppercase tracking-widest">
                ⚙️ {activeMenu} parameters panel
              </span>
              <span className="text-[10px] text-gray-500 italic">Tap parameter to commit track</span>
            </div>

            {/* Audio Tab: Volume Booster & Commentary translation track */}
            {activeMenu === "audio" && (
              <div className="space-y-3">
                {/* 🔊 Super Volume Booster & Dialogue Clarifier Card */}
                <div className="bg-gradient-to-r from-red-950/40 via-neutral-900 to-emerald-950/30 border border-red-500/30 p-3 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />
                      <span className="text-xs font-black text-white uppercase tracking-wider">
                        Cinema Sound Booster (Gain: {volume}%)
                      </span>
                    </div>
                    <span className="text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/40">
                      ACTIVE
                    </span>
                  </div>

                  <p className="text-[11px] text-zinc-300 leading-relaxed font-sans">
                    Watching a movie or film where the volume is too low? We've boosted your master gain up to <strong>300%</strong> with dynamic range compression.
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10 flex-wrap">
                    <button
                      onClick={() => {
                        const next = !isDialogueClarifierActive;
                        setIsDialogueClarifierActive(next);
                        setDialogueClarifier(next);
                        triggerAlert(next ? "🗣️ Dialogue Clarifier ON: Speech boosted by +5dB!" : "Dialogue Clarifier OFF");
                      }}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center space-x-1.5 cursor-pointer ${
                        isDialogueClarifierActive 
                          ? "bg-emerald-600 text-white font-black shadow-md shadow-emerald-500/20" 
                          : "bg-white/5 text-zinc-400 hover:text-white"
                      }`}
                    >
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>Dialogue Clarifier (+5dB Vocals): {isDialogueClarifierActive ? "ENABLED" : "DISABLED"}</span>
                    </button>

                    <div className="flex items-center space-x-1 text-[10px] font-mono">
                      <span className="text-zinc-500">Presets:</span>
                      {[100, 150, 200, 300].map((val) => (
                        <button
                          key={val}
                          onClick={() => handleVolumeBoost(val)}
                          className={`px-2 py-1 rounded-md font-bold transition-all cursor-pointer ${
                            volume === val ? "bg-red-600 text-white" : "bg-neutral-800 text-zinc-400 hover:text-white"
                          }`}
                        >
                          {val}%
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="text-[10px] text-amber-300 bg-amber-500/10 border border-amber-500/20 p-2 rounded-lg leading-normal font-sans">
                    💡 <strong>Pro-Tip for Maximum Loudness:</strong> Inside the movie video player frame, look for the native <strong>speaker icon 🔊</strong> on the bottom bar and make sure it is unmuted and dragged all the way to 100%!
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/20 p-2 rounded text-[10px] text-yellow-300 leading-relaxed font-sans">
                  💡 <strong>How to change actual audio language of Hollywood films easily:</strong> 
                  <br />Most of our servers (especially <strong>Server 1 - VidLink PRO</strong>, <strong>Server 2 - VidSrc Fast</strong>, and <strong>Server 5 - 2Embed VIP</strong>) support multi-audio natively inside the player box itself! 
                  Simply <strong>tap the Settings Gear (⚙️) icon inside the player screen</strong>, click on <strong>Audio</strong>, and choose French, Spanish, German, Italian, or Japanese tracks with a single tap! Enjoy cinema without the subtitle hassle!
                </div>
                
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Simulated Kenyan DJ Voiceover options:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {LANGUAGES.map((l, i) => (
                    <button
                      key={i}
                      onClick={() => handleLanguageSelect(l.name)}
                      className={`text-left p-2 rounded border text-xs flex flex-col transition-all cursor-pointer ${
                        selectedLanguage === l.name 
                          ? "bg-red-600/25 border-red-500/50 text-red-300" 
                          : "hover:bg-white/5 border-transparent text-gray-400"
                      }`}
                    >
                      <span className="font-bold flex items-center justify-between">
                        <span>{l.name}</span>
                        {selectedLanguage === l.name && <Check className="w-3.5 h-3.5 text-red-500" />}
                      </span>
                      {l.desc && <span className="text-[9px] text-amber-500 font-medium italic mt-0.5">{l.desc}</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Subtitles Option Tab panel */}
            {activeMenu === "subs" && (
              <div className="space-y-1">
                <div className="bg-blue-500/10 border border-blue-500/20 p-2 rounded text-[10px] text-blue-300 leading-relaxed">
                  💡 <strong>Native Captions tip:</strong> Hit the CC (Closed Captions) list selector inside the media stream container player to toggle live-sync hard subs generated directly by the cloud servers!
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {SUBTITLES.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => handleSubtitleSelect(s.name)}
                      className={`text-left p-2 rounded border text-xs flex items-center justify-between transition-all cursor-pointer ${
                        selectedSubtitle === s.name 
                          ? "bg-red-600/15 border-red-500/40 text-red-400" 
                          : "hover:bg-white/5 border-transparent text-gray-400"
                      }`}
                    >
                      <div>
                        <span className="font-bold block">{s.name}</span>
                        <span className="text-[9px] text-gray-500 font-mono">{s.desc}</span>
                      </div>
                      {selectedSubtitle === s.name && <Check className="w-3.5 h-3.5 text-red-400" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Ambient Glow Settings Panel */}
            {activeMenu === "ambient" && (
              <div className="space-y-3">
                <div className="bg-cyan-500/10 border border-cyan-500/20 p-2 rounded text-[10px] text-cyan-300 leading-relaxed text-left">
                  ✨ <strong>Interactive Backlight (Ambilight Mode):</strong> Ambient Glow casts an active, color-matched soft glow backdrop behind the theater player. This mimics premium home theater setups, reduces eye strain in dark environments, and adds an elite aesthetic vibe to your cinema session!
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-neutral-900/50 p-2.5 rounded border border-white/5 text-left">
                  <div className="text-left">
                    <span className="text-[10px] text-zinc-300 font-bold block uppercase tracking-wide">Backlight Master Control</span>
                    <span className="text-[9px] text-zinc-500 font-mono">Toggle dynamic light casting around the screen</span>
                  </div>
                  <button
                    onClick={() => {
                      if (onAmbientGlowToggle) onAmbientGlowToggle(!isAmbientGlowActive);
                      triggerAlert(`✨ Ambient Backlight turned ${!isAmbientGlowActive ? "ON" : "OFF"}`);
                    }}
                    className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                      isAmbientGlowActive 
                        ? "bg-cyan-600 text-white shadow-lg shadow-cyan-500/20 border border-cyan-400/40" 
                        : "bg-neutral-800 text-zinc-400 border border-white/5"
                    }`}
                  >
                    {isAmbientGlowActive ? "● BACKLIGHT ON" : "○ BACKLIGHT OFF"}
                  </button>
                </div>

                {isAmbientGlowActive && (
                  <div className="space-y-3">
                    {/* Backlight Intensity & Spread Slider */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-neutral-900/50 p-2.5 rounded border border-white/5 text-left">
                      <div className="text-left">
                        <span className="text-[10px] text-zinc-300 font-bold block uppercase tracking-wide">Backlight Intensity & Spread</span>
                        <span className="text-[9px] text-zinc-500 font-mono">Tune Ambilight brightness & room wide-angle glow coverage</span>
                      </div>
                      <div className="flex items-center space-x-2.5 shrink-0 w-full sm:w-auto justify-between sm:justify-end">
                        <input 
                          type="range"
                          min="30"
                          max="200"
                          value={ambientGlowIntensity}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (onAmbientGlowIntensityChange) onAmbientGlowIntensityChange(val);
                            triggerAlert(`✨ Ambilight dynamic projection set to ${val}% power!`);
                          }}
                          className="w-28 sm:w-32 h-1 rounded-lg appearance-none cursor-pointer bg-neutral-750 accent-cyan-400"
                          title="Tune room coverage spread and glow intensity"
                        />
                        <span className="text-[10px] font-mono text-cyan-400 min-w-[32px] text-right font-bold bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-500/15">{ambientGlowIntensity}%</span>
                      </div>
                    </div>

                    {/* Ambilight Aura Projection Styles Selector */}
                    <div className="space-y-1.5 text-left bg-neutral-900/50 p-2.5 rounded border border-white/5">
                      <div>
                        <span className="text-[10px] text-zinc-300 font-bold block uppercase tracking-wide">🌌 Ambilight Aura Projection Style</span>
                        <span className="text-[9px] text-zinc-500 font-mono">Switch physical LED alignment behind your screen to prevent visual fatigue</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 pt-1">
                        {[
                          { id: "classic", label: "Classic Glow", icon: "🟢", desc: "Centered soft halo" },
                          { id: "split", label: "Split Spectrum", icon: "🌗", desc: "Dual Left & Right" },
                          { id: "quad-zone", label: "Quad-Zone LED", icon: "🎛️", desc: "4 Edge alignment" },
                          { id: "aurora-borealis", label: "Northern Waves", icon: "🌊", desc: "Animated Aurora" },
                          { id: "nebula-lava", label: "Nebula Flow", icon: "🔮", desc: "Fluid Lava Lamp" }
                        ].map((styleOpt) => {
                          const isSel = ambientGlowStyle === styleOpt.id;
                          return (
                            <button
                              key={styleOpt.id}
                              onClick={() => {
                                if (onAmbientGlowStyleChange) onAmbientGlowStyleChange(styleOpt.id as any);
                                triggerAlert(`🌌 Aura Style switched to: ${styleOpt.label}`);
                              }}
                              className={`p-1.5 rounded border text-[9.5px] text-center flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                                isSel
                                  ? "bg-cyan-600/30 border-cyan-400 text-white font-extrabold scale-[1.02] shadow-md shadow-cyan-500/10"
                                  : "bg-neutral-800 text-zinc-400 border border-white/5 hover:border-zinc-700 hover:text-zinc-200"
                              }`}
                            >
                              <span className="text-xs">{styleOpt.icon}</span>
                              <span className="font-bold truncate max-w-full leading-tight">{styleOpt.label}</span>
                              <span className="text-[7.5px] opacity-60 leading-none truncate max-w-full">{styleOpt.desc}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Automated AI Cinematic Director Section */}
                    <div className="bg-neutral-900/50 p-2.5 rounded border border-white/5 text-left space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-zinc-300 font-bold block uppercase tracking-wide">🤖 AI Intelligent Director & Audio-Video Scanner</span>
                          <span className="text-[9px] text-zinc-500 font-mono">Simulate a high-tech camera scanning on-screen scenes to auto-adjust ambient light</span>
                        </div>
                        <button
                          onClick={() => {
                            if (onAiDirectorToggle) onAiDirectorToggle(!isAiDirectorActive);
                            triggerAlert(`🤖 AI Intelligent Director turned ${!isAiDirectorActive ? "ON" : "OFF"}`);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
                            isAiDirectorActive 
                              ? "bg-pink-600 text-white shadow-md shadow-pink-500/20 border border-pink-400/30" 
                              : "bg-neutral-800 text-zinc-400 border border-white/5"
                          }`}
                        >
                          {isAiDirectorActive ? "● ACTIVE DIRECTING" : "○ DEACTIVATED"}
                        </button>
                      </div>
                      
                      {isAiDirectorActive && (
                        <div className="p-2 bg-neutral-950/80 rounded border border-pink-500/15 font-mono text-[8.5px] text-pink-400 flex items-center space-x-2 animate-pulse">
                          <span className="shrink-0 text-[10px]">📟</span>
                          <span className="truncate">{aiDirectorLog}</span>
                        </div>
                      )}
                    </div>

                    {/* Speaker Rhythm Pulse Mode Selector */}
                    <div className="space-y-1.5 text-left bg-neutral-900/50 p-2.5 rounded border border-white/5">
                      <div className="text-left mb-1 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-zinc-300 font-bold block uppercase tracking-wide">Speaker Rhythm Beat Sync</span>
                          <span className="text-[9px] text-zinc-500 font-mono">Dynamic LED flashing synced with the virtual rhythm of playback audio</span>
                        </div>
                        {ambilightPulseMode === "theater" && (
                          <span className="px-2 py-0.5 bg-cyan-950/80 text-cyan-400 font-mono font-extrabold text-[8.5px] rounded border border-cyan-500/30 animate-pulse tracking-widest uppercase shrink-0">
                            🎭 THEATER ACTIVE
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                        {[
                          { id: "theater", label: "Theater Sync", icon: "🎬", badge: "Film Tone" },
                          { id: "off", label: "Constant", icon: "🚫", badge: "Solid" },
                          { id: "slow", label: "Gentle", icon: "🕯️", badge: "Breath" },
                          { id: "music", label: "Live Music", icon: "🎵", badge: "123 BPM" },
                          { id: "bass", label: "Bass Drop", icon: "🔊", badge: "Sub-Bass" }
                        ].map((mode) => {
                          const isSel = ambilightPulseMode === mode.id;
                          return (
                            <button
                              key={mode.id}
                              onClick={() => {
                                if (onAmbilightPulseModeChange) onAmbilightPulseModeChange(mode.id as any);
                                triggerAlert(`🔊 Speaker Pulse mode switched to: ${mode.label}`);
                              }}
                              className={`p-2 rounded border text-[10px] font-bold text-center transition-all cursor-pointer flex flex-col items-center justify-between gap-1.5 ${
                                isSel 
                                  ? "bg-cyan-600/30 border-cyan-400 text-white font-extrabold scale-[1.02] shadow-md shadow-cyan-500/10" 
                                  : "bg-neutral-800 text-zinc-400 border border-white/5 hover:border-zinc-700 hover:text-zinc-200"
                              }`}
                            >
                              <span className="text-sm shrink-0">{mode.icon}</span>
                              <span className="font-bold tracking-tight text-[9.5px] truncate max-w-full">{mode.label}</span>
                              <span className="text-[8px] opacity-75 font-mono px-1 py-0.5 bg-black/40 rounded border border-white/5 uppercase shrink-0 scale-[0.9]">{mode.badge}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Live Cinematic Tone Monitor Badge */}
                      {ambilightPulseMode === "theater" && (
                        <div className="mt-2 p-2 bg-neutral-950/60 rounded border border-white/5 flex items-center justify-between text-[10px]">
                          <span className="text-zinc-500 font-mono">Current Scene Tone:</span>
                          {cinematicScene === "dialogue" && (
                            <span className="text-yellow-400 font-bold flex items-center gap-1.5">
                              <span className="text-[11px]">🗣️</span> Dialogue Scene (Warm golden face wash)
                            </span>
                          )}
                          {cinematicScene === "suspense" && (
                            <span className="text-blue-400 font-bold flex items-center gap-1.5">
                              <span className="text-[11px]">🤫</span> Tension Shadow (Deep slow blue heartbeat)
                            </span>
                          )}
                           {cinematicScene === "action" && (
                            <span className="text-red-400 font-bold flex items-center gap-1.5 animate-pulse">
                              <span className="text-[11px]">🔥</span> Action Climax (High brightness flash burst)
                            </span>
                          )}
                          {cinematicScene === "landscape" && (
                            <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                              <span className="text-[11px]">🌅</span> Scenic Landscape (Smooth green aurora wave)
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Aura Color Concept Selector */}
                    <div className="space-y-1.5 text-left">
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Choose Aura Color Concept:</span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-1.5">
                        {[
                          { id: "dynamic", label: "📺 Smart Sync (Live LED)", class: "border-pink-500/40 text-pink-300 hover:border-pink-400 bg-pink-500/5 animate-pulse font-extrabold text-[9.5px]" },
                          { id: "cyan", label: "Cyan Magic", class: "border-cyan-500/30 text-cyan-300 hover:border-cyan-400 bg-cyan-500/5" },
                          { id: "purple", label: "Midnight Violet", class: "border-purple-500/30 text-purple-300 hover:border-purple-400 bg-purple-500/5" },
                          { id: "blue", label: "Deep Sea", class: "border-blue-500/30 text-blue-300 hover:border-blue-400 bg-blue-500/5" },
                          { id: "gold", label: "Warm Gold", class: "border-yellow-500/30 text-yellow-300 hover:border-yellow-400 bg-yellow-500/5" },
                          { id: "rose", label: "Neon Rose", class: "border-rose-500/30 text-rose-300 hover:border-rose-400 bg-rose-500/5" },
                          { id: "emerald", label: "Aurora Green", class: "border-emerald-500/30 text-emerald-300 hover:border-emerald-400 bg-emerald-500/5" },
                          { id: "crimson", label: "Crimson Fury", class: "border-rose-600/30 text-rose-400 hover:border-rose-500 bg-rose-600/5" },
                          { id: "amber", label: "Volcanic Amber", class: "border-amber-600/30 text-amber-400 hover:border-amber-500 bg-amber-600/5" },
                          { id: "indigo", label: "Neon Indigo", class: "border-indigo-600/30 text-indigo-400 hover:border-indigo-500 bg-indigo-600/5" },
                          { id: "sunset", label: "Sunset Glow", class: "border-orange-500/30 text-orange-400 hover:border-orange-500 bg-orange-500/5" },
                          { id: "aurora", label: "Northern Lights", class: "border-teal-500/30 text-teal-400 hover:border-teal-500 bg-teal-500/5" },
                          { id: "plasma", label: "Cyborg Plasma", class: "border-fuchsia-500/30 text-fuchsia-400 hover:border-fuchsia-500 bg-fuchsia-500/5" }
                        ].map((col) => {
                          const isSel = ambientGlowColor === col.id;
                          return (
                            <button
                              key={col.id}
                              onClick={() => {
                                if (onAmbientGlowColorChange) onAmbientGlowColorChange(col.id as any);
                                triggerAlert(col.id === "dynamic" 
                                  ? `📺 Smart Sync ACTIVE: Ambilight is now matching and pulsing with the movie's cinematic atmosphere in real-time!` 
                                  : `🎨 Backdrop Aura changed to: ${col.label}`
                                );
                              }}
                              className={`p-2 rounded border text-[10px] font-bold text-center transition-all cursor-pointer ${
                                isSel 
                                  ? col.id === "dynamic"
                                    ? "bg-pink-600/30 border-pink-400 text-white font-black scale-[1.03] shadow-md shadow-pink-500/20"
                                    : "bg-cyan-600/30 border-cyan-400 text-white font-extrabold scale-[1.03] shadow-md shadow-cyan-500/10" 
                                  : `${col.class}`
                              }`}
                            >
                              <span>{col.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Quick help manual info desk */}
            {activeMenu === "help" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] text-gray-300 leading-relaxed text-left">
                <div className="space-y-1.5 p-3 bg-white/5 rounded-xl border border-white/5">
                  <p className="font-bold text-white flex items-center space-x-1">
                    <span className="text-red-500 font-black">1.</span>
                    <span>To Start &amp; Control a Movie:</span>
                  </p>
                  <p>
                    Keep Ad-Shield <strong className="text-white">OFF (🔓 Choose Settings)</strong>, then tap the Play button directly inside the video screen. If a server still looks blank on a phone or private browser, tap <strong className="text-amber-300">Open Stream Direct ↗</strong> or try another server (1–9).
                  </p>
                </div>

                <div className="space-y-1.5 p-3 bg-white/5 rounded-xl border border-white/5">
                  <p className="font-bold text-white flex items-center space-x-1">
                    <span className="text-emerald-500 font-black">2.</span>
                    <span>To Block Accidental Popup Taps:</span>
                  </p>
                  <p>
                    After your video starts playing, you can optionally tap <strong className="text-white">Lock Player Touches</strong> to shield accidental screen taps from opening popup tabs. Tap <strong className="text-amber-300">🔓 Unlock Video Controls</strong> anytime to pause or adjust quality.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🔄 ULTRA REMOTE CONTROL CONSOLE ROW (ZERO-TOUCH AD PROTECTION) */}
      <div className="bg-neutral-950 border border-red-500/15 rounded-xl p-3 flex flex-col md:flex-row items-center justify-between gap-3.5 mt-2.5">
        <div className="text-left">
          <span className="text-[10px] font-mono font-black text-rose-500 uppercase tracking-widest block">
            🎮 INTUITIVE CINEMA CONTROLLER
          </span>
          <span className="text-[10px] text-gray-400">
            Control the scene safely without popping open bad websites!
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Seek 10s Back Button */}
          <button
            onClick={() => {
              if (onSeekBackward) onSeekBackward();
              triggerAlert("⏪ Moved stream 10 seconds back!");
            }}
            className="flex items-center space-x-1 p-2 px-3 bg-[#11131a] hover:bg-neutral-800 rounded-lg text-[10px] font-extrabold uppercase tracking-wide border border-white/5 transition-all active:scale-95 cursor-pointer text-gray-300"
            title="Move 10s Back"
          >
            <span>⏪ 10s Back</span>
          </button>

          {/* Pause / Play Button */}
          <button
            onClick={() => {
              const nextState = !isPlaying;
              setIsPlaying(nextState);
              if (onPlayToggle) onPlayToggle(nextState);
              if (nextState) {
                triggerAlert("▶️ Play sent! If video hasn't started yet, tap directly inside the player window above.");
              } else {
                triggerAlert("⏸️ Stream Paused. Use Settings menus safely.");
              }
            }}
            className={`p-2 px-4 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all shadow cursor-pointer text-white animate-pulse ${
              isPlaying 
                ? "bg-amber-600 hover:bg-amber-700" 
                : "bg-red-600 hover:bg-red-700"
            }`}
            title="Toggle playback state"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 text-white" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white text-white" />
                <span>Play</span>
              </>
            )}
          </button>

          {/* Fullscreen Button */}
          <button
            onClick={() => {
              if (onFullscreenToggle) onFullscreenToggle();
              triggerAlert("📺 Adapting full-screen cinema presentation mode!");
            }}
            className="p-2 px-3.5 bg-blue-600/95 hover:bg-blue-700 rounded-lg text-[10px] font-extrabold uppercase tracking-wide tracking-wider text-white flex items-center space-x-1.5 hover:scale-105 transition-all cursor-pointer shadow-md"
            title="Toggle Fullscreen"
          >
            <Laptop className="w-3.5 h-3.5" />
            <span>Fullscreen 📺</span>
          </button>
        </div>
      </div>

      {/* Informative footer tip line */}
      <div className="text-[10px] text-gray-400 text-left bg-neutral-900 border border-white/5 p-2 rounded-lg flex items-center space-x-2">
        <Sparkles className="w-4.5 h-4.5 text-yellow-500 shrink-0" />
        <span>
          <strong>Popcorn HUD Tip:</strong> Double click on the video area once Ad-Shield is active to enjoy fully secure theatrical sizing. To download high speed MP3 mixes or access custom Swahili titles, browse our corresponding VIP navigation tabs. Enjoy!
        </span>
      </div>
    </div>
  );
}
