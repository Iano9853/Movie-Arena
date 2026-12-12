import React, { useRef } from "react";
import {
  Search,
  Mic,
  X,
  Film,
  Tv,
  Smile,
  Music,
  History,
  Download,
  GraduationCap,
  Radio,
  Trophy,
  Disc,
  Clock,
  Sparkles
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
  isListening = false,
  onStartVoice,
  badgeLabel
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearchTrigger = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (inputRef.current) {
      inputRef.current.blur();
    }
    if (onSubmit) {
      onSubmit(value);
    } else {
      onChange(value);
    }

    setTimeout(() => {
      const resultsAnchor =
        document.getElementById("search-results-anchor") ||
        document.getElementById("main-content-grid");
      if (resultsAnchor) {
        resultsAnchor.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  };

  const renderSectionIcon = () => {
    const cls = "w-4 h-4 text-cyan-400";
    switch (sectionId) {
      case "anime":
        return <Sparkles className={cls} />;
      case "tv":
      case "arena_tv":
        return <Tv className={cls} />;
      case "j_kids":
      case "cartoons":
      case "animations":
        return <Smile className={cls} />;
      case "music":
        return <Music className={cls} />;
      case "highschool":
        return <GraduationCap className={cls} />;
      case "reality":
        return <Trophy className="w-4 h-4 text-amber-400" />;
      case "downloads":
        return <Download className={cls} />;
      case "history":
        return <History className={cls} />;
      case "coming_soon":
        return <Clock className="w-4 h-4 text-amber-400" />;
      case "swahili":
        return <Disc className="w-4 h-4 text-amber-400" />;
      default:
        return <Film className={cls} />;
    }
  };

  return (
    <div className="w-full relative">
      <div className="w-full rounded-2xl p-3.5 sm:p-4 bg-[#101826] border border-white/10 transition-colors">
        {/* Compact Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#162032] border border-white/10 flex items-center justify-center shrink-0">
              {renderSectionIcon()}
            </div>
            <div className="min-w-0 text-left">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="text-sm font-display font-bold tracking-tight text-white truncate">
                  {title}
                </h4>
                {badgeLabel && (
                  <span className="text-[11px] text-amber-400 font-medium whitespace-nowrap">
                    · {badgeLabel}
                  </span>
                )}
              </div>
              {subtitle && (
                <p className="text-xs text-slate-400 font-sans truncate">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {isListening && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-red-500/15 border border-red-500/40 text-red-300 rounded-lg text-xs font-medium self-start sm:self-auto shrink-0">
              <Radio className="w-3.5 h-3.5 text-red-400" />
              <span>Listening...</span>
            </div>
          )}
        </div>

        {/* Crisp Cinema Search Bar */}
        <form onSubmit={handleSearchTrigger} className="relative w-full">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />

            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearchTrigger(e);
                }
              }}
              placeholder={placeholder}
              className="w-full bg-[#0a0f18] text-white font-medium text-xs sm:text-sm border border-white/10 focus:border-cyan-400 placeholder-slate-500 rounded-xl py-2.5 sm:py-3 pl-10 pr-32 sm:pr-40 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
            />

            <div className="absolute right-1.5 flex items-center gap-1.5">
              {value && (
                <button
                  type="button"
                  onClick={() => {
                    onChange("");
                    if (onClear) onClear();
                    inputRef.current?.focus();
                  }}
                  className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                  title="Clear Search"
                  aria-label="Clear Search Input"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onStartVoice();
                }}
                className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-colors cursor-pointer ${
                  isListening
                    ? "bg-red-500 text-white border-red-400"
                    : "bg-[#162032] hover:bg-[#1e2c45] border-white/10 text-cyan-400 hover:text-cyan-300"
                }`}
                title={isListening ? "Listening... Speak now!" : "Voice Search"}
                aria-label="Activate Voice Search"
              >
                <Mic className="w-4 h-4" />
              </button>

              <button
                type="submit"
                className="h-9 px-3.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
                title="Search catalog"
                aria-label="Search Submit"
              >
                <span>Search</span>
              </button>
            </div>
          </div>
        </form>

        {/* Quick Keyword Filters */}
        {quickKeywords.length > 0 && !value && (
          <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-1">
            <span className="text-[11px] font-medium text-slate-400 shrink-0 pr-1">
              Quick search:
            </span>
            {quickKeywords.map((item, idx) => (
              <button
                key={`${sectionId}-kw-${idx}`}
                type="button"
                onClick={() => onChange(item.query)}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#162032] hover:bg-[#1d2b42] border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0 flex items-center gap-1 whitespace-nowrap"
              >
                {item.icon && <span>{item.icon}</span>}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Section3DSearchBar;
