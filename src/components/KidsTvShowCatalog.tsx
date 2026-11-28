import React, { useState, useMemo } from "react";
import { 
  Play, 
  Star, 
  Search, 
  Shuffle, 
  Heart, 
  Tv, 
  Sparkles, 
  Film, 
  ChevronRight, 
  X, 
  Calendar, 
  Layers, 
  Info,
  SlidersHorizontal,
  Server,
  Image as ImageIcon,
  Download,
  Loader2
} from "lucide-react";
import { TvShowItem, TvEpisode } from "../data/nickelodeonShowsData";
import { STREAMING_SERVERS, normalizeServerId } from "../lib/streamingServers";
import { safeGetStorage, safeSetStorage } from "../lib/safeWeb";

interface KidsTvShowCatalogProps {
  network: "Nickelodeon" | "J Kids";
  title: string;
  subtitle: string;
  shows: TvShowItem[];
  onPlayEpisode: (show: TvShowItem, seasonNumber: number, episodeNumber: number, server?: string) => void;
  onDownloadMedia?: (media: {
    title: string;
    media_type: 'movie' | 'tv' | 'anime' | 'cartoon' | 'swahili';
    season?: number;
    episode?: number;
  }) => void;
  currentEmbedServer?: string;
  updateEmbedServer?: (server: string) => void;
}

