import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, Loader2, Play, Search, X, RefreshCw, Sparkles } from "lucide-react";
import CatalogFilterModal, { CatalogFilterOption } from "./CatalogFilterModal";

export type DedicatedSectionMode = "nollywood" | "horror" | "black_cinema";

export interface DedicatedMediaItem {
  id: number | string;
  imdb_id?: string;
  tmdb_id?: number;
  title?: string;
  name?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  release_date?: string;
  first_air_date?: string;
  vote_average?: number;
  media_type?: "movie" | "tv" | string;
  origin_label?: string;
  overview?: string;
}

interface FilterTab {
  id: string;
  label: string;
  description: string;
  badge?: string;
}

const NOLLYWOOD_TABS: FilterTab[] = [
  { id: "all", label: "All Nollywood", description: "Nigerian movies & series" },
  { id: "comedy", label: "Comedy", description: "Hilarious Lagos & family comedies" },
  { id: "village", label: "Village", description: "Traditional rural epics & village tales" },
  { id: "romance", label: "Love & Romance", description: "Nigerian love stories & weddings" },
  { id: "witchcraft", label: "Witchcraft", description: "Juju, occult & supernatural thrillers" },
  { id: "action_crime", label: "Action & Crime", description: "Gangs, heists & Lagos thrillers" },
  { id: "royal", label: "Royal & Epic", description: "Kingdoms, warriors & Yoruba legends" },
  { id: "drama", label: "Family & Drama", description: "Emotional stories & campus life" },
  { id: "latest", label: "Latest 2025/2026", description: "Newest Nigerian releases", badge: "New" },
];

const HORROR_TABS: FilterTab[] = [
  { id: "all", label: "All Horror", description: "Horror movies & scary series" },
  { id: "movies", label: "Horror Movies", description: "Slasher, ghost & thriller films" },
  { id: "series", label: "Horror Series", description: "Supernatural & mystery shows" },
  { id: "zombie", label: "Zombie", description: "Outbreaks, apocalypse & undead" },
  { id: "latest", label: "Latest 2025/2026", description: "Newest scary releases", badge: "New" },
];

const BLACK_CINEMA_TABS: FilterTab[] = [
  { id: "all", label: "All Black Cinema", description: "Black-led movies & hit series" },
  { id: "movies", label: "Black Movies", description: "Action, comedy & Tyler Perry films" },
  { id: "series", label: "Black Series", description: "Power, BMF, Zatima, Snowfall & more" },
  { id: "nollywood", label: "Nollywood", description: "Best of Nigerian cinema" },
  { id: "latest", label: "Latest 2025/2026", description: "Newest releases & premieres", badge: "New" },
];

interface SectionMeta {
  title: string;
  subtitle: string;
  placeholder: string;
  badge: string;
  accentBorder: string;
  accentText: string;
  accentBg: string;
  accentBtn: string;
  tabs: FilterTab[];
}

const SECTION_META: Record<DedicatedSectionMode, SectionMeta> = {
  nollywood: {
    title: "Nollywood Cinema & Series",
    subtitle: "Nigerian blockbusters, Yoruba epics, village stories, comedy, witchcraft & love stories",
    placeholder: "Search Nollywood movies or series (e.g., Gangs of Lagos, Anikulapo, King of Boys)...",
    badge: "Nigeria & Africa",
    accentBorder: "border-emerald-500/30",
    accentText: "text-emerald-300",
    accentBg: "bg-emerald-500/15",
    accentBtn: "bg-emerald-500 hover:bg-emerald-400 text-slate-950",
    tabs: NOLLYWOOD_TABS,
  },
  horror: {
    title: "Horror Vault & Scares",
    subtitle: "Ghost stories, slashers, zombies, occult thrillers & supernatural TV series",
    placeholder: "Search horror movies or series (e.g., From, Train to Busan, The Conjuring)...",
    badge: "Movies & Series",
    accentBorder: "border-red-500/30",
    accentText: "text-red-300",
    accentBg: "bg-red-500/15",
    accentBtn: "bg-red-500 hover:bg-red-400 text-white",
    tabs: HORROR_TABS,
  },
  black_cinema: {
    title: "Black Cinema & Culture",
    subtitle: "Iconic Black-led movies, hit drama series, Tyler Perry, Power Universe & Nollywood",
    placeholder: "Search Black Cinema (e.g., Black Panther, Power, Snowfall, Bad Boys)...",
    badge: "Global Black Stories",
    accentBorder: "border-amber-500/30",
    accentText: "text-amber-300",
    accentBg: "bg-amber-500/15",
    accentBtn: "bg-amber-500 hover:bg-amber-400 text-slate-950",
    tabs: BLACK_CINEMA_TABS,
  },
};

