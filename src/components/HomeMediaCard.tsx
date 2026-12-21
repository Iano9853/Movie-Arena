import React from "react";
import { Bookmark, Download } from "lucide-react";
import { Movie } from "../types";
import {
  resolvePosterUrl,
  getPosterFallbackGradient,
  buildProxyMediaImageUrl,
  handleMediaImageError
} from "../lib/mediaImage";

interface HomeMediaCardProps {
  movie: Movie;
  isTvItem: boolean;
  isPinned: boolean;
  tmdbPosterSize: string;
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

const HomeMediaCard = React.memo(function HomeMediaCard({
  movie,
  isTvItem,
  isPinned,
  tmdbPosterSize,
  onSelect,
  onToggleTrack,
  onOpenDownload
}: HomeMediaCardProps) {
  const displayTitle = movie.title || (movie as any).name || "Untitled";
  const displayDate = movie.release_date || (movie as any).first_air_date || "";
  const posterUrl =
    resolvePosterUrl(movie.poster_path || (movie as any).backdrop_path, tmdbPosterSize) ||
    buildProxyMediaImageUrl({
      title: displayTitle,
      mediaType: isTvItem ? "tv" : "movie",
      id: movie.id,
      size: tmdbPosterSize
    });

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={displayTitle}
      onClick={() => onSelect(movie)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(movie);
        }
      }}
      className="poster-card-opt group w-full bg-[#101826] border border-white/10 rounded-xl overflow-hidden cursor-pointer hover:border-cyan-400/60 sm:hover:scale-[1.02] sm:hover:shadow-xl active:scale-95 transition-transform duration-200 flex flex-col justify-between focus:outline-none"
    >
      <div className="arena-poster-box relative w-full aspect-[2/3] overflow-hidden bg-[#0a0f18]" style={getPosterFallbackGradient(displayTitle)}>
        <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm font-bold text-slate-100 pointer-events-none">
          {displayTitle}
        </div>
        <img
          src={posterUrl}
          alt={displayTitle}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 z-[1] w-full h-full object-cover"
          onError={(e) =>
            handleMediaImageError(e, {
              title: displayTitle,
              mediaType: isTvItem ? "tv" : "movie",
              id: movie.id,
              size: tmdbPosterSize,
              fallbackPath: (movie as any).backdrop_path || movie.poster_path
            })
          }
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#101826] via-[#101826]/45 to-transparent z-[2]" />

        {/* Bookmark toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleTrack({
              id: movie.id,
              title: displayTitle,
              poster_path: movie.poster_path ?? undefined,
              media_type: isTvItem ? "tv" : "movie",
              rating: movie.vote_average
            });
          }}
          className={`absolute top-2 left-2 p-2 rounded-lg transition-colors z-10 cursor-pointer ${
            isPinned
              ? "bg-sky-400 text-slate-950 shadow-lg"
              : "bg-[#0a0f18]/85 hover:bg-[#0a0f18] text-slate-100 hover:text-white border border-white/20"
          }`}
          title={isPinned ? "Unpin from Watch Later" : "Pin to Watch Later"}
        >
          <Bookmark className={`w-4 h-4 ${isPinned ? "fill-slate-950 text-slate-950" : ""}`} />
        </button>

        {/* Cyan Download Badge */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenDownload({
              id: String(movie.id),
              tmdb_id: movie.id,
              title: displayTitle,
              poster_path: movie.poster_path ?? undefined,
              media_type: isTvItem ? "tv" : "movie"
            });
          }}
          className="absolute bottom-2.5 right-2.5 p-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg transition-colors z-10 cursor-pointer"
          title={isTvItem ? "Download TV Series" : "Download Movie"}
        >
          <Download className="w-4 h-4 stroke-[2.5]" />
        </button>

        <div className="absolute top-2 right-2 z-[5] bg-[#0a0f18]/90 border border-white/15 px-2 py-0.5 rounded-md text-xs font-mono text-sky-300 font-bold flex items-center space-x-1 tabular-nums">
          <span>★</span>
          <span>{movie.vote_average ? movie.vote_average.toFixed(1) : "8.1"}</span>
        </div>
      </div>

      <div className="arena-card-body p-3 sm:p-3.5 lg:p-4 space-y-1 text-left bg-[#101826]">
        <h4 className="arena-card-title font-bold text-slate-50 line-clamp-1 leading-snug group-hover:text-cyan-300 transition-colors">
          {displayTitle}
        </h4>
        <p className="arena-card-meta text-slate-300 font-medium flex items-center gap-1.5 truncate">
          <span>{displayDate ? displayDate.split("-")[0] : "2026"}</span>
          <span className="text-slate-500">·</span>
          <span className={`font-bold ${isTvItem ? "text-sky-300" : "text-cyan-300"}`}>
            {isTvItem ? "Series" : "Movie"}
          </span>
        </p>
      </div>
    </div>
  );
});

export default HomeMediaCard;
