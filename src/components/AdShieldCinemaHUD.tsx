import { useState, useEffect, useRef } from "react";
import { 
  Shield, Check, Play, Pause, Volume2,
  Languages, Subtitles, HelpCircle as GuideIcon, Sparkles, Laptop, Film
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
  isPlaying?: boolean;
  isAdShieldLocked?: boolean;
  brightnessLevel?: number;
  externalSection?: "audio" | "subs" | "ambient" | "help" | null;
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
  title: _title, 
  onBrightnessChange, 
  onAdShieldToggle,
  onLanguageChange,
  onSubtitleChange,
  onPlayToggle,
  isPlaying: parentIsPlaying,
  isAdShieldLocked: parentShieldLocked,
  brightnessLevel,
  externalSection,
  onFullscreenToggle,
  onSeekBackward,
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
  const [localShieldActive, setLocalShieldActive] = useState(false);
  const [localIsPlaying, setLocalIsPlaying] = useState(true);
  const shieldActive = typeof parentShieldLocked === "boolean" ? parentShieldLocked : localShieldActive;
  const isPlaying = typeof parentIsPlaying === "boolean" ? parentIsPlaying : localIsPlaying;

  const [volume, setVolume] = useState(300);
  const [isDialogueClarifierActive, setIsDialogueClarifierActive] = useState(true);
  const [localBrightness, setLocalBrightness] = useState(100);
  const brightness = typeof brightnessLevel === "number" ? brightnessLevel : localBrightness;
  const [selectedLanguage, setSelectedLanguage] = useState("Original (English)");
  const [selectedSubtitle, setSelectedSubtitle] = useState("Off");

  useEffect(() => {
    setMasterAudioGain(3.0);
    setDialogueClarifier(true);
  }, []);

  const handleVolumeBoost = (val: number) => {
    setVolume(val);
    setMasterAudioGain(val / 100);
    triggerAlert(`Sound boost set to ${val}%`);
  };

  const handleQuickMaxSound = () => {
    const maxVal = maximizeMovieVolume();
    setVolume(maxVal);
    setIsDialogueClarifierActive(true);
    triggerAlert("Max Sound (400%) & Clear Voice active.");
  };
  
  const [internalMenu, setInternalMenu] = useState<"audio" | "subs" | "help" | "ambient" | null>(externalSection ?? null);
  const activeMenu = externalSection !== undefined ? externalSection : internalMenu;
  const [alertMsg, setAlertMsg] = useState<string | null>(null);
  const alertTimeoutRef = useRef<any>(null);

  const triggerAlert = (msg: string) => {
    setAlertMsg(msg);
    if (alertTimeoutRef.current) clearTimeout(alertTimeoutRef.current);
    alertTimeoutRef.current = setTimeout(() => {
      setAlertMsg(null);
    }, 2800);
  };

  const handleShieldToggle = () => {
    const nextState = !shieldActive;
    setLocalShieldActive(nextState);
    if (onAdShieldToggle) {
      onAdShieldToggle(nextState);
    }
    triggerAlert(
      nextState 
        ? "Screen Lock ON: Accidental popup taps are blocked." 
        : "Screen Lock OFF: Tap directly inside the video anytime."
    );
  };

  const handleBrightnessSlider = (val: number) => {
    setLocalBrightness(val);
    if (onBrightnessChange) {
      onBrightnessChange(val);
    }
  };

  const handleLanguageSelect = (lang: string) => {
    setSelectedLanguage(lang);
    if (externalSection === undefined) setInternalMenu(null);
    if (onLanguageChange) {
      onLanguageChange(lang);
    }
    triggerAlert(`Audio preference set to ${lang}`);
  };

  const handleSubtitleSelect = (sub: string) => {
    setSelectedSubtitle(sub);
    if (externalSection === undefined) setInternalMenu(null);
    if (onSubtitleChange) {
      onSubtitleChange(sub);
    }
    triggerAlert(`Subtitles set to ${sub}`);
  };

  const LANGUAGES = [
    { name: "Original (English)", label: "Raw Studio English Feed" },
    { name: "Swahili Commentary (DJ Afro Edition)", desc: "Vernacular comedy narration preset" },
    { name: "Swahili Commentary (DJ Smith)", desc: "Fast-paced narration preset" },
    { name: "Swahili Commentary (DJ Migo Edition)", desc: "Cinema commentary preset" },
    { name: "Multi-Audio (Spanish Stream)", label: "Use Gear icon inside video to switch audio track" },
    { name: "Multi-Audio (French Stream)", label: "Use Gear icon inside video to switch audio track" }
  ];

  const SUBTITLES = [
    { name: "Off", desc: "Pure video without overlay captions" },
    { name: "English [CC]", desc: "English closed captions" },
    { name: "Kiswahili [Auto]", desc: "Swahili translated captions" },
    { name: "Spanish CC", desc: "Spanish captions" }
  ];

  return (
    <div 
      id="ad-shield-player-hud"
      className="w-full bg-[#0b101b] border border-white/10 rounded-xl p-3.5 sm:p-4 space-y-4 select-none"
    >
      {/* Toast alert banner layout inside HUD console */}
      <AnimatePresence>
        {alertMsg && (
          <motion.div 
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="p-2.5 bg-sky-500/15 border border-sky-500/35 rounded-lg text-sky-200 text-xs font-semibold flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
            <span>{alertMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Quick Bar when rendered standalone or in Screen/Lighting mode */}
      {(externalSection === undefined || externalSection === "ambient" || externalSection === "help") && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-neutral-900/50 p-3 rounded-xl border border-white/10">
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2.5 text-xs text-zinc-200 font-semibold">
              <span className="text-sky-300 shrink-0">Brightness</span>
              <input 
                type="range"
                min="30"
                max="150"
                value={brightness}
                onChange={(e) => handleBrightnessSlider(Number(e.target.value))}
                className="w-28 sm:w-36 h-2 rounded-lg appearance-none cursor-pointer bg-neutral-700 accent-sky-400"
                title="Adjust video brightness"
              />
              <span className="text-xs font-mono text-sky-300 min-w-[38px]">{brightness}%</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleShieldToggle}
              className={`min-h-[44px] flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                shieldActive 
                  ? "bg-emerald-600/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30" 
                  : "bg-white/5 border-white/15 text-zinc-200 hover:bg-white/10"
              }`}
              title="Lock video surface against accidental ad clicks"
            >
              <Shield className="w-4 h-4 shrink-0" />
              <span>{shieldActive ? "Touch Lock: ON (Tap Video to Unlock)" : "Touch Lock: OFF"}</span>
            </button>

            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-sky-500/35 bg-sky-500/15 hover:bg-sky-500 hover:text-black text-sky-300 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Film className="w-4 h-4 shrink-0" />
                <span>Replay Intro</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Standalone mode controls strip (only if externalSection is omitted) */}
      {externalSection === undefined && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setInternalMenu(activeMenu === "audio" ? null : "audio")}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeMenu === "audio" ? "bg-sky-500 text-black border-sky-400" : "bg-[#121620] border-white/10 text-gray-200 hover:bg-white/5"
              }`}
            >
              <Languages className="w-4 h-4" />
              <span>Sound &amp; Audio</span>
            </button>

            <button
              type="button"
              onClick={() => setInternalMenu(activeMenu === "subs" ? null : "subs")}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeMenu === "subs" ? "bg-sky-500 text-black border-sky-400" : "bg-[#121620] border-white/10 text-gray-200 hover:bg-white/5"
              }`}
            >
              <Subtitles className="w-4 h-4" />
              <span>Subtitles ({selectedSubtitle})</span>
            </button>

            <button
              type="button"
              onClick={() => setInternalMenu(activeMenu === "ambient" ? null : "ambient")}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeMenu === "ambient" ? "bg-sky-500 text-black border-sky-400" : "bg-[#121620] border-white/10 text-gray-200 hover:bg-white/5"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Backlight ({isAmbientGlowActive ? "ON" : "OFF"})</span>
            </button>

            <button
              type="button"
              onClick={() => setInternalMenu(activeMenu === "help" ? null : "help")}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeMenu === "help" ? "bg-sky-500 text-black border-sky-400" : "bg-[#121620] border-white/10 text-gray-200 hover:bg-white/5"
              }`}
            >
              <GuideIcon className="w-4 h-4" />
              <span>Help</span>
            </button>
          </div>
        </div>
      )}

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
              <span className="text-[9px] font-mono font-black text-sky-400 uppercase tracking-widest">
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
                      <Sparkles className="w-3 h-3 text-sky-300" />
                      <span>Dialogue Clarifier (+5dB Vocals): {isDialogueClarifierActive ? "ENABLED" : "DISABLED"}</span>
                    </button>

                    <div className="flex items-center space-x-1 text-[10px] font-mono">
                      <span className="text-zinc-500">Presets:</span>
                      {[100, 150, 200, 300].map((val) => (
                        <button
                          type="button"
                          key={val}
                          onClick={() => handleVolumeBoost(val)}
                          className={`px-2 py-1 rounded-md font-bold transition-all cursor-pointer ${
                            volume === val ? "bg-red-600 text-white" : "bg-neutral-800 text-zinc-400 hover:text-white"
                          }`}
                        >
                          {val}%
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={handleQuickMaxSound}
                        className={`px-2 py-1 rounded-md font-bold transition-all cursor-pointer ${
                          volume >= 400 ? "bg-emerald-600 text-white" : "bg-neutral-800 text-emerald-300 hover:text-white"
                        }`}
                      >
                        400% MAX
                      </button>
                    </div>
                  </div>

                  <div className="text-[10px] text-sky-300 bg-sky-500/10 border border-sky-500/20 p-2 rounded-lg leading-normal font-sans">
                    💡 <strong>Pro-Tip for Maximum Loudness:</strong> Inside the movie video player frame, look for the native <strong>speaker icon 🔊</strong> on the bottom bar and make sure it is unmuted and dragged all the way to 100%!
                  </div>
                </div>

                <div className="bg-sky-500/10 border border-sky-500/20 p-2 rounded text-[10px] text-sky-300 leading-relaxed font-sans">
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
                      {l.desc && <span className="text-[9px] text-sky-500 font-medium italic mt-0.5">{l.desc}</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Subtitles Option Tab panel (standalone mode only) */}
            {activeMenu === "subs" && externalSection === undefined && (
              <div className="space-y-2 pt-2 border-t border-white/10">
                <p className="text-[11px] text-gray-300 font-bold uppercase tracking-wider">Closed Captions &amp; Subtitles:</p>
                <div className="bg-sky-500/10 border border-sky-500/20 p-2 rounded text-[11px] text-sky-300 leading-relaxed">
                  <strong>Tip:</strong> For cloud-synced subtitles inside the video, also check the <strong>CC</strong> icon on the video bar itself.
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SUBTITLES.map((s, i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => handleSubtitleSelect(s.name)}
                      className={`min-h-[44px] text-left p-2.5 rounded-xl border text-xs flex items-center justify-between transition-all cursor-pointer ${
                        selectedSubtitle === s.name 
                          ? "bg-sky-500/20 border-sky-400 text-sky-200 font-bold" 
                          : "bg-white/5 hover:bg-white/10 border-white/10 text-gray-300"
                      }`}
                    >
                      <div>
                        <span className="font-bold block">{s.name}</span>
                        <span className="text-[10px] text-gray-400">{s.desc}</span>
                      </div>
                      {selectedSubtitle === s.name && <Check className="w-4 h-4 text-sky-400 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Ambient Glow Settings Panel */}
            {activeMenu === "ambient" && (
              <div className="space-y-3">
                <div className="bg-sky-500/10 border border-sky-500/20 p-2 rounded text-[10px] text-sky-300 leading-relaxed text-left">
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
                        ? "bg-sky-500 text-black shadow-lg shadow-sky-500/20 border border-sky-400/40" 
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
                          className="w-28 sm:w-32 h-1 rounded-lg appearance-none cursor-pointer bg-neutral-700 accent-sky-400"
                          title="Tune room coverage spread and glow intensity"
                        />
                        <span className="text-[10px] font-mono text-sky-400 min-w-[32px] text-right font-bold bg-neutral-900/40 px-1.5 py-0.5 rounded border border-sky-500/15">{ambientGlowIntensity}%</span>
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
                                  ? "bg-sky-500/30 border-sky-400/40 text-white font-extrabold scale-[1.02] shadow-md shadow-sky-500/10"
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
                              ? "bg-sky-500 text-black shadow-md shadow-sky-500/20 border border-sky-400/30" 
                              : "bg-neutral-800 text-zinc-400 border border-white/5"
                          }`}
                        >
                          {isAiDirectorActive ? "● ACTIVE DIRECTING" : "○ DEACTIVATED"}
                        </button>
                      </div>
                      
                      {isAiDirectorActive && (
                        <div className="p-2 bg-neutral-950/80 rounded border border-sky-500/15 font-mono text-[8.5px] text-sky-400 flex items-center space-x-2 animate-pulse">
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
                          <span className="px-2 py-0.5 bg-neutral-900/80 text-sky-400 font-mono font-extrabold text-[8.5px] rounded border border-sky-500/30 animate-pulse tracking-widest uppercase shrink-0">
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
                                  ? "bg-sky-500/30 border-sky-400/40 text-white font-extrabold scale-[1.02] shadow-md shadow-sky-500/10" 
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
                            <span className="text-sky-400 font-bold flex items-center gap-1.5">
                              <span className="text-[11px]">🗣️</span> Dialogue Scene (Warm golden face wash)
                            </span>
                          )}
                          {cinematicScene === "suspense" && (
                            <span className="text-sky-400 font-bold flex items-center gap-1.5">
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
                          { id: "gold", label: "Warm Horizon", class: "border-orange-400/35 text-orange-200 hover:border-orange-400 bg-orange-500/10" },
                          { id: "rose", label: "Neon Rose", class: "border-rose-500/30 text-rose-300 hover:border-rose-400 bg-rose-500/5" },
                          { id: "emerald", label: "Aurora Green", class: "border-emerald-500/30 text-emerald-300 hover:border-emerald-400 bg-emerald-500/5" },
                          { id: "crimson", label: "Crimson Fury", class: "border-rose-600/30 text-rose-400 hover:border-rose-500 bg-rose-600/5" },
                          { id: "amber", label: "Volcanic Ember", class: "border-orange-600/35 text-orange-300 hover:border-orange-500 bg-orange-600/10" },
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
                    Keep Ad-Shield <strong className="text-white">OFF (🔓 Choose Settings)</strong>, then tap the Play button directly inside the video screen. If a server still looks blank on a phone or private browser, tap <strong className="text-sky-300">Open Stream Direct ↗</strong> or try another server (1–13).
                  </p>
                </div>

                <div className="space-y-1.5 p-3 bg-white/5 rounded-xl border border-white/5">
                  <p className="font-bold text-white flex items-center space-x-1">
                    <span className="text-emerald-500 font-black">2.</span>
                    <span>To Block Accidental Popup Taps:</span>
                  </p>
                  <p>
                    After your video starts playing, you can optionally tap <strong className="text-white">Lock Player Touches</strong> to shield accidental screen taps from opening popup tabs. Tap <strong className="text-sky-300">🔓 Unlock Video Controls</strong> anytime to pause or adjust quality.
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Standalone controller row only if rendered outside App's unified primary dock */}
      {externalSection === undefined && (
        <div className="bg-neutral-950 border border-white/10 rounded-xl p-3 flex flex-col md:flex-row items-center justify-between gap-3.5 mt-2">
          <div className="text-left">
            <span className="text-xs font-bold text-sky-400 block">Playback Controls</span>
            <span className="text-[11px] text-gray-400">Play, pause, rewind 10s, or switch to fullscreen.</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (onSeekBackward) onSeekBackward();
                triggerAlert("Rewound 10 seconds.");
              }}
              className="min-h-[44px] flex items-center px-3.5 py-2 bg-[#11131a] hover:bg-neutral-800 rounded-xl text-xs font-bold border border-white/10 transition-colors cursor-pointer text-gray-200"
            >
              <span>-10s</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const nextState = !isPlaying;
                setLocalIsPlaying(nextState);
                if (onPlayToggle) onPlayToggle(nextState);
                triggerAlert(nextState ? "Resumed playback." : "Paused playback.");
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer text-white ${
                isPlaying ? "bg-sky-600 hover:bg-sky-500" : "bg-emerald-600 hover:bg-emerald-500"
              }`}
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

            <button
              type="button"
              onClick={() => {
                if (onFullscreenToggle) onFullscreenToggle();
              }}
              className="min-h-[44px] px-3.5 py-2 bg-white/10 hover:bg-white/15 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Laptop className="w-4 h-4" />
              <span>Fullscreen</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
