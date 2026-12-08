import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, Languages, Check, Sliders, Film, Sparkles, Server, 
  Tv, Volume2, Globe, Shield, Info, Sun, Moon, Zap, 
  Subtitles, Gauge, BatteryCharging, LayoutGrid, VolumeX, Eye, Briefcase, Wifi
} from "lucide-react";
import { SUPPORTED_LANGUAGES, LanguageOption, getTranslation } from "../translations";
import { STREAMING_SERVERS, normalizeServerId } from "../lib/streamingServers";
import { safeSetStorage } from "../lib/safeWeb";

export interface AppSettingsModalProps {
  onOpenAcquisitionModal?: () => void;
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: string;
  onLanguageChange: (langCode: string) => void;
  currentServer: string;
  onServerChange?: (server: string) => void;
  isIntroEnabled: boolean;
  onIntroToggle?: (enabled: boolean) => void;
  isAmbientGlowActive?: boolean;
  onAmbientGlowToggle?: (active: boolean) => void;
  appTheme?: "dark" | "light" | "midnight" | "amoled";
  onThemeChange?: (theme: "dark" | "light" | "midnight" | "amoled") => void;
  autoPlayNext?: boolean;
  onAutoPlayNextToggle?: (enabled: boolean) => void;
  streamingQuality?: "auto" | "4k" | "1080p" | "720p";
  onStreamingQualityChange?: (quality: "auto" | "4k" | "1080p" | "720p") => void;
  defaultSubtitleLang?: string;
  onDefaultSubtitleLangChange?: (lang: string) => void;
  bufferStrategy?: "aggressive" | "balanced" | "data_saver";
  onBufferStrategyChange?: (strategy: "aggressive" | "balanced" | "data_saver") => void;
  isDataSaver?: boolean;
  onDataSaverToggle?: (enabled: boolean) => void;
  soundEffectsEnabled?: boolean;
  onSoundEffectsToggle?: (enabled: boolean) => void;
  layoutDensity?: "comfortable" | "compact";
  onLayoutDensityChange?: (density: "comfortable" | "compact") => void;
  lowPowerMode?: boolean;
  onLowPowerModeToggle?: (enabled: boolean) => void;
  autoFailoverEnabled?: boolean;
  onAutoFailoverToggle?: (enabled: boolean) => void;
  popcornAiDefault?: boolean;
  onPopcornAiDefaultToggle?: (enabled: boolean) => void;
  popcornAiLang?: string;
  onPopcornAiLangChange?: (lang: string) => void;
}