export default function KidsTvShowCatalog({
  network,
  title,
  subtitle,
  shows,
  onPlayEpisode,
  onDownloadMedia,
  currentEmbedServer = "vidlink",
  updateEmbedServer
}: KidsTvShowCatalogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChannel, setSelectedChannel] = useState<string>("all");
  const [selectedEra, setSelectedEra] = useState<string>("all");
  const [selectedGenre, setSelectedGenre] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"rating" | "year" | "title">("rating");
  const [cardLayout, setCardLayout] = useState<"poster" | "wallpaper">("wallpaper");
  
  // Watchlist favorites stored in state
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = safeGetStorage(`fav_shows_${network}`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  interface CatalogEpisode extends TvEpisode {
    overview?: string;
    airDate?: string;
  }

  // Selected Show modal state + live TMDB season/episode hydration
  const [activeShow, setActiveShow] = useState<TvShowItem | null>(null);
  const [selectedSeasonNumber, setSelectedSeasonNumber] = useState<number>(1);
  const [activeEpisodeServer, setActiveEpisodeServer] = useState<string>(() => normalizeServerId(currentEmbedServer));
  const [liveDetailsCache, setLiveDetailsCache] = useState<Record<string, any>>({});
  const [liveSeasonCache, setLiveSeasonCache] = useState<Record<string, CatalogEpisode[]>>({});
  const [isLoadingLiveEpisodes, setIsLoadingLiveEpisodes] = useState<boolean>(false);

  React.useEffect(() => {
    setActiveEpisodeServer(normalizeServerId(currentEmbedServer));
  }, [currentEmbedServer]);

  React.useEffect(() => {
    if (!activeShow || !activeShow.tmdbId) return;
    const tmdbKey = String(activeShow.tmdbId);
    if (liveDetailsCache[tmdbKey]) return;

    let mounted = true;
    fetch(`/api/tv/details/${tmdbKey}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (mounted && data && Array.isArray(data.seasons)) {
          setLiveDetailsCache((prev) => ({ ...prev, [tmdbKey]: data }));
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, [activeShow?.id, activeShow?.tmdbId]);

  React.useEffect(() => {
    if (!activeShow || !activeShow.tmdbId) return;
    const cacheKey = `${activeShow.tmdbId}_s${selectedSeasonNumber}`;
    if (liveSeasonCache[cacheKey]) return;

    let mounted = true;
    setIsLoadingLiveEpisodes(true);
    fetch(`/api/tv/${activeShow.tmdbId}/season/${selectedSeasonNumber}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!mounted) return;
        if (data && Array.isArray(data.episodes) && data.episodes.length > 0) {
          const mapped: CatalogEpisode[] = data.episodes
            .map((ep: any) => ({
              episodeNumber: Number(ep.episode_number) || 1,
              title: ep.name || `Episode ${ep.episode_number || 1}`,
              duration: ep.runtime ? `${ep.runtime}m` : "22m",
              overview: ep.overview || "",
              airDate: ep.air_date || undefined
            }))
            .sort((a: CatalogEpisode, b: CatalogEpisode) => a.episodeNumber - b.episodeNumber);
          setLiveSeasonCache((prev) => ({ ...prev, [cacheKey]: mapped }));
        }
        setIsLoadingLiveEpisodes(false);
      })
      .catch(() => {
        if (mounted) setIsLoadingLiveEpisodes(false);
      });

    return () => {
      mounted = false;
    };
  }, [activeShow?.id, activeShow?.tmdbId, selectedSeasonNumber]);

  // Compute merged seasons and episodes for the active show modal
  const mergedSeasons = useMemo(() => {
    if (!activeShow) return [];
    const tmdbKey = activeShow.tmdbId ? String(activeShow.tmdbId) : "";
    const liveDetails = tmdbKey ? liveDetailsCache[tmdbKey] : null;
    const liveSeasonsList: any[] = Array.isArray(liveDetails?.seasons) ? liveDetails.seasons : [];
    const localSeasonsList = Array.isArray(activeShow.seasons) ? activeShow.seasons : [];

    const seasonMap = new Map<number, { seasonNumber: number; episodeCount: number; name: string; localEpisodes: TvEpisode[] }>();

    for (const ls of localSeasonsList) {
      const sNum = Number(ls.seasonNumber);
      if (!isNaN(sNum)) {
        seasonMap.set(sNum, {
          seasonNumber: sNum,
          episodeCount: Math.max(ls.episodeCount || 0, Array.isArray(ls.episodes) ? ls.episodes.length : 0),
          name: `Season ${sNum}`,
          localEpisodes: Array.isArray(ls.episodes) ? ls.episodes : []
        });
      }
    }

    for (const ts of liveSeasonsList) {
      const sNum = Number(ts.season_number);
      if (isNaN(sNum)) continue;
      if (sNum === 0 && !(ts.episode_count > 0)) continue;
      const existing = seasonMap.get(sNum);
      const liveEpCount = Number(ts.episode_count) || 0;
      if (existing) {
        existing.episodeCount = Math.max(existing.episodeCount, liveEpCount);
        if (ts.name) existing.name = ts.name;
      } else {
        seasonMap.set(sNum, {
          seasonNumber: sNum,
          episodeCount: liveEpCount,
          name: ts.name || (sNum === 0 ? "Specials" : `Season ${sNum}`),
          localEpisodes: []
        });
      }
    }

    // Ensure at least local activeShow seasons (or Season 1 fallback) exist before TMDB finishes resolving without fabricating inflated episode counts
    if (seasonMap.size === 0) {
      const targetSeasons = Math.max(activeShow.totalSeasons || 1, 1);
      for (let s = 1; s <= targetSeasons; s++) {
        seasonMap.set(s, {
          seasonNumber: s,
          episodeCount: 0,
          name: `Season ${s}`,
          localEpisodes: []
        });
      }
    }

    return Array.from(seasonMap.values()).sort((a, b) => a.seasonNumber - b.seasonNumber);
  }, [activeShow, liveDetailsCache]);

  const activeSeasonObj = mergedSeasons.find((s) => s.seasonNumber === selectedSeasonNumber) || mergedSeasons[0];

  const activeSeasonEpisodes: CatalogEpisode[] = useMemo(() => {
    if (!activeShow) return [];
    const cacheKey = activeShow.tmdbId ? `${activeShow.tmdbId}_s${selectedSeasonNumber}` : "";
    const liveEps = cacheKey ? (liveSeasonCache[cacheKey] || []) : [];
    const localEps = activeSeasonObj?.localEpisodes || [];
    const expectedCount = activeSeasonObj?.episodeCount || 0;

    const epMap = new Map<number, CatalogEpisode>();
    for (const ep of localEps) {
      epMap.set(ep.episodeNumber, ep);
    }
    for (const ep of liveEps) {
      const prev = epMap.get(ep.episodeNumber);
      epMap.set(ep.episodeNumber, {
        episodeNumber: ep.episodeNumber,
        title: (ep.title && !ep.title.startsWith("Episode ")) ? ep.title : (prev?.title || ep.title),
        duration: ep.duration || prev?.duration || "22m",
        overview: ep.overview || prev?.overview,
        airDate: ep.airDate || prev?.airDate
      });
    }

    const totalLen = liveEps.length > 0 ? Math.max(epMap.size, expectedCount) : Math.max(epMap.size, expectedCount);
    for (let i = 1; i <= totalLen; i++) {
      if (!epMap.has(i)) {
        epMap.set(i, {
          episodeNumber: i,
          title: `Episode ${i}`,
          duration: "22m",
          overview: `Stream ${activeShow.title} Season ${selectedSeasonNumber} Episode ${i} in HD.`
        });
      }
    }

    if (epMap.size === 0) {
      epMap.set(1, {
        episodeNumber: 1,
        title: "Episode 1",
        duration: "22m",
        overview: `Stream ${activeShow.title} Season ${selectedSeasonNumber} Episode 1 in HD.`
      });
    }

    return Array.from(epMap.values()).sort((a, b) => a.episodeNumber - b.episodeNumber);
  }, [activeShow, activeSeasonObj, liveSeasonCache, selectedSeasonNumber]);

  const toggleFavorite = (showId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavorites(prev => {
      const next = prev.includes(showId) ? prev.filter(id => id !== showId) : [...prev, showId];
      safeSetStorage(`fav_shows_${network}`, JSON.stringify(next));
      return next;
    });
  };

  // Filter & Sort shows
  const filteredShows = useMemo(() => {
    return shows.filter(show => {
      const matchesSearch = show.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        show.overview.toLowerCase().includes(searchQuery.toLowerCase()) ||
        show.cast.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesChannel = selectedChannel === "all" || show.network === selectedChannel;
      const matchesEra = selectedEra === "all" || show.era === selectedEra;
      const matchesGenre = selectedGenre === "all" || show.genre === selectedGenre;

      return matchesSearch && matchesChannel && matchesEra && matchesGenre;
    }).sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "year") return b.startYear - a.startYear;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return 0;
    });
  }, [shows, searchQuery, selectedChannel, selectedEra, selectedGenre, sortBy]);

  // Random Show Surprise Me action
  const handleSurpriseMe = () => {
    const pool = filteredShows.length > 0 ? filteredShows : shows;
    const randomIndex = Math.floor(Math.random() * pool.length);
    const randomShow = pool[randomIndex];
    setActiveShow(randomShow);
    setSelectedSeasonNumber(1);
  };

  const isNick = network === "Nickelodeon";

  return (
    <div className="space-y-8 animate-fadeIn font-sans pb-12">
      
      {/* 👑 NETWORK BRANDED HERO BANNER */}
      <div className={`relative rounded-3xl p-6 sm:p-8 overflow-hidden shadow-2xl border-2 ${
        isNick 
          ? "bg-gradient-to-r from-orange-950/90 via-neutral-900 to-amber-950/90 border-orange-500/40" 
          : "bg-gradient-to-r from-indigo-950/90 via-neutral-900 to-sky-950/90 border-sky-500/40"
      }`}>
        {/* Glow orb */}
        <div className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
          isNick ? "bg-orange-500/15" : "bg-sky-500/15"
        }`} />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-3 py-1 text-white font-mono text-[10px] font-black uppercase rounded-full shadow-lg tracking-wider flex items-center gap-1.5 ${
                isNick ? "bg-orange-600" : "bg-sky-600"
              }`}>
                <Sparkles className="w-3 h-3 text-white animate-spin" />
                <span>{network.toUpperCase()} COMPLETE SHOW ARCHIVE</span>
              </span>
              <span className="px-3 py-1 bg-white/10 text-amber-300 border border-white/10 font-mono text-[10px] font-bold uppercase rounded-full">
                1977 — 2026 FULL SEASONS & EPISODES
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase leading-none">
              {title}
            </h2>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Quick Action Controls */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleSurpriseMe}
              className={`px-5 py-3 text-black text-xs font-black uppercase tracking-wider rounded-2xl flex items-center space-x-2 cursor-pointer shadow-xl transition-all transform hover:scale-105 active:scale-95 font-display ${
                isNick 
                  ? "bg-gradient-to-r from-orange-400 to-amber-400 hover:from-orange-300 hover:to-amber-300 shadow-orange-500/25" 
                  : "bg-gradient-to-r from-sky-400 to-cyan-300 hover:from-sky-300 hover:to-cyan-200 shadow-sky-500/25"
              }`}
            >
              <Shuffle className="w-4 h-4 stroke-[3]" />
              <span>Surprise Me! (Random Show)</span>
            </button>
          </div>
        </div>
      </div>

      {/* 📺 CHANNEL SELECTOR TABS (For J Kids Channels) */}
      {!isNick && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-amber-400 uppercase font-black tracking-wider flex items-center space-x-1.5">
              <Tv className="w-4 h-4 text-sky-400" />
              <span>SELECT CHANNEL HUB</span>
            </span>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-thin">
            {[
              { id: "all", name: "All J Kids Channels", color: "bg-sky-600" },
              { id: "Disney Junior", name: "Disney Junior 🏰", color: "bg-sky-500" },
              { id: "Cartoon Network", name: "Cartoon Network 💥", color: "bg-red-600" },
              { id: "Disney XD", name: "Disney XD 🚀", color: "bg-green-600" },
              { id: "Boomerang", name: "Boomerang 📺", color: "bg-purple-600" }
            ].map(ch => (
              <button
                key={ch.id}
                onClick={() => setSelectedChannel(ch.id)}
                className={`px-4 py-2 rounded-2xl text-xs font-mono font-black shrink-0 transition-all cursor-pointer flex items-center space-x-2 ${
                  selectedChannel === ch.id
                    ? `${ch.color} text-white shadow-lg shadow-sky-500/20 ring-2 ring-white/20`
                    : "bg-neutral-900 border border-white/10 text-gray-300 hover:bg-neutral-800"
                }`}
              >
                <span>{ch.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 🔍 SEARCH, FILTER & DISPLAY TOGGLE BAR */}
      <div className="bg-neutral-950 border border-white/10 rounded-2xl p-4 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search ${shows.length} shows, actors, or genres...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500 placeholder-gray-500 font-sans"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* View Toggle & Sort */}
          <div className="flex items-center space-x-3 shrink-0">
            {/* Card Layout View Toggle */}
            <div className="flex items-center bg-neutral-900 border border-white/10 rounded-xl p-1">
              <button
                onClick={() => setCardLayout("wallpaper")}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 transition-all ${
                  cardLayout === "wallpaper" ? "bg-amber-500 text-black shadow-md" : "text-gray-400 hover:text-white"
                }`}
                title="Wallpaper Banner Cards"
              >
                <ImageIcon className="w-3 h-3" />
                <span>Wallpaper</span>
              </button>
              <button
                onClick={() => setCardLayout("poster")}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold flex items-center space-x-1 transition-all ${
                  cardLayout === "poster" ? "bg-amber-500 text-black shadow-md" : "text-gray-400 hover:text-white"
                }`}
                title="Poster Cards"
              >
                <Film className="w-3 h-3" />
                <span>Poster</span>
              </button>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center space-x-2">
              <SlidersHorizontal className="w-4 h-4 text-amber-400" />
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-neutral-900 border border-white/10 text-white text-xs font-mono rounded-xl px-3 py-2 focus:outline-none cursor-pointer"
              >
                <option value="rating">Top Rated ⭐</option>
                <option value="year">Newest First 📅</option>
                <option value="title">Title A-Z 🔤</option>
              </select>
            </div>
          </div>
        </div>

        {/* Era Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5">
          <span className="text-[10px] font-mono text-gray-400 uppercase font-bold mr-1">ERA:</span>
          {[
            { id: "all", label: "All Eras (1977-2026)" },
            { id: "1977-1989 Foundation", label: "1977–1989 Foundation 📺" },
            { id: "1990s Nicktoons Golden Era", label: "1990s Golden Era 🎨" },
            { id: "2000s Teen Sitcoms & Peaks", label: "2000s Iconic Hits 🎸" },
            { id: "2009-2014 Golden Era", label: "2009–2014 Peak Era 🌟" },
            { id: "2015-2019 Modern Hits", label: "2015–2019 Modern Classics 🚀" },
            { id: "2020s Next Gen & Spinoffs", label: "2020s Next Gen ✨" },
            { id: "Classics", label: "Classics 📽️" }
          ].map(era => (
            <button
              key={era.id}
              onClick={() => setSelectedEra(era.id)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold transition-all cursor-pointer ${
                selectedEra === era.id
                  ? isNick ? "bg-orange-600 text-white shadow-lg" : "bg-sky-600 text-white shadow-lg"
                  : "bg-neutral-900 hover:bg-neutral-800 text-gray-300 border border-white/5"
              }`}
            >
              {era.label}
            </button>
          ))}
        </div>
      </div>

      {/* 📺 SHOWS CATALOG GRID */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full animate-ping ${isNick ? "bg-orange-500" : "bg-sky-500"}`} />
            <h3 className="text-sm font-black uppercase tracking-wider text-white font-display">
              {network} CATALOG ({filteredShows.length} Shows)
            </h3>
          </div>
          <span className="text-xs text-amber-400 font-mono font-bold">
            Select show to choose season & episode
          </span>
        </div>

        {filteredShows.length === 0 ? (
          <div className="bg-neutral-950 border border-white/10 rounded-3xl p-12 text-center space-y-3">
            <Tv className="w-12 h-12 text-gray-600 mx-auto animate-pulse" />
            <p className="text-sm text-gray-400 font-mono">No shows found matching your filter selection.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedChannel("all");
                setSelectedEra("all");
                setSelectedGenre("all");
              }}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className={
            cardLayout === "wallpaper"
              ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
              : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
          }>
            {filteredShows.map((show) => {
              const isFav = favorites.includes(show.id);
              return (
                <div
                  key={show.id}
                  onClick={() => {
                    setActiveShow(show);
                    setSelectedSeasonNumber(1);
                  }}
                  className="group bg-neutral-950 border border-white/10 hover:border-amber-500/60 rounded-2xl overflow-hidden shadow-2xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between"
                >
                  {/* Card Media Container */}
                  <div className={`relative w-full overflow-hidden bg-black/80 ${
                    cardLayout === "wallpaper" ? "aspect-[16/9]" : "aspect-[2/3]"
                  }`}>
                    <img
                      src={cardLayout === "wallpaper" ? (show.backdrop || show.poster) : show.poster}
                      alt={show.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80";
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-85" />

                    {/* Network & Rating Badges */}
                    <div className="absolute top-2 left-2 z-10 flex flex-wrap items-center gap-1.5">
                      <span className="bg-amber-500 text-black font-mono font-black text-[9px] px-1.5 py-0.5 rounded shadow">
                        {show.network}
                      </span>
                      <span className="bg-black/80 backdrop-blur-md text-amber-300 border border-amber-500/30 text-[9px] font-mono font-black px-1.5 py-0.5 rounded shadow flex items-center space-x-1">
                        <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                        <span>{show.rating}</span>
                      </span>
                    </div>

                    {/* Bookmark Favorite Heart */}
                    <button
                      onClick={(e) => toggleFavorite(show.id, e)}
                      className={`absolute top-2 right-2 z-10 p-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                        isFav ? "bg-rose-600 text-white shadow-lg" : "bg-black/60 text-gray-400 hover:text-white"
                      }`}
                      title={isFav ? "Remove from Watchlist" : "Add to Watchlist"}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isFav ? "fill-white" : ""}`} />
                    </button>

                    {/* Hover Play Icon Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 duration-300">
                      <div className={`w-12 h-12 rounded-full text-black flex items-center justify-center shadow-xl transform scale-90 group-hover:scale-100 transition-transform font-bold ${
                        isNick ? "bg-orange-400" : "bg-sky-400"
                      }`}>
                        <Play className="w-6 h-6 fill-black ml-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="p-3 space-y-1.5 bg-neutral-950 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[9px] font-mono text-gray-400">
                        <span>{show.yearRange}</span>
                        <span className="text-amber-400 font-bold">{show.totalSeasons} Season{show.totalSeasons > 1 ? "s" : ""}</span>
                      </div>

                      <h4 className="text-xs font-black text-white tracking-tight truncate group-hover:text-amber-300 transition-colors font-display mt-0.5">
                        {show.title}
                      </h4>

                      <p className="text-[10px] text-zinc-400 line-clamp-2 leading-tight mt-1">
                        {show.overview}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-amber-400 font-bold">
                      <span className="text-gray-400">{show.genre}</span>
                      <span className="group-hover:underline flex items-center gap-0.5">
                        SELECT <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 🎬 INTERACTIVE SHOW DETAILS & DESIGNATED WALLPAPER MODAL */}
      {activeShow && (
        <div className="fixed inset-0 z-[500] bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">
          <div className="bg-neutral-950 border border-amber-500/40 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative my-auto max-h-[92vh] flex flex-col">
            
            {/* Modal Header Designated Backdrop Wallpaper */}
            <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-black shrink-0">
              <img
                src={activeShow.backdrop || activeShow.poster}
                alt={activeShow.title}
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1600&auto=format&fit=crop&q=80";
                }}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent" />

              {/* Close Modal Button */}
              <button
                onClick={() => setActiveShow(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/80 hover:bg-neutral-900 border border-white/20 text-white rounded-full flex items-center justify-center cursor-pointer transition-all shadow-xl"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Show Header Info */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end gap-4 z-10">
                <img
                  src={activeShow.poster}
                  alt={activeShow.title}
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80";
                  }}
                  className="w-24 h-36 sm:w-28 sm:h-40 rounded-xl border-2 border-amber-500 shadow-2xl object-cover shrink-0 hidden sm:block"
                />
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-amber-500 text-black font-mono text-[10px] font-black uppercase px-2 py-0.5 rounded">
                      {activeShow.network}
                    </span>
                    <span className="bg-white/10 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-white/10">
                      {activeShow.yearRange}
                    </span>
                    <span className="bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold px-2 py-0.5 rounded flex items-center space-x-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{activeShow.rating} Rating</span>
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight truncate">
                    {activeShow.title}
                  </h2>

                  <p className="text-xs text-gray-300 line-clamp-2 font-sans">
                    {activeShow.overview}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Body: Server Selector, Season Picker & Episode Grid */}
            <div className="p-4 sm:p-6 space-y-5 overflow-y-auto flex-1">
              
              {/* Server Selector inside modal */}
              <div className="bg-neutral-900 border border-white/10 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center space-x-2">
                  <Server className="w-4 h-4 text-amber-400" />
                  <span className="font-mono text-gray-300 font-bold uppercase">Playback Server:</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {STREAMING_SERVERS.map(srv => (
                    <button
                      key={srv.id}
                      onClick={() => {
                        setActiveEpisodeServer(srv.id);
                        if (updateEmbedServer) updateEmbedServer(srv.id);
                      }}
                      className={`px-3 py-1 rounded-xl text-[11px] font-mono font-bold transition-all cursor-pointer ${
                        activeEpisodeServer === srv.id
                          ? "bg-amber-500 text-black shadow-md"
                          : "bg-neutral-800 text-gray-300 hover:text-white"
                      }`}
                    >
                      {srv.label}: {srv.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Season Selection Tabs */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-black text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                    <Layers className="w-4 h-4" />
                    <span>SELECT SEASON ({mergedSeasons.length} Available)</span>
                  </span>
                </div>

                <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-thin">
                  {mergedSeasons.map(s => (
                    <button
                      key={s.seasonNumber}
                      onClick={() => setSelectedSeasonNumber(s.seasonNumber)}
                      className={`px-4 py-2 rounded-xl text-xs font-mono font-bold shrink-0 transition-all cursor-pointer ${
                        selectedSeasonNumber === s.seasonNumber
                          ? "bg-gradient-to-r from-amber-500 to-amber-600 text-black font-black shadow-lg shadow-amber-500/20"
                          : "bg-neutral-900 border border-white/10 text-gray-300 hover:bg-neutral-800"
                      }`}
                    >
                      {s.seasonNumber === 0 ? "Specials" : `Season ${s.seasonNumber}`} ({s.episodeCount || "?"} Ep)
                    </button>
                  ))}
                </div>
              </div>

              {/* Episodes List for Selected Season */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold text-gray-300 uppercase tracking-wider">
                    {selectedSeasonNumber === 0 ? "Specials" : `Season ${selectedSeasonNumber}`} Episodes ({activeSeasonEpisodes.length})
                  </h4>
                  {isLoadingLiveEpisodes && (
                    <span className="text-[11px] font-mono text-amber-400 flex items-center gap-1.5">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Syncing full episode list...</span>
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeSeasonEpisodes.map((ep) => (
                    <div
                      key={ep.episodeNumber}
                      onClick={() => {
                        onPlayEpisode(activeShow, selectedSeasonNumber, ep.episodeNumber, activeEpisodeServer);
                        setActiveShow(null);
                      }}
                      className="p-3 bg-neutral-900/90 hover:bg-neutral-800 border border-white/10 hover:border-amber-500/50 rounded-2xl cursor-pointer transition-all flex items-center justify-between gap-3 group"
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-mono text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                            E{ep.episodeNumber}
                          </span>
                          <span className="text-xs font-bold text-white group-hover:text-amber-300 truncate font-display">
                            {ep.title}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400 line-clamp-1 font-sans">
                          {ep.overview || `Watch Season ${selectedSeasonNumber} Episode ${ep.episodeNumber} of ${activeShow.title}`}
                        </p>
                      </div>

                      <div className="flex items-center space-x-1.5 shrink-0">
                        {onDownloadMedia && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDownloadMedia({
                                title: `${activeShow.title} - ${ep.title}`,
                                media_type: 'tv',
                                season: selectedSeasonNumber,
                                episode: ep.episodeNumber
                              });
                            }}
                            className="p-1.5 bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/30 rounded-xl text-[10px] font-bold transition-all cursor-pointer"
                            title="Download Episode"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <div className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-black uppercase rounded-xl flex items-center space-x-1 shadow-md transition-all font-display">
                          <Play className="w-3 h-3 fill-black" />
                          <span>PLAY</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