function mergeUnique(base: DedicatedMediaItem[], incoming: DedicatedMediaItem[]): DedicatedMediaItem[] {
  const map = new Map<string, DedicatedMediaItem>();
  for (const item of [...base, ...incoming]) {
    if (!item || item.id == null) continue;
    const type = item.media_type === "tv" || item.media_type === "series" ? "tv" : "movie";
    const key = `${type}_${String(item.id)}_${String(item.title || item.name || "").toLowerCase()}`;
    if (!map.has(key)) {
      map.set(key, { ...item, media_type: type });
    }
  }
  return Array.from(map.values());
}

function getPosterGradient(seed: string): React.CSSProperties {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 360;
  }
  return {
    background: `linear-gradient(135deg, hsl(${hash}, 38%, 18%), hsl(${(hash + 50) % 360}, 42%, 10%))`,
  };
}

interface DedicatedSectionHubProps {
  mode: DedicatedSectionMode;
  isTvMode: boolean;
  posterSize: string;
  resolvePosterUrl: (path: string | null | undefined, size: string) => string | null;
  onBackHome: () => void;
  onSelectItem: (item: any) => void;
  onOpenNollywood?: () => void;
}

export default function DedicatedSectionHub({
  mode,
  isTvMode,
  posterSize,
  resolvePosterUrl,
  onBackHome,
  onSelectItem,
  onOpenNollywood,
}: DedicatedSectionHubProps) {
  const meta = SECTION_META[mode];
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchInput, setSearchInput] = useState<string>("");
  const [submittedSearch, setSubmittedSearch] = useState<string>("");
  const [items, setItems] = useState<DedicatedMediaItem[]>([]);
  const [page, setPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isMoreLoading, setIsMoreLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const reqCounterRef = useRef<number>(0);

  const modalOptions: CatalogFilterOption[] = meta.tabs.map((t) => ({
    id: t.id === "all" ? "" : t.id,
    label: t.label,
    description: t.description,
    badge: t.badge,
    sort: t.id === "latest" ? "latest" : "",
    group: t.id === "all" || t.id === "latest" ? "featured" : "genre",
  }));

  const fetchBatch = useCallback(
    async (targetCat: string, targetPage: number, targetQuery: string, append: boolean) => {
      const reqId = ++reqCounterRef.current;
      if (append) setIsMoreLoading(true);
      else setIsLoading(true);
      setErrorMsg("");

      try {
        const q = targetQuery.trim();
        let fetched: DedicatedMediaItem[] = [];

        const readResults = async (url: string): Promise<DedicatedMediaItem[]> => {
          const res = await fetch(url);
          if (!res.ok) return [];
          const data = await res.json();
          return Array.isArray(data?.results) ? data.results : [];
        };

        if (mode === "nollywood") {
          const url = q
            ? `/api/nollywood/search?query=${encodeURIComponent(q)}&page=${targetPage}`
            : `/api/nollywood/popular?category=${encodeURIComponent(targetCat)}&page=${targetPage}`;
          fetched = await readResults(url);
        } else if (mode === "horror") {
          if (q) {
            const [m, t] = await Promise.all([
              readResults(`/api/search?query=${encodeURIComponent(q)}&type=movie&page=${targetPage}`),
              readResults(`/api/search?query=${encodeURIComponent(q)}&type=tv&page=${targetPage}`),
            ]);
            fetched = mergeUnique(
              m.map((x) => ({ ...x, media_type: "movie" })),
              t.map((x) => ({ ...x, media_type: "tv" }))
            );
          } else if (targetCat === "movies") {
            fetched = (await readResults(`/api/movies/popular?genre=27&page=${targetPage}`)).map((x) => ({
              ...x,
              media_type: "movie",
            }));
          } else if (targetCat === "series") {
            fetched = (await readResults(`/api/tv/popular?genre=horror&page=${targetPage}`)).map((x) => ({
              ...x,
              media_type: "tv",
            }));
          } else if (targetCat === "zombie") {
            const [m, t] = await Promise.all([
              readResults(`/api/movies/popular?genre=zombie&page=${targetPage}`),
              readResults(`/api/tv/popular?genre=zombie&page=${targetPage}`),
            ]);
            fetched = mergeUnique(m, t);
          } else if (targetCat === "latest") {
            const [m, t] = await Promise.all([
              readResults(`/api/movies/popular?genre=27&sort=latest&page=${targetPage}`),
              readResults(`/api/tv/popular?genre=horror&sort=latest&page=${targetPage}`),
            ]);
            fetched = mergeUnique(m, t).sort((a, b) =>
              String(b.release_date || b.first_air_date || "").localeCompare(
                String(a.release_date || a.first_air_date || "")
              )
            );
          } else {
            const [m, t] = await Promise.all([
              readResults(`/api/movies/popular?genre=27&page=${targetPage}`),
              readResults(`/api/tv/popular?genre=horror&page=${targetPage}`),
            ]);
            fetched = mergeUnique(m, t);
          }
        } else {
          // black_cinema
          if (q) {
            const [m, t] = await Promise.all([
              readResults(`/api/search?query=${encodeURIComponent(q)}&type=movie&page=${targetPage}`),
              readResults(`/api/search?query=${encodeURIComponent(q)}&type=tv&page=${targetPage}`),
            ]);
            fetched = mergeUnique(m, t);
          } else if (targetCat === "movies") {
            fetched = await readResults(`/api/movies/popular?genre=black_movies&page=${targetPage}`);
          } else if (targetCat === "series") {
            fetched = (await readResults(`/api/tv/popular?genre=black_shows&page=${targetPage}`)).map((x) => ({
              ...x,
              media_type: "tv",
            }));
          } else if (targetCat === "nollywood") {
            fetched = await readResults(`/api/nollywood/popular?category=all&page=${targetPage}`);
          } else if (targetCat === "latest") {
            const [m, t] = await Promise.all([
              readResults(`/api/movies/popular?genre=black_movies&sort=latest&page=${targetPage}`),
              readResults(`/api/tv/popular?genre=black_shows&sort=latest&page=${targetPage}`),
            ]);
            fetched = mergeUnique(m, t).sort((a, b) =>
              String(b.release_date || b.first_air_date || "").localeCompare(
                String(a.release_date || a.first_air_date || "")
              )
            );
          } else {
            const [m, t] = await Promise.all([
              readResults(`/api/movies/popular?genre=black_movies&page=${targetPage}`),
              readResults(`/api/tv/popular?genre=black_shows&page=${targetPage}`),
            ]);
            fetched = mergeUnique(m, t);
          }
        }

        if (reqId !== reqCounterRef.current) return;
        setItems((prev) => (append ? mergeUnique(prev, fetched) : mergeUnique([], fetched)));
      } catch {
        if (reqId !== reqCounterRef.current) return;
        setErrorMsg("Could not load titles right now. Please tap retry.");
      } finally {
        if (reqId === reqCounterRef.current) {
          setIsLoading(false);
          setIsMoreLoading(false);
        }
      }
    },
    [mode]
  );

  // Reset cleanly when switching between Nollywood / Horror / Black Cinema
  useEffect(() => {
    setActiveCategory("all");
    setSearchInput("");
    setSubmittedSearch("");
    setPage(1);
    setItems([]);
    void fetchBatch("all", 1, "", false);
  }, [mode, fetchBatch]);

  const handleSelectCategory = (catId: string) => {
    const clean = catId || "all";
    if (mode === "black_cinema" && clean === "nollywood" && onOpenNollywood) {
      onOpenNollywood();
      return;
    }
    setActiveCategory(clean);
    setSubmittedSearch("");
    setSearchInput("");
    setPage(1);
    void fetchBatch(clean, 1, "", false);
    if (typeof window !== "undefined") {
      try {
        window.scrollTo({ top: 0, behavior: isTvMode ? "auto" : "smooth" });
      } catch {
        window.scrollTo(0, 0);
      }
    }
  };

  const handleSubmitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim();
    setSubmittedSearch(q);
    setPage(1);
    void fetchBatch(activeCategory, 1, q, false);
  };

  const handleClearSearch = () => {
    setSearchInput("");
    setSubmittedSearch("");
    setPage(1);
    void fetchBatch(activeCategory, 1, "", false);
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    void fetchBatch(activeCategory, nextPage, submittedSearch, true);
  };

  const activeTabLabel = meta.tabs.find((t) => t.id === activeCategory)?.label || meta.tabs[0].label;

  return (
    <div className="space-y-6 animate-fadeIn text-left">
      {/* Top Back to Home Bar */}
      <div className={`flex flex-wrap items-center justify-between gap-2 bg-[#101826] border ${meta.accentBorder} rounded-2xl px-4 py-2.5 text-xs`}>
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#0a0f18] hover:bg-white/15 border border-white/10 text-slate-100 font-bold flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 touch-manipulation"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>
        <div className="flex items-center gap-2 min-w-0">
          <span className={`px-2.5 py-1 rounded-full ${meta.accentBg} ${meta.accentText} font-mono font-bold text-[10px] uppercase tracking-wider whitespace-nowrap`}>
            {meta.badge}
          </span>
          <span className="text-slate-300 font-semibold truncate">{activeTabLabel}</span>
        </div>
      </div>

      {/* Section Header & Search */}
      <div className={`bg-[#101826] border ${meta.accentBorder} rounded-2xl p-4 sm:p-5 space-y-4`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight flex items-center gap-2">
              <Sparkles className={`w-5 h-5 ${meta.accentText} shrink-0`} />
              <span>{meta.title}</span>
            </h2>
            <p className="text-xs text-slate-400">{meta.subtitle}</p>
          </div>
          <CatalogFilterModal
            title={`Filter ${meta.title}`}
            options={modalOptions}
            activeGenre={activeCategory === "all" || activeCategory === "latest" ? "" : activeCategory}
            activeSort={activeCategory === "latest" ? "latest" : ""}
            isTvMode={isTvMode}
            accent="cyan"
            onSelect={(genreId, sortVal) => {
              if (sortVal === "latest") handleSelectCategory("latest");
              else handleSelectCategory(genreId || "all");
            }}
            onReset={() => handleSelectCategory("all")}
          />
        </div>

        {/* Search Input */}
        <form onSubmit={handleSubmitSearch} className="flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={meta.placeholder}
              className="w-full min-h-[44px] bg-[#0a0f18] border border-white/15 focus:border-cyan-400 rounded-xl pl-10 pr-9 text-xs sm:text-sm text-white placeholder-slate-500 outline-none transition-colors"
            />
            {searchInput && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className={`min-h-[44px] px-4 sm:px-5 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors shrink-0 touch-manipulation ${meta.accentBtn}`}
          >
            Search
          </button>
        </form>

        {/* Sub-Filter Chips (Scrollable & TV D-Pad Friendly) */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
          {meta.tabs.map((tab) => {
            const selected = !submittedSearch && activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleSelectCategory(tab.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors touch-manipulation flex items-center gap-1.5 ${
                  selected
                    ? `${meta.accentBtn} border-transparent shadow-md`
                    : "bg-[#0a0f18] hover:bg-white/10 text-slate-200 border-white/10"
                }`}
              >
                <span>{tab.label}</span>
                {tab.badge && !selected && (
                  <span className="text-[9px] uppercase font-mono bg-white/10 text-cyan-300 px-1.5 py-0.5 rounded">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="text-slate-300 font-semibold">
          {submittedSearch
            ? `Search results for "${submittedSearch}" (${items.length})`
            : `${activeTabLabel} (${items.length}+ Titles)`}
        </span>
        {(submittedSearch || activeCategory !== "all") && (
          <button
            type="button"
            onClick={() => handleSelectCategory("all")}
            className="text-cyan-400 hover:text-cyan-300 font-bold cursor-pointer"
          >
            Reset Filter ×
          </button>
        )}
      </div>

      {/* Results Grid */}
      {isLoading ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3">
          <Loader2 className={`w-8 h-8 animate-spin ${meta.accentText}`} />
          <p className="text-xs text-slate-400 font-mono">Loading {meta.title}...</p>
        </div>
      ) : errorMsg ? (
        <div className="py-14 px-4 bg-[#101826] border border-white/10 rounded-2xl text-center space-y-3">
          <p className="text-sm font-bold text-white">{errorMsg}</p>
          <button
            type="button"
            onClick={() => void fetchBatch(activeCategory, 1, submittedSearch, false)}
            className={`min-h-[44px] px-5 py-2.5 rounded-xl font-extrabold text-xs inline-flex items-center gap-2 cursor-pointer ${meta.accentBtn}`}
          >
            <RefreshCw className="w-4 h-4" />
            <span>Retry</span>
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="py-14 px-4 bg-[#101826] border border-white/10 rounded-2xl text-center space-y-3">
          <p className="text-sm font-bold text-white">No titles found for this filter</p>
          <p className="text-xs text-slate-400">Try another filter category or search term.</p>
          <button
            type="button"
            onClick={() => handleSelectCategory("all")}
            className={`min-h-[44px] px-5 py-2.5 rounded-xl font-extrabold text-xs cursor-pointer ${meta.accentBtn}`}
          >
            Show All {meta.tabs[0].label}
          </button>
        </div>
      ) : (
        <>
          <div className="arena-poster-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
            {items.map((item) => {
              const displayTitle = item.title || item.name || "Untitled";
              const isTv = item.media_type === "tv" || item.media_type === "series";
              const poster = resolvePosterUrl(item.poster_path || item.backdrop_path, posterSize);
              const year = String(item.release_date || item.first_air_date || "").slice(0, 4);
              const rating = Number(item.vote_average || 0);

              return (
                <button
                  key={`${isTv ? "tv" : "mv"}-${item.id}-${displayTitle}`}
                  type="button"
                  onClick={() => onSelectItem({ ...item, media_type: isTv ? "tv" : "movie", title: displayTitle, name: displayTitle })}
                  className="poster-card-opt group bg-[#101826] border border-white/10 hover:border-cyan-400/60 focus:border-cyan-400 rounded-xl overflow-hidden cursor-pointer hover:scale-[1.02] active:scale-95 transition-transform duration-200 flex flex-col text-left outline-none"
                >
                  <div className="relative aspect-[2/3] w-full bg-[#0a0f18]" style={getPosterGradient(displayTitle)}>
                    <div className="absolute inset-0 flex items-center justify-center p-3 text-center text-xs font-bold text-slate-200 pointer-events-none">
                      {displayTitle}
                    </div>
                    {poster && (
                      <img
                        src={poster}
                        alt={displayTitle}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="relative z-[1] w-full h-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = "none";
                        }}
                      />
                    )}
                    <div className="absolute top-2 right-2 z-[2] bg-[#0a0f18]/85 px-1.5 py-0.5 rounded text-[10px] font-mono text-sky-400 font-bold">
                      ★ {rating > 0 ? rating.toFixed(1) : "7.5"}
                    </div>
                    <div className="absolute inset-0 z-[2] bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-11 h-11 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-2.5 sm:p-3 space-y-1 flex-1 flex flex-col justify-between">
                    <h4 className="text-xs font-bold text-white line-clamp-1 group-hover:text-cyan-400 transition-colors">
                      {displayTitle}
                    </h4>
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>{year || (isTv ? "Series" : "Movie")}</span>
                      <span className={`uppercase font-bold ${isTv ? "text-sky-400" : meta.accentText}`}>
                        {isTv ? "Series" : "Movie"}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-4 flex justify-center">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={isMoreLoading}
              className={`min-h-[46px] px-8 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors shadow-lg disabled:opacity-50 inline-flex items-center gap-2 touch-manipulation ${meta.accentBtn}`}
            >
              {isMoreLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Loading more...</span>
                </>
              ) : (
                <span>Load More {meta.tabs[0].label}</span>
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