export default function AppSettingsModal({
  isOpen,
  onClose,
  currentLanguage,
  onLanguageChange,
  currentServer,
  onServerChange,
  isIntroEnabled,
  onIntroToggle,
  isAmbientGlowActive = true,
  onAmbientGlowToggle,
  appTheme = "dark",
  onThemeChange,
  autoPlayNext = true,
  onAutoPlayNextToggle,
  streamingQuality = "auto",
  onStreamingQualityChange,
  defaultSubtitleLang = "off",
  onDefaultSubtitleLangChange,
  bufferStrategy = "balanced",
  onBufferStrategyChange,
  isDataSaver = false,
  onDataSaverToggle,
  soundEffectsEnabled = true,
  onSoundEffectsToggle,
  layoutDensity = "comfortable",
  onLayoutDensityChange,
  lowPowerMode = false,
  onLowPowerModeToggle,
  autoFailoverEnabled = true,
  onAutoFailoverToggle,
  popcornAiDefault = true,
  onPopcornAiDefaultToggle,
  popcornAiLang = "en",
  onPopcornAiLangChange,
  onOpenAcquisitionModal
}: AppSettingsModalProps) {
  const [activeTab, setActiveTab] = useState<"appearance" | "language" | "playback" | "audio" | "performance">("appearance");
  const [selectedLang, setSelectedLang] = useState<string>(currentLanguage || "en");
  const [justSavedNotification, setJustSavedNotification] = useState<string | null>(null);

  useEffect(() => {
    setSelectedLang(currentLanguage || "en");
  }, [currentLanguage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const t = (key: string, fallback?: string) => getTranslation(selectedLang, key) || fallback || key;

  const showNotify = (msg: string) => {
    setJustSavedNotification(msg);
    setTimeout(() => setJustSavedNotification(null), 2500);
  };

  const handleSelectLanguage = (code: string) => {
    setSelectedLang(code);
    onLanguageChange(code);
    safeSetStorage("arena_ui_language", code);
    const langObj = SUPPORTED_LANGUAGES.find(l => l.code === code);
    showNotify(`Language set to ${langObj?.name || code} ${langObj?.flag || ""}!`);
  };

  const handleThemeSelect = (theme: "dark" | "light" | "midnight" | "amoled") => {
    if (onThemeChange) onThemeChange(theme);
    safeSetStorage("arena_app_theme", theme);
    showNotify(`Theme set to ${theme.toUpperCase()} mode!`);
  };

  const handleServerSelect = (srvId: string) => {
    if (onServerChange) onServerChange(srvId);
    safeSetStorage("arena_default_server", srvId);
    showNotify(`Default server updated to ${srvId.toUpperCase()}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto overscroll-contain">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ type: "spring", stiffness: 450, damping: 32 }}
            className="relative w-full max-w-3xl bg-neutral-950 border border-white/15 rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden z-10 flex flex-col max-h-[92dvh] my-auto"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/25">
                  <Sliders className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white text-base font-display font-black tracking-tight flex items-center gap-2">
                    <span>{t("settings_title", "App Preferences & Settings")}</span>
                    <span className="text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full uppercase">
                      VIP System v3.0
                    </span>
                  </h3>
                  <p className="text-[11px] text-gray-400 font-sans">
                    Customise themes, streaming server preferences, language, audio and playback engine.
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center space-x-1 px-4 pt-3 border-b border-white/5 bg-neutral-900/50 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveTab("appearance")}
                className={`px-3 py-2 rounded-t-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer border-b-2 shrink-0 ${
                  activeTab === "appearance"
                    ? "text-amber-400 border-amber-400/40 bg-neutral-900/20"
                    : "text-gray-400 border-transparent hover:text-white"
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Theme & Display</span>
              </button>

              <button
                onClick={() => setActiveTab("language")}
                className={`px-3 py-2 rounded-t-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer border-b-2 shrink-0 ${
                  activeTab === "language"
                    ? "text-amber-400 border-amber-400/40 bg-neutral-900/20"
                    : "text-gray-400 border-transparent hover:text-white"
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Language</span>
                <span className="text-[9px] bg-white/10 px-1 py-0.2 rounded font-mono uppercase">
                  {selectedLang.toUpperCase()}
                </span>
              </button>

              <button
                onClick={() => setActiveTab("playback")}
                className={`px-3 py-2 rounded-t-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer border-b-2 shrink-0 ${
                  activeTab === "playback"
                    ? "text-amber-400 border-amber-400 bg-amber-950/20"
                    : "text-gray-400 border-transparent hover:text-white"
                }`}
              >
                <Server className="w-3.5 h-3.5" />
                <span>Servers & Quality</span>
              </button>

              <button
                onClick={() => setActiveTab("audio")}
                className={`px-3 py-2 rounded-t-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer border-b-2 shrink-0 ${
                  activeTab === "audio"
                    ? "text-amber-400 border-amber-400/40 bg-neutral-900/20"
                    : "text-gray-400 border-transparent hover:text-white"
                }`}
              >
                <Subtitles className="w-3.5 h-3.5" />
                <span>Audio & Popcorn AI</span>
              </button>

              <button
                onClick={() => setActiveTab("performance")}
                className={`px-3 py-2 rounded-t-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer border-b-2 shrink-0 ${
                  activeTab === "performance"
                    ? "text-emerald-400 border-emerald-400 bg-emerald-950/20"
                    : "text-gray-400 border-transparent hover:text-white"
                }`}
              >
                <Gauge className="w-3.5 h-3.5" />
                <span>Performance</span>
              </button>
            </div>

            {/* Notification Toast */}
            {justSavedNotification && (
              <motion.div 
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mx-5 mt-3 p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-2"
              >
                <Check className="w-4 h-4 text-emerald-400" />
                <span>{justSavedNotification}</span>
              </motion.div>
            )}

            {/* Body */}
            <div className="p-5 overflow-y-auto space-y-4 flex-1">
              
              {/* Commercial Asset & Sale Banner */}
              {onOpenAcquisitionModal && (
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-950/40 via-neutral-900 to-black border border-amber-500/30 flex items-center justify-between gap-3 shadow-md">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
                      <Briefcase className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-white flex items-center gap-1.5 font-sans">
                        <span>Movie Arena Commercial Asset Portal</span>
                        <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[9px] font-mono">For Sale</span>
                      </span>
                      <p className="text-[10px] text-zinc-400">Valuation calculator, marketplace listing guides &amp; turnkey transfer checklist.</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      onOpenAcquisitionModal();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-extrabold uppercase tracking-wider shrink-0 transition-all cursor-pointer shadow-md shadow-amber-500/10"
                  >
                    Open Kit
                  </button>
                </div>
              )}

              {/* TAB 1: THEME & DISPLAY */}
              {activeTab === "appearance" && (
                <div className="space-y-4">
                  {/* Theme Mode Selector */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Sun className="w-4 h-4 text-amber-400" />
                        <h4 className="text-white text-xs font-bold uppercase tracking-wider font-mono">
                          Color Scheme & Cinema Theme
                        </h4>
                      </div>
                      <span className="text-[10px] text-amber-400 font-mono font-bold">Live Theme Switcher</span>
                    </div>
                    <p className="text-[11px] text-gray-400">
                      Switch between pitch OLED dark, midnight navy, and crisp light mode.
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                      {[
                        { id: "dark", label: "Cinema Dark", desc: "OLED Midnight (Default)", icon: <Moon className="w-4 h-4 text-amber-400" />, border: "border-amber-500/40" },
                        { id: "light", label: "Studio Light", desc: "Crisp High Contrast", icon: <Sun className="w-4 h-4 text-amber-400" />, border: "border-amber-400" },
                        { id: "midnight", label: "Midnight Navy", desc: "Deep Sapphire Blue", icon: <Film className="w-4 h-4 text-amber-400" />, border: "border-amber-400/40" },
                        { id: "amoled", label: "True AMOLED", desc: "#000000 Zero Black", icon: <Eye className="w-4 h-4 text-amber-400" />, border: "border-amber-400/40" }
                      ].map(thm => {
                        const isCur = appTheme === thm.id;
                        return (
                          <button
                            key={thm.id}
                            type="button"
                            onClick={() => handleThemeSelect(thm.id as any)}
                            className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                              isCur
                                ? `bg-white/10 ${thm.border} text-white shadow-lg ring-1 ring-white/30 scale-[1.02]`
                                : "bg-neutral-950 border-white/5 hover:border-white/15 text-gray-300"
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              {thm.icon}
                              {isCur && <Check className="w-3.5 h-3.5 text-amber-400" />}
                            </div>
                            <div>
                              <span className="text-xs font-bold text-white block">{thm.label}</span>
                              <span className="text-[9px] text-gray-400 font-mono block mt-0.5">{thm.desc}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Setting 1: Ambient Cinema Glow */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <div className="space-y-0.5 pr-3">
                      <div className="flex items-center space-x-2">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <h4 className="text-white text-xs font-bold font-sans">
                          Ambient Backlight Cinema Ambilight
                        </h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Diffuses colored atmospheric theater lighting around the video player canvas.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !isAmbientGlowActive;
                        if (onAmbientGlowToggle) onAmbientGlowToggle(next);
                        safeSetStorage("arena_ambient_glow", next ? "true" : "false");
                      }}
                      className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                        isAmbientGlowActive ? "bg-amber-500" : "bg-neutral-800"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform absolute top-0.5 ${
                        isAmbientGlowActive ? "left-6.5" : "left-0.5"
                      }`} />
                    </button>
                  </div>

                  {/* Setting 2: Poster Card Layout Density */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <div className="space-y-0.5 pr-3">
                      <div className="flex items-center space-x-2">
                        <LayoutGrid className="w-4 h-4 text-amber-400" />
                        <h4 className="text-white text-xs font-bold font-sans">
                          Card Layout Density
                        </h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Choose between spacious comfortable artwork cards or a high-density compact browse view.
                      </p>
                    </div>
                    <div className="flex items-center bg-black/60 p-1 rounded-xl border border-white/10 text-xs font-bold font-mono">
                      <button
                        type="button"
                        onClick={() => {
                          if (onLayoutDensityChange) onLayoutDensityChange("comfortable");
                          safeSetStorage("arena_layout_density", "comfortable");
                          showNotify("Comfortable layout selected");
                        }}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          layoutDensity === "comfortable" ? "bg-amber-500 text-black font-extrabold" : "text-gray-400 hover:text-black"
                        }`}
                      >
                        Comfort
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (onLayoutDensityChange) onLayoutDensityChange("compact");
                          safeSetStorage("arena_layout_density", "compact");
                          showNotify("Compact high-density grid selected");
                        }}
                        className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                          layoutDensity === "compact" ? "bg-amber-500 text-black font-extrabold" : "text-gray-400 hover:text-black"
                        }`}
                      >
                        Compact
                      </button>
                    </div>
                  </div>

                  {/* Setting 3: Cinema Studio 9s Intro */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <div className="space-y-0.5 pr-3">
                      <div className="flex items-center space-x-2">
                        <Film className="w-4 h-4 text-amber-400" />
                        <h4 className="text-white text-xs font-bold font-sans">
                          {t("settings_intro_animation", "Movie Arena Studio Intro")}
                        </h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        {t("settings_intro_desc", "Play the 9.0s cinematic aperture heraldic fanfare before starting a film.")}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !isIntroEnabled;
                        if (onIntroToggle) onIntroToggle(next);
                        safeSetStorage("arena_intro_enabled", next ? "true" : "false");
                      }}
                      className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                        isIntroEnabled ? "bg-amber-500" : "bg-neutral-800"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform absolute top-0.5 ${
                        isIntroEnabled ? "left-6.5" : "left-0.5"
                      }`} />
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: LANGUAGE SELECTION */}
              {activeTab === "language" && (
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white text-xs font-bold uppercase tracking-wider font-mono">
                        {t("settings_language_title", "UI Display Language")}
                      </h4>
                      <p className="text-[11px] text-gray-400">
                        Choose your language. Headers, tabs, search, and controls update instantly across the entire app.
                      </p>
                    </div>
                    <span className="text-[10px] font-mono text-amber-400 bg-[#131826] px-2.5 py-1 rounded-full border border-amber-500/35">
                      10 Languages Active
                    </span>
                  </div>

                  {/* Language Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {SUPPORTED_LANGUAGES.map((lang: LanguageOption) => {
                      const isSelected = selectedLang === lang.code;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => handleSelectLanguage(lang.code)}
                          className={`flex items-center justify-between p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? "bg-neutral-900/60 border-amber-500/35 text-white shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/50 scale-[1.01]"
                              : "bg-neutral-900/60 hover:bg-neutral-800 border-white/5 hover:border-white/20 text-gray-300 hover:text-white"
                          }`}
                        >
                          <div className="flex items-center space-x-3 min-w-0">
                            <span className="text-2xl select-none shrink-0">{lang.flag}</span>
                            <div className="min-w-0">
                              <div className="flex items-center space-x-1.5">
                                <span className="font-bold text-xs truncate text-white">{lang.nativeName}</span>
                                {lang.direction === "rtl" && (
                                  <span className="text-[8px] bg-amber-500/20 text-amber-300 px-1 py-0.2 rounded font-mono">RTL</span>
                                )}
                              </div>
                              <span className="text-[10px] text-gray-400 font-mono block truncate">
                                {lang.name} • {lang.code.toUpperCase()}
                              </span>
                            </div>
                          </div>

                          <div className="shrink-0 ml-2">
                            {isSelected ? (
                              <div className="w-5 h-5 rounded-full bg-amber-500 text-black flex items-center justify-center shadow-md">
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              </div>
                            ) : (
                              <div className="w-5 h-5 rounded-full border border-white/20" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 3: PLAYBACK & SERVERS */}
              {activeTab === "playback" && (
                <div className="space-y-4">
                  {/* Default Stream Server */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Server className="w-4 h-4 text-amber-400" />
                        <h4 className="text-white text-xs font-bold uppercase tracking-wider font-mono">
                          {t("settings_default_server", "Default Streaming Server")}
                        </h4>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-mono font-bold">{STREAMING_SERVERS.length} Functional Nodes</span>
                    </div>
                    <p className="text-[11px] text-gray-400">
                      Target server to initialize when clicking "Watch Now". All servers run with unrestricted playback and zero sandbox blocks.
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                      {STREAMING_SERVERS.map(srv => {
                        const isCur = normalizeServerId(currentServer) === srv.id;
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => handleServerSelect(srv.id)}
                            className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                              isCur
                                ? "bg-amber-500/20 border-amber-400 text-white shadow-md shadow-amber-500/10"
                                : "bg-neutral-950 border-white/5 hover:border-white/15 text-gray-300"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-white truncate">{srv.label}: {srv.name}</span>
                              {isCur && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span>}
                            </div>
                            <span className="text-[9px] text-gray-400 font-mono block mt-0.5 truncate">{srv.description}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Setting 4: Preferred Streaming Quality */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <div className="space-y-0.5 pr-3">
                      <div className="flex items-center space-x-2">
                        <Tv className="w-4 h-4 text-amber-400" />
                        <h4 className="text-white text-xs font-bold font-sans">
                          Preferred Streaming Quality
                        </h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Default resolution target requested from media servers on playback start.
                      </p>
                    </div>
                    <select
                      value={streamingQuality}
                      onChange={(e) => {
                        const val = e.target.value as any;
                        if (onStreamingQualityChange) onStreamingQualityChange(val);
                        safeSetStorage("arena_streaming_quality", val);
                        showNotify(`Quality preference set to ${val.toUpperCase()}`);
                      }}
                      className="bg-neutral-950 border border-white/15 text-white text-xs font-bold p-2 px-3 rounded-xl cursor-pointer outline-none font-mono"
                    >
                      <option value="auto">Auto (Best Available)</option>
                      <option value="4k">4K Ultra HD (2160p)</option>
                      <option value="1080p">Full HD (1080p)</option>
                      <option value="720p">HD / Data Saver (720p)</option>
                    </select>
                  </div>

                  {/* Setting 5: Auto-Play Next Episode */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <div className="space-y-0.5 pr-3">
                      <div className="flex items-center space-x-2">
                        <Zap className="w-4 h-4 text-emerald-400" />
                        <h4 className="text-white text-xs font-bold font-sans">
                          Auto-Play Next Episode
                        </h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Automatically advances to the next TV episode when current episode concludes.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !autoPlayNext;
                        if (onAutoPlayNextToggle) onAutoPlayNextToggle(next);
                        safeSetStorage("arena_autoplay_next", next ? "true" : "false");
                      }}
                      className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                        autoPlayNext ? "bg-emerald-600" : "bg-neutral-800"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform absolute top-0.5 ${
                        autoPlayNext ? "left-6.5" : "left-0.5"
                      }`} />
                    </button>
                  </div>

                  {/* Setting 6: Auto Server Failover Guard */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <div className="space-y-0.5 pr-3">
                      <div className="flex items-center space-x-2">
                        <Shield className="w-4 h-4 text-amber-400" />
                        <h4 className="text-white text-xs font-bold font-sans">
                          Auto Server Failover Guard
                        </h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Automatically rescues and switches to backup stream node if current server experiences timeout or connection freeze.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !autoFailoverEnabled;
                        if (onAutoFailoverToggle) onAutoFailoverToggle(next);
                        safeSetStorage("arena_auto_failover", next ? "true" : "false");
                      }}
                      className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                        autoFailoverEnabled ? "bg-rose-600" : "bg-neutral-800"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform absolute top-0.5 ${
                        autoFailoverEnabled ? "left-6.5" : "left-0.5"
                      }`} />
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 4: AUDIO & SUBTITLES */}
              {activeTab === "audio" && (
                <div className="space-y-4">
                  {/* Setting 7: Default Subtitle Language */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <div className="space-y-0.5 pr-3">
                      <div className="flex items-center space-x-2">
                        <Subtitles className="w-4 h-4 text-amber-400" />
                        <h4 className="text-white text-xs font-bold font-sans">
                          Default Subtitle Track
                        </h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Default subtitle language track to automatically request on movie start.
                      </p>
                    </div>
                    <select
                      value={defaultSubtitleLang}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (onDefaultSubtitleLangChange) onDefaultSubtitleLangChange(val);
                        safeSetStorage("arena_default_sub", val);
                        showNotify(`Default subtitle track: ${val.toUpperCase()}`);
                      }}
                      className="bg-neutral-950 border border-white/15 text-white text-xs font-bold p-2 px-3 rounded-xl cursor-pointer outline-none font-mono"
                    >
                      <option value="off">Off (Subtitles Disabled)</option>
                      <option value="en">English (CC)</option>
                      <option value="sw">Kiswahili</option>
                      <option value="es">Español</option>
                      <option value="fr">Français</option>
                      <option value="de">Deutsch</option>
                      <option value="ar">العربية (Arabic)</option>
                    </select>
                  </div>

                  {/* Setting 8: Popcorn AI Live Translation Default */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <div className="space-y-0.5 pr-3">
                      <div className="flex items-center space-x-2">
                        <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
                        <h4 className="text-white text-xs font-bold font-sans">
                          Popcorn AI Live Speech-to-Subtitles
                        </h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Enable real-time AI live subtitles and translation on playback start.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !popcornAiDefault;
                        if (onPopcornAiDefaultToggle) onPopcornAiDefaultToggle(next);
                        safeSetStorage("arena_popcorn_default", next ? "true" : "false");
                      }}
                      className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                        popcornAiDefault ? "bg-amber-500" : "bg-neutral-800"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform absolute top-0.5 ${
                        popcornAiDefault ? "left-6.5" : "left-0.5"
                      }`} />
                    </button>
                  </div>

                  {/* Setting 9: Popcorn AI Target Translation Language */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <div className="space-y-0.5 pr-3">
                      <div className="flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-amber-400" />
                        <h4 className="text-white text-xs font-bold font-sans">
                          Popcorn AI Target Language
                        </h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Target language into which Popcorn AI translates dialogue in real time.
                      </p>
                    </div>
                    <select
                      value={popcornAiLang}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (onPopcornAiLangChange) onPopcornAiLangChange(val);
                        safeSetStorage("arena_popcorn_lang", val);
                        showNotify(`Popcorn AI language: ${val.toUpperCase()}`);
                      }}
                      className="bg-neutral-950 border border-white/15 text-white text-xs font-bold p-2 px-3 rounded-xl cursor-pointer outline-none font-mono"
                    >
                      <option value="en">English</option>
                      <option value="sw">Kiswahili (East Africa)</option>
                      <option value="fr">Français</option>
                      <option value="es">Español</option>
                      <option value="de">Deutsch</option>
                      <option value="ar">العربية (Arabic)</option>
                      <option value="zh">中文 (Chinese)</option>
                    </select>
                  </div>

                  {/* Setting 10: Sound Effects & UI Chimes */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <div className="space-y-0.5 pr-3">
                      <div className="flex items-center space-x-2">
                        <Volume2 className="w-4 h-4 text-amber-400" />
                        <h4 className="text-white text-xs font-bold font-sans">
                          Audio Chimes & Sound Effects
                        </h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Play tactile acoustic chimes and pleasant sound cues on bookmarking, server swap and notifications.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !soundEffectsEnabled;
                        if (onSoundEffectsToggle) onSoundEffectsToggle(next);
                        safeSetStorage("arena_sound_effects", next ? "true" : "false");
                      }}
                      className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                        soundEffectsEnabled ? "bg-amber-500" : "bg-neutral-800"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform absolute top-0.5 ${
                        soundEffectsEnabled ? "left-6.5" : "left-0.5"
                      }`} />
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 5: PERFORMANCE & BUFFER */}
              {activeTab === "performance" && (
                <div className="space-y-4">
                  {/* Setting: High Data Saver Mode */}
                  <div className="bg-neutral-900/70 border border-amber-500/30 rounded-2xl p-4 flex items-center justify-between">
                    <div className="space-y-0.5 pr-3">
                      <div className="flex items-center space-x-2">
                        <Wifi className="w-4 h-4 text-amber-400" />
                        <h4 className="text-white text-xs font-bold font-sans flex items-center gap-2">
                          <span>Data Saver & Mobile Bundle Shield</span>
                          <span className="text-[9px] font-mono bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/30 font-bold">
                            Saves ~75% Data
                          </span>
                        </h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Optimizes poster resolutions to compressed formats, pauses background prefetching, and minimizes network bundle usage.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !isDataSaver;
                        if (onDataSaverToggle) onDataSaverToggle(next);
                        safeSetStorage("arena_data_saver", next ? "true" : "false");
                        showNotify(next ? "Data Saver activated (~75% bundle savings)" : "Data Saver deactivated");
                      }}
                      className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                        isDataSaver ? "bg-amber-500" : "bg-neutral-800"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform absolute top-0.5 ${
                        isDataSaver ? "left-6.5" : "left-0.5"
                      }`} />
                    </button>
                  </div>

                  {/* Setting 11: Buffer Strategy */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Gauge className="w-4 h-4 text-emerald-400" />
                        <h4 className="text-white text-xs font-bold uppercase tracking-wider font-mono">
                          Video Buffer & Preload Strategy
                        </h4>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-mono font-bold">Latency Optimization</span>
                    </div>
                    <p className="text-[11px] text-gray-400">
                      Determine how aggressively stream chunks are pre-cached into browser RAM.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                      {[
                        { id: "aggressive", label: "Aggressive Preload", desc: "Pre-caches 60s ahead for ultra smooth scrub" },
                        { id: "balanced", label: "Balanced (Recommended)", desc: "Standard 25s buffer, optimal for all WiFi" },
                        { id: "data_saver", label: "Data Saver Mode", desc: "Minimal chunk buffer, saves mobile cellular data" }
                      ].map(str => {
                        const isCur = bufferStrategy === str.id;
                        return (
                          <button
                            key={str.id}
                            type="button"
                            onClick={() => {
                              if (onBufferStrategyChange) onBufferStrategyChange(str.id as any);
                              safeSetStorage("arena_buffer_strategy", str.id);
                              showNotify(`Buffer strategy: ${str.label}`);
                            }}
                            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                              isCur
                                ? "bg-emerald-500/20 border-emerald-400 text-white shadow-md shadow-emerald-500/10 ring-1 ring-emerald-500/30"
                                : "bg-neutral-950 border-white/5 hover:border-white/15 text-gray-300"
                            }`}
                          >
                            <span className="text-xs font-bold text-white block">{str.label}</span>
                            <span className="text-[9px] text-gray-400 font-mono block mt-1">{str.desc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Setting 12: Low Power Mode / FPS Booster */}
                  <div className="bg-neutral-900/70 border border-white/10 rounded-2xl p-4 flex items-center justify-between">
                    <div className="space-y-0.5 pr-3">
                      <div className="flex items-center space-x-2">
                        <BatteryCharging className="w-4 h-4 text-emerald-400" />
                        <h4 className="text-white text-xs font-bold font-sans">
                          Hardware Acceleration & Battery Saver
                        </h4>
                      </div>
                      <p className="text-[11px] text-gray-400">
                        Disables heavy backdrop blurs, reduces GPU rasterization overhead, and saves battery on laptops/phones.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !lowPowerMode;
                        if (onLowPowerModeToggle) onLowPowerModeToggle(next);
                        safeSetStorage("arena_low_power", next ? "true" : "false");
                      }}
                      className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                        lowPowerMode ? "bg-emerald-600" : "bg-neutral-800"
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform absolute top-0.5 ${
                        lowPowerMode ? "left-6.5" : "left-0.5"
                      }`} />
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Footer */}
            <div className="px-5 py-3.5 border-t border-white/10 bg-neutral-950 flex items-center justify-between">
              <span className="text-[10px] text-gray-500 font-mono">
                All 12+ settings persist across your browser sessions automatically
              </span>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-500 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs uppercase rounded-xl transition-all shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer"
              >
                {t("settings_close", "Save & Close")}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
