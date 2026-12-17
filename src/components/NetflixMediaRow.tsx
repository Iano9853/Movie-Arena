import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
    <section className="home-section-opt relative group/row space-y-3 text-left">
      <div className="flex items-end justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="w-1 h-5 bg-cyan-400 rounded-sm shrink-0" />
            <h3 className="text-lg sm:text-xl font-black font-display tracking-tight text-slate-50 truncate">
              {title}
            </h3>
          </div>
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5 truncate pl-3.5">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollRow(-1)}
              aria-label={`Scroll ${title} left`}
              className="w-9 h-9 rounded-lg bg-[#101826] hover:bg-cyan-500 text-slate-100 hover:text-slate-950 border border-white/15 flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(1)}
              aria-label={`Scroll ${title} right`}
              className="w-9 h-9 rounded-lg bg-[#101826] hover:bg-cyan-500 text-slate-100 hover:text-slate-950 border border-white/15 flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          {actionLabel && onAction && (
            <button
              type="button"
              onClick={onAction}
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#101826] hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 border border-white/15 text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              {actionLabel}
            </button>
          )}
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex items-stretch gap-3.5 sm:gap-4 overflow-x-auto scrollbar-none pb-2 scroll-smooth snap-x"
      >
        {items.slice(0, 20).map((item, idx) => {
          const tvFlag = isTvRecord(item, forceMediaType);
          const itemWithType = tvFlag ? ({ ...item, media_type: "tv" } as Movie) : item;
          return (
            <div
              key={`${title}-${tvFlag ? "tv" : "mv"}-${item.id}-${idx}`}
              className={`shrink-0 snap-start ${
                isTvMode
                  ? "w-[210px] sm:w-[228px] lg:w-[248px]"
                  : "w-[162px] sm:w-[192px] md:w-[210px] lg:w-[226px]"
              }`}
            >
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
