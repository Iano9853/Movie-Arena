import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SlidersHorizontal, X, Check, RotateCcw } from "lucide-react";

export interface CatalogFilterOption {
  id: string;
  label: string;
  description?: string;
  sort?: "latest" | "";
  badge?: string;
  group: "featured" | "genre" | "universe";
}

export const MOVIE_FILTER_OPTIONS: CatalogFilterOption[] = [
  { id: "", label: "All Movies", description: "Popular & trending full catalog", group: "featured" },
  { id: "nollywood", label: "Nollywood", description: "Nigerian blockbusters & classics", badge: "New", group: "featured" },
  { id: "black_movies", label: "Black Cinema", description: "Tyler Perry, Power, Black stars", group: "featured" },
  { id: "", label: "Latest 2025/2026", description: "Newest releases & premieres", sort: "latest", group: "featured" },
  { id: "zombie", label: "Zombie", description: "Outbreaks, survival & undead", group: "genre" },
  { id: "highschool", label: "High School", description: "Teen & campus dramas", group: "genre" },
  { id: "scifi", label: "Sci-Fi", description: "Space, future & cyber worlds", group: "genre" },
  { id: "action_thriller", label: "Action & Thriller", description: "Explosive action & suspense", group: "genre" },
  { id: "27", label: "Horror", description: "Scary, supernatural & slasher", group: "genre" },
  { id: "35", label: "Comedy", description: "Laugh-out-loud films", group: "genre" },
  { id: "10749", label: "Romance", description: "Love stories & rom-coms", group: "genre" },
  { id: "kingdom", label: "Medieval", description: "Kingdoms, knights & fantasy", group: "genre" },
  { id: "marvel", label: "Marvel", description: "Avengers, Spider-Man & MCU", group: "universe" },
  { id: "dc", label: "DC", description: "Batman, Superman & Justice League", group: "universe" },
  { id: "erotic", label: "Mature & Indie", description: "Adult drama & indie cinema", group: "universe" }
];

export const TV_FILTER_OPTIONS: CatalogFilterOption[] = [
  { id: "", label: "All Series", description: "Popular & trending TV shows", group: "featured" },
  { id: "nollywood", label: "Nollywood", description: "Nigerian hit series & dramas", badge: "New", group: "featured" },
  { id: "black_shows", label: "Black Series", description: "Tyler Perry, Power, BMF & more", group: "featured" },
  { id: "", label: "Latest 2025/2026", description: "Newest aired seasons", sort: "latest", group: "featured" },
  { id: "zombie", label: "Zombie", description: "Outbreak & apocalypse shows", group: "genre" },
  { id: "highschool", label: "High School", description: "Teen & campus series", group: "genre" },
  { id: "scifi", label: "Sci-Fi", description: "Futuristic & sci-fi worlds", group: "genre" },
  { id: "action_thriller", label: "Action & Thriller", description: "Action, crime & espionage", group: "genre" },
  { id: "horror", label: "Horror", description: "Supernatural, ghosts & scares", group: "genre" },
  { id: "comedy", label: "Comedy", description: "Sitcoms & comedy series", group: "genre" },
  { id: "romance", label: "Romance", description: "Love stories & heartwarmers", group: "genre" },
  { id: "kingdom", label: "Medieval", description: "Thrones, Vikings & fantasy", group: "genre" },
  { id: "marvel", label: "Marvel", description: "Loki, Daredevil & MCU shows", group: "universe" },
  { id: "dc", label: "DC", description: "Penguin, Peacemaker & Gotham", group: "universe" },
  { id: "warner", label: "Warner & HBO", description: "HBO & prestige originals", group: "universe" },
  { id: "erotic", label: "Mature & Drama", description: "Adult & bold storylines", group: "universe" }
];

export function getActiveFilterLabel(
  options: CatalogFilterOption[],
  activeGenre: string,
  activeSort: string
): string {
  if (activeSort === "latest") return "Latest 2025/2026";
  const match = options.find((o) => !o.sort && o.id === activeGenre);
  if (match) return match.label;
  return activeGenre || "All";
}

interface CatalogFilterModalProps {
  title: string;
  options: CatalogFilterOption[];
  activeGenre: string;
  activeSort: string;
  isTvMode?: boolean;
  onSelect: (genreId: string, sort: "latest" | "") => void;
  onReset: () => void;
  accent?: "cyan" | "sky";
}

const GROUP_LABELS: Record<CatalogFilterOption["group"], string> = {
  featured: "Featured & Collections",
  genre: "Genres",
  universe: "Universes & Studios"
};

