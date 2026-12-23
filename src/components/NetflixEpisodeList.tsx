import React, { useState, useEffect, useRef } from "react";
import { resolvePosterUrl } from "../lib/mediaImage";
import { Play, Download, Clock, Star, ChevronDown, ChevronUp, Tv, CheckCircle2, Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import { WatchHistoryItem } from "../types";
import TvFriendlySelect from "./TvFriendlySelect";

export interface EpisodeData {
  id?: number;
  episode_number: number;
  name?: string;
  overview?: string;
  still_path?: string | null;
  runtime?: number | null;
  air_date?: string | null;
  vote_average?: number | null;
}

interface NetflixEpisodeListProps {
  tvShow: any;
  tvDetails: any;
  selectedSeason: number;
  selectedEpisode: number;
  onSelectSeason: (season: number) => void;
  onSelectEpisode: (season: number, episode: number) => void;
  onPlayEpisode: (season: number, episode: number) => void;
  onDownloadEpisode: (season: number, episode: number) => void;
  watchHistory: WatchHistoryItem[];
  customSeasonInput: number;
  setCustomSeasonInput: (val: number) => void;
  customEpisodeInput: number;
  setCustomEpisodeInput: (val: number) => void;
  isDataSaver?: boolean;
}

export const NetflixEpisodeList: React.FC<NetflixEpisodeListProps> = ({
  tvShow,
  tvDetails,
  selectedSeason,
  selectedEpisode,
  onSelectSeason,
  onSelectEpisode,
  onPlayEpisode,
  onDownloadEpisode,
  watchHistory,
  customSeasonInput,
  setCustomSeasonInput,
  customEpisodeInput,
  setCustomEpisodeInput,
  isDataSaver = false
}) => {
  const [episodes, setEpisodes] = useState<EpisodeData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [seasonError, setSeasonError] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState<number>(0);
  const [expandedOverviews, setExpandedOverviews] = useState<Record<number, boolean>>({});
  // Ref-backed cache for raw fetched season episodes keyed by `${showId}_s${season}` (prevents effect re-trigger loops)
  const seasonCacheRef = useRef<Record<string, EpisodeData[]>>({});
  const [episodeBatchFilter, setEpisodeBatchFilter] = useState<string>("all");
  const [directEpInput, setDirectEpInput] = useState<string>("");
  const [extraEpisodesCount, setExtraEpisodesCount] = useState<number>(0);
  const [showExtraSeasons, setShowExtraSeasons] = useState<boolean>(false);

  const showId = tvShow?.id;
  const showImdb = tvShow?.imdb_id || tvDetails?.imdb_id || "";
  const showTitle = tvShow?.name || tvShow?.title || tvDetails?.name || tvDetails?.title || "";

  // Reset show-specific UI filters when switching shows or seasons
  useEffect(() => {
    setEpisodes([]);
    setSeasonError(null);
    setEpisodeBatchFilter("all");
    setDirectEpInput("");
    setExtraEpisodesCount(0);
    setShowExtraSeasons(false);
  }, [showId]);

  useEffect(() => {
    setSeasonError(null);
    setEpisodeBatchFilter("all");
    setExtraEpisodesCount(0);
  }, [selectedSeason]);

  // Build accurate seasons list from real TMDB metadata (including Season 0 Specials if indexed)
  const rawSeasons = Array.isArray(tvDetails?.seasons) ? tvDetails.seasons : [];
  const indexedMaxSeason = Math.max(
    tvDetails?.number_of_seasons || tvShow?.number_of_seasons || 1,
    ...rawSeasons.map((s: any) => Number(s.season_number) || 0),
    Number(selectedSeason) || 1,
    1
  );

  const seasonsList: any[] = [];
  const s0 = rawSeasons.find((s: any) => Number(s.season_number) === 0);
  if ((s0 && Number(s0.episode_count) > 0) || selectedSeason === 0 || showExtraSeasons) {
    seasonsList.push({
      id: s0?.id || "season_0",
      season_number: 0,
      name: s0?.name || "Specials & OVAs",
      episode_count: s0?.episode_count || (epCountFromCache(seasonCacheRef.current[`${showId}_s0`]) || 0)
    });
  }

  function epCountFromCache(list?: EpisodeData[]) {
    return Array.isArray(list) ? list.length : 0;
  }

  const highestSeasonToDisplay = showExtraSeasons ? Math.max(indexedMaxSeason + 3, 10) : indexedMaxSeason;
  for (let s = 1; s <= highestSeasonToDisplay; s++) {
    const existing = rawSeasons.find((r: any) => Number(r.season_number) === s);
    if (existing) {
      seasonsList.push(existing);
    } else {
      seasonsList.push({
        id: `season_${s}`,
        season_number: s,
        name: `Season ${s}`,
        episode_count: 0
      });
    }
  }

  const currentSeasonObj = seasonsList.find((s: any) => Number(s.season_number) === Number(selectedSeason));
  const indexedEpisodeCount = Number(currentSeasonObj?.episode_count) || 0;

  // Fetch season episodes from TMDB proxy
  useEffect(() => {
    if (!showId) return;

    const cacheKey = `${showId}_s${selectedSeason}`;
    const cachedRaw = seasonCacheRef.current[cacheKey];

    const applyExtraPadding = (baseList: EpisodeData[]) => {
      const result = [...baseList];
      // Only pad up to actual TMDB episode count (plus explicit +25/+50 expansion or manual selectedEpisode)
      const naturalBase = result.length > 0 ? result.length : indexedEpisodeCount;
      const targetLen = Math.max(naturalBase, Number(selectedEpisode) || 1) + extraEpisodesCount;
      if (result.length < targetLen) {
        const existingNums = new Set(result.map((ep) => Number(ep.episode_number)));
        for (let i = 1; i <= targetLen; i++) {
          if (!existingNums.has(i)) {
            result.push({
              episode_number: i,
              name: `Episode ${i}`,
              overview: `Episode ${i} of Season ${selectedSeason}. Ready to stream on Movie Arena high-speed servers.`,
              runtime: 45
            });
          }
        }
        result.sort((a, b) => (a.episode_number || 0) - (b.episode_number || 0));
      }
      return result;
    };

    if (cachedRaw && cachedRaw.length > 0) {
      setSeasonError(null);
      setEpisodes(applyExtraPadding(cachedRaw));
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    setIsLoading(true);
    setSeasonError(null);

    const qParams = new URLSearchParams();
    if (showImdb) qParams.set("imdb_id", String(showImdb));
    if (showTitle) qParams.set("title", String(showTitle));
    const qStr = qParams.toString();

    fetch(`/api/tv/${showId}/season/${selectedSeason}${qStr ? `?${qStr}` : ""}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        const epList: EpisodeData[] =
          data && Array.isArray(data.episodes) && data.episodes.length > 0
            ? [...data.episodes].sort((a: any, b: any) => (a.episode_number || 0) - (b.episode_number || 0))
            : [];

        if (epList.length > 0) {
          seasonCacheRef.current[cacheKey] = epList;
          setSeasonError(null);
          setEpisodes(applyExtraPadding(epList));
        } else if (extraEpisodesCount > 0) {
          setSeasonError(null);
          setEpisodes(applyExtraPadding([]));
        } else {
          setEpisodes([]);
          setSeasonError(`No episode details were returned for Season ${selectedSeason} right now.`);
        }
        setIsLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setEpisodes([]);
        setSeasonError(`Couldn't load Season ${selectedSeason} episodes. Check your connection and try again.`);
        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [showId, selectedSeason, indexedEpisodeCount, selectedEpisode, extraEpisodesCount, showImdb, showTitle, retryNonce]);

  const toggleExpand = (epNum: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedOverviews((prev) => ({ ...prev, [epNum]: !prev[epNum] }));
  };

  // Find if an episode has progress in user history
  const getEpisodeProgress = (epNum: number) => {
    if (!watchHistory || watchHistory.length === 0) return null;
    const historyMatch = watchHistory.find((h) => {
      const matchId = String(h.mediaId) === String(showId);
      const matchSeason = Number(h.season) === Number(selectedSeason);
      const matchEpisode = Number(h.episode) === Number(epNum);
      return matchId && matchSeason && matchEpisode;
    });

    if (!historyMatch || !historyMatch.progress) return null;
    return historyMatch.progress;
  };

  // Filter episodes based on selected batch range (e.g. 1-25, 26-50)
  const filteredEpisodes = episodes.filter((ep) => {
    if (episodeBatchFilter === "all") return true;
    const parts = episodeBatchFilter.split("-");
    if (parts.length === 2) {
      const min = parseInt(parts[0], 10);
      const max = parseInt(parts[1], 10);
      return ep.episode_number >= min && ep.episode_number <= max;
    }
    return true;
  });

  return (
    <div className="space-y-4 font-sans text-left" id="netflix-episodes-browser">
      {/* Netflix Season Bar Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-red-600/20 border border-red-500/30 rounded-xl text-red-400">
            <Tv className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-black font-display text-white uppercase tracking-wider flex items-center gap-2">
              <span>Episodes</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-zinc-300 font-bold">
                {episodes.length > 0 ? `${episodes.length} Episodes` : `${indexedEpisodeCount || 0} Episodes`}
              </span>
            </h4>
            <p className="text-xs text-zinc-400">
              {currentSeasonObj?.name || (selectedSeason === 0 ? "Specials & OVAs" : `Season ${selectedSeason}`)} • Stream in 1080p Ultra HD with synced subtitles
            </p>
          </div>
        </div>

        {/* Season Selector Dropdown (Netflix Style) */}
        <div className="flex items-center space-x-2 shrink-0 flex-wrap gap-y-2">
          <label className="text-[11px] font-mono uppercase text-zinc-400 font-bold">Season:</label>
          <TvFriendlySelect
            label="Select Season"
            value={String(selectedSeason)}
            maxWidthClass="max-w-[240px]"
            onChange={(val) => {
              const newSeason = Number(val);
              onSelectSeason(newSeason);
              setCustomSeasonInput(newSeason);
            }}
            options={seasonsList.map((s: any) => ({
              value: String(s.season_number),
              label: s.name || (s.season_number === 0 ? "Specials & OVAs" : `Season ${s.season_number}`),
              sublabel: s.episode_count > 0 ? `${s.episode_count} episodes` : undefined
            }))}
          />
          {!showExtraSeasons && (
            <button
              type="button"
              onClick={() => setShowExtraSeasons(true)}
              className="px-2 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-mono text-zinc-300 hover:text-white cursor-pointer transition-all"
              title="Unlock Specials (S0) or future unindexed seasons"
            >
              + Extra Seasons
            </button>
          )}
        </div>
      </div>

      {/* Quick Jump to Episode & Direct Number Input */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 p-2.5 bg-neutral-900/60 border border-white/5 rounded-xl">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase text-zinc-400 font-bold">⚡ Jump to Episode:</span>
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              min={1}
              max={Math.max(episodes.length, 1000)}
              value={directEpInput}
              onChange={(e) => setDirectEpInput(e.target.value)}
              placeholder={`1 - ${episodes.length || 24}`}
              className="w-20 px-2 py-1 bg-black/70 border border-white/10 rounded-lg text-xs font-mono text-white text-center focus:outline-none focus:border-red-500"
            />
            <button
              onClick={() => {
                const epVal = parseInt(directEpInput, 10);
                if (!isNaN(epVal) && epVal > 0) {
                  onSelectEpisode(selectedSeason, epVal);
                  onPlayEpisode(selectedSeason, epVal);
                }
              }}
              className="px-2.5 py-1 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-bold transition-all active:scale-95 flex items-center gap-1"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Play</span>
            </button>
          </div>
        </div>

        {/* Episode Range Batch Pills for Long-Running Shows & Anime (One Piece, Naruto, Bleach) */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {episodes.length > 25 && (
            <>
              <span className="text-[9px] font-mono uppercase text-zinc-500 font-bold">Range:</span>
              <button
                onClick={() => setEpisodeBatchFilter("all")}
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all ${
                  episodeBatchFilter === "all" ? "bg-red-600 text-white" : "bg-neutral-800 text-zinc-400 hover:text-white"
                }`}
              >
                All ({episodes.length})
              </button>
              {Array.from({ length: Math.ceil(episodes.length / 25) }, (_, idx) => {
                const start = idx * 25 + 1;
                const end = Math.min((idx + 1) * 25, episodes.length);
                const batchKey = `${start}-${end}`;
                return (
                  <button
                    key={batchKey}
                    onClick={() => setEpisodeBatchFilter(batchKey)}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all ${
                      episodeBatchFilter === batchKey ? "bg-red-600 text-white" : "bg-neutral-800 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {start}-{end}
                  </button>
                );
              })}
            </>
          )}

          {/* Quick Expand for Cartoons & Anime */}
          <button
            onClick={() => {
              setExtraEpisodesCount(prev => prev + 25);
              setEpisodeBatchFilter("all");
            }}
            className="px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all bg-sky-500/30 hover:bg-sky-600 border border-sky-500/40 text-sky-300 hover:text-white"
            title="Reveal 25 more episodes for this series"
          >
            +25 Episodes
          </button>
          <button
            onClick={() => {
              setExtraEpisodesCount(prev => prev + 50);
              setEpisodeBatchFilter("all");
            }}
            className="px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all bg-sky-500/30 hover:bg-sky-600 border border-sky-500/40 text-sky-300 hover:text-white"
            title="Reveal 50 more episodes (Anime/Cartoon Mode)"
          >
            +50 Episodes
          </button>
        </div>
      </div>

      {/* Season Overview if available */}
      {currentSeasonObj?.overview && (
        <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-xs text-zinc-300 leading-relaxed italic">
          "{currentSeasonObj.overview}"
        </div>
      )}

      {/* Episodes List */}
      <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1 sm:pr-2 scrollbar-thin scrollbar-thumb-zinc-800">
        {isLoading && episodes.length === 0 ? (
          // Shimmer loading placeholders
          <div className="space-y-3">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="p-3 bg-neutral-900/60 border border-white/5 rounded-2xl flex flex-col sm:flex-row gap-4 animate-pulse"
              >
                <div className="w-full sm:w-44 aspect-video bg-neutral-800 rounded-xl shrink-0"></div>
                <div className="flex-1 space-y-2 py-1">
                  <div className="h-4 bg-neutral-800 rounded w-1/3"></div>
                  <div className="h-3 bg-neutral-800 rounded w-full"></div>
                  <div className="h-3 bg-neutral-800 rounded w-2/3"></div>
                </div>
              </div>
            ))}
          </div>
        ) : seasonError && episodes.length === 0 ? (
          <div className="p-5 bg-red-950/30 border border-red-500/30 rounded-2xl text-center space-y-3">
            <div className="flex items-center justify-center gap-2 text-red-300 font-bold text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Episode List Unavailable</span>
            </div>
            <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
              {seasonError}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  delete seasonCacheRef.current[`${showId}_s${selectedSeason}`];
                  setSeasonError(null);
                  setRetryNonce((n) => n + 1);
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry Loading Episodes</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const count = Math.max(indexedEpisodeCount, Number(selectedEpisode) || 1);
                  setSeasonError(null);
                  setExtraEpisodesCount(Math.max(extraEpisodesCount, count));
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-zinc-100 font-semibold text-xs cursor-pointer transition-colors"
              >
                Show Numbered List ({Math.max(indexedEpisodeCount, Number(selectedEpisode) || 1)})
              </button>
            </div>
          </div>
        ) : (
          filteredEpisodes.map((ep) => {
            const epNum = ep.episode_number;
            const isCurrentSelected = selectedEpisode === epNum;
            const progressSec = getEpisodeProgress(epNum);
            const runtimeMin = ep.runtime || 45;
            const runtimeSec = runtimeMin * 60;
            const progressPercent = progressSec ? Math.min(100, Math.round((progressSec / runtimeSec) * 100)) : 0;
            const isCompleted = progressPercent > 90;

            const tmdbImgWidth = isDataSaver ? "w185" : "w300";
            const stillImage =
              resolvePosterUrl(ep.still_path, tmdbImgWidth) ||
              resolvePosterUrl(tvShow?.backdrop_path, tmdbImgWidth) ||
              resolvePosterUrl(tvShow?.poster_path, isDataSaver ? "w185" : "w342") ||
              "/movie_arena_192.png";

            const isExpanded = expandedOverviews[epNum] || false;
            const overviewText =
              ep.overview && ep.overview.trim().length > 0
                ? ep.overview
                : `Episode ${epNum} of ${tvShow?.name || "Series"}. Watch now in full high definition with zero buffering.`;

            return (
              <div
                key={epNum}
                onClick={() => onSelectEpisode(selectedSeason, epNum)}
                className={`group relative p-3 sm:p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col sm:flex-row gap-3.5 sm:gap-4 items-start ${
                  isCurrentSelected
                    ? "bg-red-950/20 border-red-500/80 shadow-[0_0_25px_rgba(220,38,38,0.2)]"
                    : "bg-[#090b10] hover:bg-neutral-900/80 border-white/5 hover:border-white/20"
                }`}
                id={`netflix-episode-item-${selectedSeason}-${epNum}`}
              >
                {/* Episode Number Identifier */}
                <div className="hidden sm:flex flex-col items-center justify-center w-6 shrink-0 pt-3 text-center">
                  <span className={`text-base font-black font-display ${isCurrentSelected ? "text-red-400" : "text-zinc-500 group-hover:text-white"}`}>
                    {epNum}
                  </span>
                </div>

                {/* Episode 16:9 Thumbnail Image */}
                <div className="relative w-full sm:w-44 md:w-48 aspect-video rounded-xl overflow-hidden bg-neutral-950 shrink-0 border border-white/10 group-hover:border-white/30 transition-all">
                  <img
                    src={stillImage}
                    alt={ep.name || `Episode ${epNum}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/movie_arena_icon.webp"; }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Play Overlay Icon */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlayEpisode(selectedSeason, epNum);
                    }}
                    className={`absolute inset-0 flex items-center justify-center bg-black/40 transition-all duration-200 ${
                      isCurrentSelected ? "opacity-100 bg-sky-950/40" : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-sky-500 hover:bg-sky-400 text-black flex items-center justify-center shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
                      <Play className="w-4 h-4 fill-black ml-0.5" />
                    </div>
                  </div>

                  {/* Episode Number badge on mobile */}
                  <div className="sm:hidden absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono font-bold text-white border border-white/20">
                    EP {epNum}
                  </div>

                  {/* Runtime badge */}
                  <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 backdrop-blur-sm text-[9px] font-mono text-zinc-300 font-bold border border-white/10 flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5 text-zinc-400" />
                    <span>{runtimeMin}m</span>
                  </div>

                  {/* Red Netflix Continue Watching Progress Bar */}
                  {progressPercent > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/60">
                      <div
                        className={`h-full ${isCompleted ? "bg-emerald-500" : "bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.8)]"}`}
                        style={{ width: `${progressPercent}%` }}
                      ></div>
                    </div>
                  )}
                </div>

                {/* Episode Details Content */}
                <div className="flex-1 min-w-0 space-y-1.5 w-full">
                  {/* Title and metadata row */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="sm:hidden text-xs font-mono font-bold text-red-400">EP {epNum} •</span>
                        <h5 className="text-sm sm:text-base font-bold text-white group-hover:text-red-400 transition-colors leading-snug line-clamp-1">
                          {ep.name || `Episode ${epNum}`}
                        </h5>
                        {isCurrentSelected && (
                          <span className="text-[9px] font-mono font-extrabold uppercase px-2 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/30">
                            Active
                          </span>
                        )}
                        {progressPercent > 0 && (
                          <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded flex items-center gap-1 ${
                            isCompleted ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-sky-500/10 text-sky-400 border border-sky-500/20"
                          }`}>
                            {isCompleted ? (
                              <>
                                <CheckCircle2 className="w-2.5 h-2.5" />
                                <span>Watched</span>
                              </>
                            ) : (
                              <>
                                <span>Resumable ({Math.floor(progressSec! / 60)}m)</span>
                              </>
                            )}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2.5 text-[11px] text-zinc-400 font-mono mt-0.5">
                        {ep.air_date && (
                          <span>
                            {new Date(ep.air_date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric"
                            })}
                          </span>
                        )}
                        {ep.vote_average && ep.vote_average > 0 ? (
                          <span className="flex items-center gap-1 text-sky-400">
                            <Star className="w-3 h-3 fill-sky-400 text-sky-400" />
                            <span>{ep.vote_average.toFixed(1)}</span>
                          </span>
                        ) : null}
                      </div>
                    </div>

                    {/* Action buttons (Play & Download) */}
                    <div className="flex items-center space-x-1.5 shrink-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlayEpisode(selectedSeason, epNum);
                        }}
                        className="py-1.5 px-3 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-bold transition-all flex items-center space-x-1 shadow-md hover:scale-105 active:scale-95 cursor-pointer"
                        title={`Play S${selectedSeason} E${epNum}`}
                      >
                        <Play className="w-3 h-3 fill-white" />
                        <span className="hidden xs:inline">Play</span>
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDownloadEpisode(selectedSeason, epNum);
                        }}
                        className="p-1.5 bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-sky-400 rounded-lg text-xs transition-all border border-white/10 cursor-pointer"
                        title={`Download S${selectedSeason} E${epNum}`}
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Synopsis / Overview (Netflix Style Brief Description) */}
                  <div className="relative">
                    <p
                      className={`text-xs text-zinc-300 leading-relaxed font-sans ${
                        isExpanded ? "" : "line-clamp-2"
                      }`}
                    >
                      {overviewText}
                    </p>
                    {overviewText.length > 120 && (
                      <button
                        onClick={(e) => toggleExpand(epNum, e)}
                        className="text-[10px] font-mono text-sky-400 hover:text-sky-300 font-bold mt-0.5 inline-flex items-center gap-0.5 cursor-pointer"
                      >
                        <span>{isExpanded ? "Show Less" : "Read More"}</span>
                        {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Manual Episode Force-Loader (for newly aired episodes unindexed by TMDB) */}
      <div className="mt-4 bg-neutral-900/20 border border-sky-500/20 rounded-2xl p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sans">
        <div className="space-y-0.5 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-[11px] font-bold text-sky-300 uppercase tracking-wide">
              Force-Load Newly Aired Episodes
            </span>
          </div>
          <p className="text-[11px] text-zinc-400 leading-snug">
            If a brand-new episode just dropped and isn't indexed above yet, enter its numbers to play:
          </p>
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto shrink-0 justify-center sm:justify-start">
          <div className="flex items-center space-x-1 bg-black/60 border border-white/10 rounded-xl px-2.5 py-1.5 w-20">
            <span className="text-[9px] font-mono text-zinc-400 uppercase font-bold">S:</span>
            <input
              type="number"
              min="1"
              value={customSeasonInput}
              onChange={(e) => setCustomSeasonInput(Math.max(1, parseInt(e.target.value) || 1))}
              className="bg-transparent w-full text-xs text-white font-bold text-center focus:outline-none"
            />
          </div>
          <div className="flex items-center space-x-1 bg-black/60 border border-white/10 rounded-xl px-2.5 py-1.5 w-20">
            <span className="text-[9px] font-mono text-zinc-400 uppercase font-bold">EP:</span>
            <input
              type="number"
              min="1"
              value={customEpisodeInput}
              onChange={(e) => setCustomEpisodeInput(Math.max(1, parseInt(e.target.value) || 1))}
              className="bg-transparent w-full text-xs text-white font-bold text-center focus:outline-none"
            />
          </div>
          <button
            onClick={() => onPlayEpisode(customSeasonInput, customEpisodeInput)}
            className="px-4 py-1.5 bg-gradient-to-r from-sky-600 to-sky-600 hover:from-sky-600 hover:to-sky-600 text-white rounded-xl text-xs font-bold cursor-pointer transition-all flex items-center space-x-1.5 shrink-0 shadow-md active:scale-95"
          >
            <Play className="w-3 h-3 fill-white" />
            <span>Launch</span>
          </button>
        </div>
      </div>
    </div>
  );
};
