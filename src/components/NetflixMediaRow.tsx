import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Trash2 } from "lucide-react";
import { Movie } from "../types";
import HomeMediaCard from "./HomeMediaCard";

interface NetflixMediaRowProps {
  title: string;
  subtitle?: string;
  items: Movie[];
  tmdbPosterSize: string;
  trackedIdsSet: Set<string>;
  isTvMode?: boolean;
  forceMediaType?: "movie" | "tv";
  actionLabel?: string;
  onAction?: () => void;
  clearAllLabel?: string;
  onClearAll?: () => void;
  onRemoveItem?: (movie: Movie) => void;
  onSelect: (movie: Movie) => void;
  onToggleTrack: (item: {
    id: number | string;
    title: string;
    poster_path?: string;
    media_type: "movie" | "tv";
    rating?: number;
  }) => void;
  onOpenDownload: (media: {
    id: string;
    tmdb_id: number | string;
    title: string;
    poster_path?: string;
    media_type: "movie" | "tv";
  }) => void;
}

const isTvRecord = (item: any, forceMediaType?: "movie" | "tv"): boolean => {
  if (forceMediaType === "tv") return true;
  if (forceMediaType === "movie") return false;
  if (!item) return false;
  if (item.media_type === "movie" || item.type === "movie") return false;
  if (item.media_type === "tv" || item.type === "series" || item.type === "tv" || item.type === "anime_series") return true;
  if (Number(item.number_of_seasons) > 0 || (Array.isArray(item.seasons) && item.seasons.length > 0)) return true;
  if (item.first_air_date && !item.release_date) return true;
  if (item.name && !item.title && !item.release_date) return true;
  return false;
};

const NetflixMediaRow = React.memo(function NetflixMediaRow({
  title,
  subtitle,
  items,
  tmdbPosterSize,
  trackedIdsSet,
  isTvMode = false,
  forceMediaType,
  actionLabel,
  onAction,
  clearAllLabel,
  onClearAll,
  onRemoveItem,
  onSelect,
  onToggleTrack,
  onOpenDownload
}: NetflixMediaRowProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  if (!Array.isArray(items) || items.length === 0) return null;

  const scrollRow = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(320, Math.floor(el.clientWidth * 0.78));
    el.scrollBy({ left: dir * distance, behavior: "smooth" });
  };

  return (
    <section className="home-section-opt relative group/row space-y-3 sm:space-y-4 text-left">
      <div className="flex items-end justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <h3 className="netflix-row-title font-black font-display tracking-tight text-slate-50 truncate">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs sm:text-sm md:text-[15px] text-slate-300 mt-0.5 truncate">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollRow(-1)}
              aria-label={`Scroll ${title} left`}
              className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-[#101826] hover:bg-cyan-500 text-slate-100 hover:text-slate-950 border border-white/15 flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(1)}
              aria-label={`Scroll ${title} right`}
              className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-[#101826] hover:bg-cyan-500 text-slate-100 hover:text-slate-950 border border-white/15 flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          {onClearAll && (
            <button
              type="button"
              onClick={onClearAll}
              className="min-h-[36px] md:min-h-[40px] px-3 py-1.5 rounded-lg bg-red-600/15 hover:bg-red-600/30 text-red-300 hover:text-red-200 border border-red-500/30 text-xs font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
              title="Clear all watch history"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{clearAllLabel || "Clear History"}</span>
            </button>
          )}
          {actionLabel && onAction && (
            <button
              type="button"
              onClick={onAction}
              className="min-h-[36px] md:min-h-[40px] px-3.5 py-1.5 rounded-lg bg-[#101826] hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 border border-white/15 text-xs sm:text-sm font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              {actionLabel}
            </button>
          )}
        </div>
      </div>

      <div
        ref={scrollerRef}
        className={`netflix-row-track flex items-stretch gap-3 sm:gap-4 lg:gap-5 overflow-x-auto scrollbar-none pb-2 scroll-smooth snap-x ${
          isTvMode ? "snap-mandatory" : ""
        }`}
      >
        {items.slice(0, 20).map((item, idx) => {
          const tvFlag = isTvRecord(item, forceMediaType);
          const itemWithType = tvFlag ? ({ ...item, media_type: "tv" } as Movie) : item;
          return (
            <div
              key={`${title}-${tvFlag ? "tv" : "mv"}-${item.id}-${idx}`}
              className="netflix-row-card relative shrink-0 snap-start"
            >
              {onRemoveItem && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveItem(item);
                  }}
                  aria-label={`Remove ${item.title || item.name || "item"} from watch history`}
                  title="Remove from watch history"
                  className="absolute top-2 left-2 z-30 min-w-[34px] min-h-[34px] p-1.5 rounded-full bg-red-600/90 hover:bg-red-500 text-white border border-white/25 shadow-lg cursor-pointer transition-transform active:scale-90 flex items-center justify-center touch-manipulation"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
              <HomeMediaCard
                movie={itemWithType}
                isTvItem={tvFlag}
                isPinned={trackedIdsSet.has(String(item.id))}
                tmdbPosterSize={tmdbPosterSize}
                onSelect={onSelect}
                onToggleTrack={onToggleTrack}
                onOpenDownload={onOpenDownload}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
});

export default NetflixMediaRow;
