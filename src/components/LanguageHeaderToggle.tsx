import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Globe, Check, ChevronDown, Settings } from "lucide-react";
import { SUPPORTED_LANGUAGES, LanguageOption } from "../translations";
import { safeSetStorage } from "../lib/safeWeb";

interface LanguageHeaderToggleProps {
  currentLanguage: string;
  onLanguageChange: (langCode: string) => void;
  onOpenSettingsModal?: () => void;
}

export default function LanguageHeaderToggle({
  currentLanguage,
  onLanguageChange,
  onOpenSettingsModal
}: LanguageHeaderToggleProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeLang = SUPPORTED_LANGUAGES.find(l => l.code === currentLanguage) || SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen]);

  const handleSelect = (code: string) => {
    onLanguageChange(code);
    safeSetStorage("arena_ui_language", code);
    setIsOpen(false);
  };

  return (
    <div className="relative shrink-0" ref={containerRef}>
      {/* Quick Header Toggle Button */}
      <button
        type="button"
        id="header-language-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-neutral-900/90 hover:bg-neutral-800 border border-white/10 text-gray-200 hover:text-white px-2.5 sm:px-3 py-1.5 rounded-full flex items-center space-x-1.5 cursor-pointer transition-all hover:scale-105 active:scale-95 text-xs font-bold shadow-md shadow-black/20"
        title="Switch UI language (Soma kwa Kiswahili, English, etc.)"
      >
        <span className="text-sm select-none">{activeLang.flag}</span>
        <span className="font-mono text-[11px] font-black uppercase tracking-wider text-amber-300">
          {activeLang.code}
        </span>
        <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Floating Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 450, damping: 30 }}
            className="absolute right-0 mt-2 w-72 bg-neutral-950/98 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden z-50 p-2 space-y-1"
          >
            {/* Dropdown Header */}
            <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-white">
                <Globe className="w-3.5 h-3.5 text-amber-400" />
                <span>UI Display Language</span>
              </div>
              <span className="text-[9px] font-mono text-amber-400 bg-neutral-900/80 px-1.5 py-0.5 rounded border border-amber-500/35">
                10 Languages
              </span>
            </div>

            {/* List of Languages */}
            <div className="max-h-60 overflow-y-auto space-y-1 py-1 pr-0.5">
              {SUPPORTED_LANGUAGES.map((lang: LanguageOption) => {
                const isSelected = lang.code === currentLanguage;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleSelect(lang.code)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-amber-500/20 text-white font-extrabold border border-amber-500/40"
                        : "text-gray-300 hover:text-white hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <span className="text-lg select-none shrink-0">{lang.flag}</span>
                      <div className="min-w-0">
                        <span className="text-xs block truncate font-sans">{lang.nativeName}</span>
                        <span className="text-[9px] text-gray-500 font-mono block truncate">{lang.name}</span>
                      </div>
                    </div>

                    {isSelected && (
                      <Check className="w-4 h-4 text-amber-400 shrink-0 stroke-[3]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Settings Modal Launcher link */}
            {onOpenSettingsModal && (
              <div className="pt-1 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenSettingsModal();
                  }}
                  className="w-full flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] font-bold text-gray-300 hover:text-white transition-all cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5 text-amber-400" />
                  <span>Open Full Settings Modal ⚙️</span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