export default function CatalogFilterModal({
  title,
  options,
  activeGenre,
  activeSort,
  isTvMode = false,
  onSelect,
  onReset,
  accent = "cyan"
}: CatalogFilterModalProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const hasActiveFilter = Boolean(activeGenre) || activeSort === "latest";
  const activeLabel = getActiveFilterLabel(options, activeGenre, activeSort);
  const accentBtnClass =
    accent === "sky"
      ? hasActiveFilter
        ? "bg-sky-500 text-slate-950 border-sky-400"
        : "bg-[#101826] hover:bg-[#172235] text-white border-white/15"
      : hasActiveFilter
        ? "bg-cyan-500 text-slate-950 border-cyan-400"
        : "bg-[#101826] hover:bg-[#172235] text-white border-white/15";

  const activeChipClass =
    accent === "sky"
      ? "bg-sky-500 text-slate-950 border-sky-400"
      : "bg-cyan-500 text-slate-950 border-cyan-400";

  const groups: CatalogFilterOption["group"][] = ["featured", "genre", "universe"];

  const modalContent = open ? (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className={`fixed inset-0 z-[10050] bg-black/80 flex items-center justify-center p-3 sm:p-5 pointer-events-auto ${isTvMode ? "" : "backdrop-blur-sm"}`}
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl max-h-[86vh] flex flex-col bg-[#0d1422] border border-white/15 rounded-3xl shadow-2xl overflow-hidden text-left pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-black text-white truncate">{title}</h3>
              <p className="text-xs text-slate-400">Pick any genre, Nollywood, or universe to filter instantly</p>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
            className="min-w-[40px] min-h-[40px] rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer shrink-0 touch-manipulation"
            aria-label="Close filters"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto touch-pan-y overscroll-contain p-4 sm:p-5 space-y-5">
          {groups.map((group) => {
            const items = options.filter((o) => o.group === group);
            if (items.length === 0) return null;
            return (
              <div key={group} className="space-y-2.5">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                  {GROUP_LABELS[group]}
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {items.map((opt, idx) => {
                    const isSelected =
                      opt.sort === "latest"
                        ? activeSort === "latest"
                        : activeSort !== "latest" && activeGenre === opt.id;
                    return (
                      <button
                        key={`${group}-${opt.label}`}
                        type="button"
                        data-tv-autofocus={group === "featured" && idx === 0 ? "true" : undefined}
                        autoFocus={isTvMode && group === "featured" && idx === 0}
                        aria-pressed={isSelected}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelect(opt.id, opt.sort === "latest" ? "latest" : "");
                          setOpen(false);
                        }}
                        className={`text-left p-3 rounded-2xl border transition-colors cursor-pointer flex flex-col justify-between gap-1 min-h-[68px] touch-manipulation ${
                          isSelected
                            ? activeChipClass
                            : "bg-[#121b2e] hover:bg-[#192640] border-white/10 text-white"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs sm:text-sm font-extrabold leading-tight">{opt.label}</span>
                          {isSelected ? (
                            <Check className="w-4 h-4 shrink-0" />
                          ) : opt.badge ? (
                            <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shrink-0">
                              {opt.badge}
                            </span>
                          ) : null}
                        </div>
                        {opt.description && (
                          <span
                            className={`text-[11px] leading-snug line-clamp-1 ${
                              isSelected ? "text-slate-900/80 font-medium" : "text-slate-400"
                            }`}
                          >
                            {opt.description}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="px-5 py-3.5 border-t border-white/10 bg-[#090e18] flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onReset();
              setOpen(false);
            }}
            disabled={!hasActiveFilter}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-40 text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer touch-manipulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
            className="min-h-[42px] px-5 py-2 rounded-xl bg-white hover:bg-slate-200 text-slate-950 text-xs font-black cursor-pointer touch-manipulation"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        className={`min-h-[42px] px-4 py-2 rounded-xl border text-xs font-extrabold inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0 touch-manipulation ${accentBtnClass}`}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <SlidersHorizontal className="w-4 h-4 shrink-0" />
        <span>{hasActiveFilter ? `Filter: ${activeLabel}` : "Filters"}</span>
        {hasActiveFilter && (
          <span className="w-5 h-5 rounded-full bg-slate-950/20 text-[10px] font-black flex items-center justify-center">
            1
          </span>
        )}
      </button>

      {modalContent && (typeof document !== "undefined" ? createPortal(modalContent, document.body) : modalContent)}
    </>
  );
}
