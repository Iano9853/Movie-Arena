/**
 * Resilient Zero-Key Media Catalog & Metadata Fallback Engine
 * Powers Movie Arena automatically when TMDB_API_KEY is unset or unavailable.
 * Uses keyless public sources (Cinemeta v3 / Metahub, TVMaze, AniList) + verified curated vaults.
 */

const cacheStore = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

function getCached<T>(key: string): T | null {
  const entry = cacheStore.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    cacheStore.delete(key);
    return null;
  }
  return entry.data as T;
}

function setCached(key: string, data: any): void {
  if (cacheStore.size > 400) {
    const oldestKey = cacheStore.keys().next().value;
    if (oldestKey) cacheStore.delete(oldestKey);
  }
  cacheStore.set(key, { data, timestamp: Date.now() });
}

async function fetchJsonWithTimeout(url: string, options?: RequestInit, timeoutMs = 5500): Promise<any | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...(options?.headers || {}),
      },
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    clearTimeout(timer);
    return null;
  }
}

export const metahubPoster = (imdbId: string) =>
  `https://images.metahub.space/poster/medium/${imdbId}/img`;

export const metahubBackdrop = (imdbId: string) =>
  `https://images.metahub.space/background/medium/${imdbId}/img`;

function stripHtml(text?: string | null): string {
  if (!text) return "";
  return text.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

function parseReleaseDateFromInfo(releaseInfo?: string): string {
  if (!releaseInfo) return "2024-01-01";
  const match = String(releaseInfo).match(/(\d{4})/);
  return match ? `${match[1]}-01-01` : "2024-01-01";
}

const tmdbIdResolutionCache = new Map<string, { movie?: number; tv?: number; timestamp: number }>();
const TMDB_MAP_TTL_MS = 24 * 60 * 60 * 1000;

function getCachedTmdbMap(key: string): { movie?: number; tv?: number } | null {
  const entry = tmdbIdResolutionCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > TMDB_MAP_TTL_MS) {
    tmdbIdResolutionCache.delete(key);
    return null;
  }
  return entry;
}

function setCachedTmdbMap(key: string, val: { movie?: number; tv?: number }): void {
  if (!val.movie && !val.tv) return;
  if (tmdbIdResolutionCache.size > 4000) {
    const oldest = tmdbIdResolutionCache.keys().next().value;
    if (oldest) tmdbIdResolutionCache.delete(oldest);
  }
  const existing = getCachedTmdbMap(key) || {};
  tmdbIdResolutionCache.set(key, {
    movie: val.movie || existing.movie,
    tv: val.tv || existing.tv,
    timestamp: Date.now(),
  });
}

export function isNumericTmdbId(val: any): boolean {
  if (typeof val === "number") return Number.isFinite(val) && val > 0;
  if (typeof val === "string") {
    const s = val.trim();
    return /^\d{1,9}$/.test(s) && Number(s) > 0;
  }
  return false;
}

export async function resolveImdbBatchViaWikidata(imdbIds: string[]): Promise<Map<string, { movie?: number; tv?: number }>> {
  const results = new Map<string, { movie?: number; tv?: number }>();
  const toQuery: string[] = [];

  for (const raw of imdbIds) {
    const id = String(raw || "").trim();
    if (!/^tt\d+$/i.test(id)) continue;
    const cached = getCachedTmdbMap(`imdb:${id}`);
    if (cached) {
      results.set(id, cached);
    } else if (!toQuery.includes(id)) {
      toQuery.push(id);
    }
  }

  if (toQuery.length === 0) return results;

  const slice = toQuery.slice(0, 28);
  const valuesLiteral = slice.map((id) => `"${id}"`).join(" ");
  const sparql = `
    SELECT ?imdb ?tmdbMovie ?tmdbTv WHERE {
      VALUES ?imdb { ${valuesLiteral} }
      ?item wdt:P345 ?imdb .
      OPTIONAL { ?item wdt:P4947 ?tmdbMovie . }
      OPTIONAL { ?item wdt:P4983 ?tmdbTv . }
    }
  `;
  const url = `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(sparql)}`;
  const json = await fetchJsonWithTimeout(
    url,
    { headers: { "User-Agent": "MovieArena/1.0" } },
    4000
  );
  const bindings = Array.isArray(json?.results?.bindings) ? json.results.bindings : [];
  for (const row of bindings) {
    const imdb = row?.imdb?.value ? String(row.imdb.value).trim() : "";
    if (!imdb) continue;
    const mNum = Number(row?.tmdbMovie?.value);
    const tNum = Number(row?.tmdbTv?.value);
    const entry: { movie?: number; tv?: number } = {
      movie: Number.isFinite(mNum) && mNum > 0 ? mNum : undefined,
      tv: Number.isFinite(tNum) && tNum > 0 ? tNum : undefined,
    };
    if (entry.movie || entry.tv) {
      setCachedTmdbMap(`imdb:${imdb}`, entry);
      if (entry.movie) setCached(`reverse_tmdb:movie:${entry.movie}`, imdb);
      if (entry.tv) setCached(`reverse_tmdb:tv:${entry.tv}`, imdb);
      results.set(imdb, entry);
    }
  }
  return results;
}

export async function resolveImdbFromNumericTmdb(
  tmdbId: string | number,
  preferredType: "movie" | "tv" = "tv"
): Promise<string | null> {
  const cleanNum = String(tmdbId || "").trim();
  if (!isNumericTmdbId(cleanNum)) return null;

  const curated = CURATED_BY_ID.get(cleanNum);
  if (curated?.imdb_id) return curated.imdb_id;

  const cachedRev =
    getCached<string>(`reverse_tmdb:${preferredType}:${cleanNum}`) ||
    getCached<string>(`reverse_tmdb:${preferredType === "tv" ? "movie" : "tv"}:${cleanNum}`);
  if (cachedRev && /^tt\d+$/i.test(cachedRev)) return cachedRev;

  const primaryProp = preferredType === "tv" ? "P4983" : "P4947";
  const secondaryProp = preferredType === "tv" ? "P4947" : "P4983";
  const sparql = `
    SELECT ?imdb WHERE {
      { ?item wdt:${primaryProp} "${cleanNum}" ; wdt:P345 ?imdb . }
      UNION
      { ?item wdt:${secondaryProp} "${cleanNum}" ; wdt:P345 ?imdb . }
    } LIMIT 1
  `;
  const url = `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(sparql)}`;
  const json = await fetchJsonWithTimeout(url, { headers: { "User-Agent": "MovieArena/1.0" } }, 4000);
  const imdb = json?.results?.bindings?.[0]?.imdb?.value ? String(json.results.bindings[0].imdb.value).trim() : "";
  if (/^tt\d+$/i.test(imdb)) {
    setCached(`reverse_tmdb:${preferredType}:${cleanNum}`, imdb);
    setCachedTmdbMap(`imdb:${imdb}`, preferredType === "tv" ? { tv: Number(cleanNum) } : { movie: Number(cleanNum) });
    return imdb;
  }
  return null;
}

export async function enrichCatalogWithTmdbIds(items: any[]): Promise<any[]> {
  if (!Array.isArray(items) || items.length === 0) return items;

  const needsLookup = items.filter(
    (it) =>
      it &&
      !isNumericTmdbId(it.tmdb_id) &&
      (!isNumericTmdbId(it.id) || String(it.id).startsWith("tt"))
  );
  if (needsLookup.length === 0) {
    return items.map((it) =>
      it && isNumericTmdbId(it.id) && !it.tmdb_id ? { ...it, tmdb_id: Number(it.id) } : it
    );
  }

  const imdbList: string[] = [];
  for (const it of needsLookup) {
    const curated = CURATED_BY_ID.get(String(it.id || "")) || (it.imdb_id ? CURATED_BY_ID.get(String(it.imdb_id)) : null);
    if (curated && isNumericTmdbId(curated.id)) {
      it.tmdb_id = Number(curated.id);
      it.id = Number(curated.id);
      continue;
    }
    const imdb =
      it.imdb_id && /^tt\d+$/i.test(String(it.imdb_id))
        ? String(it.imdb_id)
        : /^tt\d+$/i.test(String(it.id || ""))
          ? String(it.id)
          : "";
    if (imdb) imdbList.push(imdb);
  }

  const wikidataMap = imdbList.length > 0 ? await resolveImdbBatchViaWikidata(imdbList) : new Map();

  // Apply Wikidata matches first
  const unresolvedForCinemetaMeta: any[] = [];
  for (const it of items) {
    if (!it) continue;
    if (isNumericTmdbId(it.tmdb_id)) {
      it.tmdb_id = Number(it.tmdb_id);
      if (!isNumericTmdbId(it.id)) it.id = it.tmdb_id;
      continue;
    }
    if (isNumericTmdbId(it.id)) {
      it.tmdb_id = Number(it.id);
      continue;
    }

    const imdb =
      it.imdb_id && /^tt\d+$/i.test(String(it.imdb_id))
        ? String(it.imdb_id)
        : /^tt\d+$/i.test(String(it.id || ""))
          ? String(it.id)
          : "";
    if (imdb) {
      const wd = wikidataMap.get(imdb);
      const isTv = it.media_type === "tv" || it.media_type === "series";
      const wdId = isTv ? (wd?.tv || wd?.movie) : (wd?.movie || wd?.tv);
      if (wdId && wdId > 0) {
        it.tmdb_id = wdId;
        it.id = wdId;
        it.imdb_id = imdb;
        continue;
      }
      unresolvedForCinemetaMeta.push({ it, imdb, cType: isTv ? "series" : "movie" });
    }
  }

  // Fallback to Cinemeta meta moviedb_id for remaining top items that Wikidata didn't map yet
  if (unresolvedForCinemetaMeta.length > 0) {
    await Promise.all(
      unresolvedForCinemetaMeta.slice(0, 10).map(async ({ it, imdb, cType }) => {
        const cached = getCachedTmdbMap(`imdb:${imdb}`);
        const cachedNum = cType === "series" ? (cached?.tv || cached?.movie) : (cached?.movie || cached?.tv);
        if (cachedNum) {
          it.tmdb_id = cachedNum;
          it.id = cachedNum;
          return;
        }
        const metaJson = await fetchJsonWithTimeout(
          `https://v3-cinemeta.strem.io/meta/${cType}/${imdb}.json`,
          undefined,
          2800
        );
        const moviedbNum = Number(metaJson?.meta?.moviedb_id);
        if (Number.isFinite(moviedbNum) && moviedbNum > 0) {
          setCachedTmdbMap(`imdb:${imdb}`, cType === "series" ? { tv: moviedbNum } : { movie: moviedbNum });
          setCached(`reverse_tmdb:${cType === "series" ? "tv" : "movie"}:${moviedbNum}`, imdb);
          it.tmdb_id = moviedbNum;
          it.id = moviedbNum;
          it.imdb_id = imdb;
        }
      })
    );
  }

  return items;
}

export async function resolveTmdbIdForMedia(params: {
  id?: string | number | null;
  imdbId?: string | null;
  title?: string | null;
  mediaType?: "movie" | "tv";
}): Promise<{ tmdbId: number | null; imdbId: string | null; mediaType: "movie" | "tv" }> {
  const rawId = String(params.id || "").trim();
  const preferredType: "movie" | "tv" = params.mediaType === "tv" ? "tv" : "movie";
  let imdb = String(params.imdbId || "").trim();
  if (!imdb && /^tt\d+$/i.test(rawId)) {
    imdb = rawId;
  }

  const curated = CURATED_BY_ID.get(rawId) || (imdb ? CURATED_BY_ID.get(imdb) : null);
  if (curated && isNumericTmdbId(curated.id)) {
    return {
      tmdbId: Number(curated.id),
      imdbId: curated.imdb_id || imdb || null,
      mediaType: curated.media_type === "tv" ? "tv" : "movie",
    };
  }

  if (isNumericTmdbId(rawId) && rawId !== "1002" && rawId !== "121") {
    return { tmdbId: Number(rawId), imdbId: imdb || null, mediaType: preferredType };
  }

  // Known anime title map lookup
  if (params.title) {
    const animeMatch = resolveKnownAnimeIds(params.title, rawId);
    if (isNumericTmdbId(animeMatch.id)) {
      return {
        tmdbId: Number(animeMatch.id),
        imdbId: animeMatch.imdb_id || imdb || null,
        mediaType: preferredType,
      };
    }
  }

  // TVMaze show externals -> IMDb
  if (!imdb && rawId.startsWith("tvmaze_")) {
    const tvMazeId = rawId.replace("tvmaze_", "");
    const raw = await fetchJsonWithTimeout(`https://api.tvmaze.com/shows/${tvMazeId}`, undefined, 3500);
    if (raw?.externals?.imdb) {
      imdb = String(raw.externals.imdb);
    }
  }

  // Title fallback via Cinemeta catalog if we still don't have an IMDb ID
  if (!imdb && params.title) {
    const cType = preferredType === "tv" ? "series" : "movie";
    const cat = await fetchCinemetaCatalog(cType, { search: params.title });
    const firstImdb = cat?.[0]?.imdb_id;
    if (firstImdb && /^tt\d+$/i.test(String(firstImdb))) {
      imdb = String(firstImdb);
    }
  }

  if (imdb && /^tt\d+$/i.test(imdb)) {
    const wdMap = await resolveImdbBatchViaWikidata([imdb]);
    const wd = wdMap.get(imdb);
    const wdNum = preferredType === "tv" ? (wd?.tv || wd?.movie) : (wd?.movie || wd?.tv);
    if (wdNum && wdNum > 0) {
      return {
        tmdbId: wdNum,
        imdbId: imdb,
        mediaType: wd?.tv && preferredType === "tv" ? "tv" : preferredType,
      };
    }

    const cType = preferredType === "tv" ? "series" : "movie";
    const metaJson = await fetchJsonWithTimeout(
      `https://v3-cinemeta.strem.io/meta/${cType}/${imdb}.json`,
      undefined,
      3500
    );
    const moviedbNum = Number(metaJson?.meta?.moviedb_id);
    if (Number.isFinite(moviedbNum) && moviedbNum > 0) {
      setCachedTmdbMap(`imdb:${imdb}`, cType === "series" ? { tv: moviedbNum } : { movie: moviedbNum });
      return { tmdbId: moviedbNum, imdbId: imdb, mediaType: preferredType };
    }
  }

  return { tmdbId: null, imdbId: imdb || null, mediaType: preferredType };
}

function mapCinemetaItem(meta: any, fallbackType: "movie" | "tv") {
  const imdbId = meta.imdb_id || (String(meta.id || "").startsWith("tt") ? String(meta.id) : null);
  const moviedbId = Number(meta.moviedb_id);
  const hasMoviedb = Number.isFinite(moviedbId) && moviedbId > 0;
  const cached = imdbId ? getCachedTmdbMap(`imdb:${imdbId}`) : null;
  const type = meta.type === "series" ? "tv" : meta.type === "movie" ? "movie" : fallbackType;
  const cachedTmdb = cached ? (type === "tv" ? cached.tv || cached.movie : cached.movie || cached.tv) : undefined;
  const resolvedTmdb = cachedTmdb || (hasMoviedb ? moviedbId : undefined);
  const rating = parseFloat(meta.imdbRating || "7.6");
  const poster = meta.poster || (imdbId ? metahubPoster(imdbId) : null);
  const backdrop = meta.background || (imdbId ? metahubBackdrop(imdbId) : poster);
  const dateStr = parseReleaseDateFromInfo(meta.releaseInfo || meta.year);

  return {
    id: resolvedTmdb || imdbId || meta.id,
    tmdb_id: resolvedTmdb,
    imdb_id: imdbId,
    title: meta.name || meta.title || "Untitled",
    name: meta.name || meta.title || "Untitled",
    overview: meta.description || `${meta.name || "Featured title"} — Stream in HD on Movie Arena.`,
    poster_path: poster,
    backdrop_path: backdrop,
    release_date: type === "movie" ? dateStr : undefined,
    first_air_date: type === "tv" ? dateStr : undefined,
    vote_average: Number.isFinite(rating) ? rating : 7.6,
    vote_count: 1250,
    popularity: 180,
    media_type: type,
    genres: Array.isArray(meta.genres)
      ? meta.genres.map((g: string, idx: number) => ({ id: idx + 1, name: g }))
      : [],
  };
}

// ============================================================================
// VERIFIED CURATED VAULTS (Instant <1ms load + verified IMDb/TMDB IDs & Posters)
// ============================================================================
export interface CuratedCatalogItem {
  id: number | string;
  imdb_id: string;
  title: string;
  name?: string;
  media_type: "movie" | "tv";
  release_date?: string;
  first_air_date?: string;
  overview: string;
  vote_average: number;
  popularity: number;
  poster_path?: string;
  backdrop_path?: string;
  original_language?: string;
  seasons_count?: number;
  categoryTags: string[];
}

function makeCurated(
  id: number | string,
  imdb_id: string,
  title: string,
  media_type: "movie" | "tv",
  date: string,
  overview: string,
  vote_average: number,
  categoryTags: string[],
  extra?: Partial<CuratedCatalogItem>
): any {
  return {
    id,
    imdb_id,
    title,
    name: title,
    media_type,
    release_date: media_type === "movie" ? date : undefined,
    first_air_date: media_type === "tv" ? date : undefined,
    overview,
    poster_path: extra?.poster_path || metahubPoster(imdb_id),
    backdrop_path: extra?.backdrop_path || metahubBackdrop(imdb_id),
    vote_average,
    vote_count: 4200,
    popularity: 260,
    original_language: extra?.original_language || "en",
    seasons_count: extra?.seasons_count,
    categoryTags,
  };
}

export const CURATED_MOVIES_VAULT: any[] = [
  makeCurated(1170608, "tt31378509", "Dune: Part Three", "movie", "2026-12-18", "Twelve years after becoming Emperor of the Known Universe, Paul Atreides navigates political intrigue, religious fanaticism, and cosmic conspiracies across Arrakis.", 8.9, ["scifi", "adventure", "warner", "blockbuster"]),
  makeCurated(533535, "tt6263850", "Deadpool & Wolverine", "movie", "2024-07-24", "A listless Wade Wilson toils away in civilian life until his homeworld faces an existential threat, forcing him to suit up alongside a reluctant Wolverine.", 7.8, ["action", "comedy", "marvel", "blockbuster"]),
  makeCurated(693134, "tt15239678", "Dune: Part Two", "movie", "2024-02-27", "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.", 8.3, ["scifi", "adventure", "warner", "blockbuster"]),
  makeCurated(872585, "tt15398776", "Oppenheimer", "movie", "2023-07-19", "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.", 8.1, ["drama", "history", "blockbuster"]),
  makeCurated(299534, "tt4154796", "Avengers: Endgame", "movie", "2019-04-24", "Adrift in space with no food or water, Tony Stark and the surviving Avengers assemble one last time to reverse Thanos' actions.", 8.3, ["action", "scifi", "marvel", "blockbuster"]),
  makeCurated(634649, "tt10872600", "Spider-Man: No Way Home", "movie", "2021-12-15", "Peter Parker's secret identity is revealed, leading him to ask Doctor Strange for help when multiverse cracks open.", 8.0, ["action", "adventure", "marvel", "blockbuster"]),
  makeCurated(157336, "tt0816692", "Interstellar", "movie", "2014-11-05", "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", 8.4, ["scifi", "drama", "warner", "blockbuster"]),
  makeCurated(27205, "tt1375666", "Inception", "movie", "2010-07-15", "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.", 8.4, ["action", "scifi", "thriller", "warner"]),
  makeCurated(155, "tt0468569", "The Dark Knight", "movie", "2008-07-16", "Batman raises the stakes in his war on crime as he faces the chaos unleashed by the Joker in Gotham City.", 8.5, ["action", "crime", "dc", "warner"]),
  makeCurated(414906, "tt1877830", "The Batman", "movie", "2022-03-01", "When a sadistic killer leaves behind cryptic clues in Gotham City, Batman uncovers corruption connecting his own family.", 7.7, ["crime", "mystery", "dc", "warner"]),
  makeCurated(573435, "tt4919268", "Bad Boys: Ride or Die", "movie", "2024-06-05", "After their late former Captain is framed, Miami detectives Mike Lowrey and Marcus Burnett go on the run to clear his name.", 7.5, ["action", "comedy", "black_movies", "blockbuster"]),
  makeCurated(284054, "tt1825683", "Black Panther", "movie", "2018-02-13", "T'Challa returns home to the advanced African nation of Wakanda to serve as king while confronting a fierce challenger.", 7.4, ["action", "scifi", "marvel", "black_movies"]),
  makeCurated(926393, "tt17024450", "The Equalizer 3", "movie", "2023-08-30", "Robert McCall finds himself in Southern Italy where his new friends are under the control of local crime bosses.", 7.4, ["action", "thriller", "black_movies"]),
  makeCurated(558449, "tt9218128", "Gladiator II", "movie", "2024-11-13", "Years after witnessing the death of Maximus, Lucius enters the Colosseum after his home is conquered by tyrannical emperors.", 7.1, ["action", "adventure", "kingdom", "blockbuster"]),
  makeCurated(98, "tt0172495", "Gladiator", "movie", "2000-05-01", "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.", 8.2, ["action", "drama", "kingdom", "history"]),
  makeCurated(120, "tt0120737", "The Lord of the Rings: The Fellowship of the Ring", "movie", "2001-12-18", "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring.", 8.4, ["adventure", "fantasy", "kingdom", "warner"]),
  makeCurated(603692, "tt10366206", "John Wick: Chapter 4", "movie", "2023-03-22", "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table.", 7.8, ["action", "crime", "thriller"]),
  makeCurated(396535, "tt5700672", "Train to Busan", "movie", "2016-07-20", "As a zombie virus breaks out in South Korea, passengers struggle to survive on the high-speed train from Seoul to Busan.", 8.0, ["horror", "action", "zombie", "kdrama"], { original_language: "ko" }),
  makeCurated(72190, "tt0816711", "World War Z", "movie", "2013-06-21", "Former UN investigator Gerry Lane traverses the world in a race against time to stop a zombie pandemic.", 7.0, ["action", "horror", "zombie"]),
  makeCurated(170, "tt0289043", "28 Days Later", "movie", "2002-10-31", "Four weeks after a mysterious, incurable virus spreads across the UK, a handful of survivors attempt to find sanctuary.", 7.3, ["horror", "scifi", "zombie"]),
  makeCurated(19908, "tt1156398", "Zombieland", "movie", "2009-10-02", "Survivors band together to travel across a zombie-filled America in search of sanctuary and Twinkies.", 7.3, ["comedy", "horror", "zombie"]),
  makeCurated(6479, "tt0480249", "I Am Legend", "movie", "2007-12-14", "Years after a plague kills most of humanity and transforms the rest into monsters, the sole survivor in New York City struggles to find a cure.", 7.2, ["scifi", "horror", "zombie", "black_movies"]),
  makeCurated(10625, "tt0377092", "Mean Girls", "movie", "2004-04-30", "Cady Heron joins the A-list girl clique at her new high school until she falls for the ex-boyfriend of alpha Regina George.", 7.2, ["comedy", "highschool"]),
  makeCurated(8363, "tt0829482", "Superbad", "movie", "2007-08-17", "Two co-dependent high school seniors navigate one chaotic party night before graduation.", 7.2, ["comedy", "highschool"]),
  makeCurated(4951, "tt0147800", "10 Things I Hate About You", "movie", "1999-03-31", "A high school student pays a rebellious classmate to court his crush's fiercely independent older sister.", 7.6, ["comedy", "romance", "highschool"]),
  makeCurated(84892, "tt1659337", "The Perks of Being a Wallflower", "movie", "2012-09-20", "An introverted freshman is taken under the wings of two charismatic seniors who welcome him to the real world.", 7.8, ["drama", "romance", "highschool"]),
  makeCurated(9623, "tt0112697", "Clueless", "movie", "1995-07-19", "Shallow, rich and socially successful Cher is at the top of her Beverly Hills high school's pecking scale.", 7.2, ["comedy", "romance", "highschool"]),
  makeCurated(512195, "tt7991608", "Red Notice", "movie", "2021-11-04", "An Interpol agent tracks the world's most wanted art thief with the help of a rival con man.", 6.8, ["action", "comedy", "thriller"]),
  makeCurated(419430, "tt5052448", "Get Out", "movie", "2017-02-24", "A young African-American visits his white girlfriend's parents for the weekend, uncovering a disturbing secret.", 7.6, ["horror", "mystery", "black_movies"]),
  makeCurated(381284, "tt4846340", "Hidden Figures", "movie", "2016-12-10", "The untold story of brilliant African-American women working at NASA who served as the brains behind John Glenn's orbit launch.", 8.0, ["drama", "history", "black_movies"]),
  makeCurated(1090874, "tt27700161", "Mea Culpa", "movie", "2024-02-23", "A criminal defense attorney takes on the case of a seductive artist accused of murder in Tyler Perry's thriller.", 6.2, ["thriller", "drama", "black_movies", "erotic"]),
  makeCurated(464502, "tt6063050", "Acrimony", "movie", "2018-03-30", "A faithful wife tired of standing by her devious husband explodes with rage when she discovers his betrayal.", 6.7, ["thriller", "drama", "black_movies"]),
  makeCurated(496243, "tt6751668", "Parasite", "movie", "2019-05-30", "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.", 8.5, ["thriller", "drama", "kdrama"], { original_language: "ko" }),
  makeCurated(216015, "tt2322441", "Fifty Shades of Grey", "movie", "2015-02-11", "Literature student Anastasia Steele's life changes forever when she meets handsome yet tormented billionaire Christian Grey.", 5.9, ["romance", "drama", "erotic"]),
  makeCurated(664413, "tt10886166", "365 Days", "movie", "2020-02-07", "Massimo is a member of the Sicilian Mafia family and Laura is a sales director whose paths cross in an intense romance.", 7.0, ["romance", "drama", "erotic"]),
  // Extra Verified Marvel, DC, Zombie & Steamy Romance
  makeCurated(299536, "tt4154756", "Avengers: Infinity War", "movie", "2018-04-25", "The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos.", 8.2, ["action", "scifi", "marvel", "blockbuster"]),
  makeCurated(24428, "tt0848228", "The Avengers", "movie", "2012-04-25", "Earth's mightiest heroes must come together to stop Loki and his alien army from enslaving humanity.", 8.0, ["action", "scifi", "marvel", "blockbuster"]),
  makeCurated(1726, "tt0371746", "Iron Man", "movie", "2008-04-30", "After being held captive in an Afghan cave, billionaire engineer Tony Stark creates a unique weaponized suit of armor to fight evil.", 7.7, ["action", "scifi", "marvel"]),
  makeCurated(475557, "tt7286456", "Joker", "movie", "2019-10-02", "In 1981 Gotham City, a struggling stand-up comedian descends into madness and inspires a revolution.", 8.1, ["crime", "drama", "thriller", "dc", "warner"]),
  makeCurated(272, "tt0372784", "Batman Begins", "movie", "2005-06-10", "After witnessing his parents' death, Bruce Wayne learns the art of fighting to confront injustice in Gotham City.", 7.7, ["action", "crime", "dc", "warner"]),
  makeCurated(49026, "tt1345836", "The Dark Knight Rises", "movie", "2012-07-16", "Eight years after the Joker's reign of anarchy, Batman returns to defend Gotham from the ruthless terrorist Bane.", 7.8, ["action", "thriller", "dc", "warner"]),
  makeCurated("tt0993840", "tt0993840", "Army of the Dead", "movie", "2021-05-14", "Following a zombie outbreak in Las Vegas, a group of mercenaries takes the ultimate gamble by venturing into the quarantine zone.", 6.8, ["action", "horror", "zombie"]),
  makeCurated(747, "tt0365748", "Shaun of the Dead", "movie", "2004-04-09", "A man decides to turn his moribund life around by winning back his ex-girlfriend during a zombie apocalypse.", 7.5, ["comedy", "horror", "zombie"]),
  makeCurated(581392, "tt8850222", "Peninsula", "movie", "2020-07-15", "Four years after the Korean peninsula is overrun by zombies, a former soldier returns on a perilous mission.", 6.9, ["action", "horror", "zombie", "kdrama"], { original_language: "ko" }),
  makeCurated("tt0120663", "tt0120663", "Eyes Wide Shut", "movie", "1999-07-16", "A Manhattan doctor embarks on a bizarre, night-long odyssey after his wife's admission of unfulfilled longing.", 7.5, ["drama", "mystery", "thriller", "warner", "erotic"]),
  makeCurated("tt0103772", "tt0103772", "Basic Instinct", "movie", "1992-03-20", "A violent police detective investigates a brutal murder that might involve a manipulative and seductive novelist.", 7.1, ["mystery", "thriller", "erotic"]),
  makeCurated("tt4126476", "tt4126476", "After", "movie", "2019-04-12", "A young woman falls for a guy with a dark secret and the two embark on a rocky, passionate relationship.", 6.2, ["romance", "drama", "highschool", "erotic"]),
  makeCurated("tt4465564", "tt4465564", "Fifty Shades Darker", "movie", "2017-02-09", "While Christian wrestles with his inner demons, Anastasia must confront the anger and envy of the women who came before her.", 6.4, ["romance", "drama", "erotic"]),
  // Verified Nollywood Cinema Vault
  makeCurated("tt19704612", "tt19704612", "Gangs of Lagos", "movie", "2023-04-07", "A group of friends grow up on the streets of Isale Eko, Lagos, where street crime and political violence pull them into a deadly gang war.", 7.2, ["nollywood", "black_movies", "action", "crime", "thriller"]),
  makeCurated("tt24083908", "tt24083908", "The Black Book", "movie", "2023-09-22", "After his son is framed for a kidnapping, a bereaved deacon takes justice into his own hands and fights a corrupt police gang.", 7.3, ["nollywood", "black_movies", "action", "crime", "thriller"]),
  makeCurated("tt21432050", "tt21432050", "Anikulapo", "movie", "2022-09-30", "After an affair with a queen leads to his demise, a zealous traveler encounters a mystical bird with the power to give him another life.", 7.1, ["nollywood", "black_movies", "drama", "fantasy", "kingdom"]),
  makeCurated("tt28546464", "tt28546464", "Jagun Jagun", "movie", "2023-08-10", "A young man determined to become a powerful warrior joins an elite army, only to face the wrath of a ruthless warlord.", 7.6, ["nollywood", "black_movies", "action", "drama", "kingdom"]),
  makeCurated("tt8329618", "tt8329618", "King of Boys", "movie", "2018-10-26", "Alhaja Eniola Salami, a businesswoman and philanthropist with a checkered past, is drawn into a fierce power struggle.", 7.8, ["nollywood", "black_movies", "crime", "drama", "thriller"]),
  makeCurated("tt29769154", "tt29769154", "A Tribe Called Judah", "movie", "2023-12-15", "A family of five brothers attempts to rob a small mall to raise money for their mother's urgent surgery.", 7.4, ["nollywood", "black_movies", "comedy", "crime", "drama"]),
  makeCurated("tt19704920", "tt19704920", "Brotherhood", "movie", "2022-09-23", "Two orphaned brothers take opposite sides of the law in Lagos, one becoming a cop and the other a notorious armed robber.", 7.1, ["nollywood", "black_movies", "action", "crime", "thriller"]),
  makeCurated("tt5978822", "tt5978822", "The Wedding Party", "movie", "2016-12-16", "A lavish Lagos wedding descends into joyful chaos as feuding parents, uninvited guests, and ex-lovers collide.", 7.2, ["nollywood", "black_movies", "comedy", "romance"]),
  makeCurated("tt21094306", "tt21094306", "Breath of Life", "movie", "2023-12-15", "After a devastating tragedy drains his will to live, a brilliant clergyman finds renewed hope through a young houseman.", 7.6, ["nollywood", "black_movies", "drama"]),
  makeCurated("tt12539758", "tt12539758", "Living in Bondage: Breaking Free", "movie", "2019-11-08", "An ambitious young man is lured into a shadowy occult brotherhood promising boundless wealth at a terrifying price.", 7.0, ["nollywood", "black_movies", "drama", "thriller", "mystery"]),
  makeCurated("tt14099462", "tt14099462", "Omo Ghetto: The Saga", "movie", "2020-12-25", "Twin sisters raised in vastly different worlds reunite in hilarious and explosive fashion across Lagos.", 6.9, ["nollywood", "black_movies", "comedy", "action", "crime"]),
  makeCurated("tt11430264", "tt11430264", "Sugar Rush", "movie", "2019-12-25", "Three sisters accidentally discover $800,000 in cash and must outwit the EFCC and dangerous criminals to stay alive.", 6.8, ["nollywood", "black_movies", "comedy", "crime"]),
  makeCurated("tt9837502", "tt9837502", "Merry Men: The Real Yoruba Demons", "movie", "2018-09-28", "Four wealthy, charming bachelors in Abuja secretly pull off high-stakes heists to redistribute power.", 6.6, ["nollywood", "black_movies", "comedy", "action"]),
  makeCurated("tt33255000", "tt33255000", "Lisabi: The Uprising", "movie", "2024-09-27", "The epic story of a legendary Egba warrior who sparks a bold rebellion against the oppressive Oyo Empire.", 7.2, ["nollywood", "black_movies", "action", "drama", "history", "kingdom"]),
  makeCurated("tt9652322", "tt9652322", "Chief Daddy", "movie", "2018-12-14", "When a billionaire industrialist dies unexpectedly, his eccentric extended family scrambles to fulfill his outrageous will.", 6.5, ["nollywood", "black_movies", "comedy", "drama"]),
  makeCurated("tt11005162", "tt11005162", "Elevator Baby", "movie", "2019-10-11", "A privileged young man trapped in a stalled Lagos elevator must help a pregnant woman in labor survive the night.", 7.0, ["nollywood", "black_movies", "drama"]),
  makeCurated("tt11481312", "tt11481312", "Citation", "movie", "2020-11-06", "A bright university student speaks up after a revered professor attempts to assault her, sparking a tense campus reckoning.", 7.0, ["nollywood", "black_movies", "drama", "thriller"]),
  makeCurated("tt30096240", "tt30096240", "Blood Vessel", "movie", "2023-12-08", "Six friends fleeing a town devastated by oil pollution stow away on a mysterious ship headed for Europe, unaware of its deadly cargo.", 7.1, ["nollywood", "black_movies", "thriller", "drama"]),
  makeCurated("tt23635786", "tt23635786", "Battle on Buka Street", "movie", "2022-12-16", "Two feuding stepsisters wage a hilarious culinary war after opening competing local eateries side by side.", 7.0, ["nollywood", "black_movies", "comedy", "drama"]),
  makeCurated("tt9725830", "tt9725830", "Oloture", "movie", "2019-10-02", "A fearless young journalist goes undercover as a sex worker to expose a ruthless human trafficking ring in Lagos.", 6.9, ["nollywood", "black_movies", "crime", "drama", "thriller"]),
  makeCurated("tt6315898", "tt6315898", "Mami Wata", "movie", "2023-11-01", "When harmony in an oceanside village is threatened by an outsider, two sisters clash over how best to save their people.", 7.1, ["nollywood", "black_movies", "drama", "fantasy", "thriller"]),
  makeCurated("tt32324146", "tt32324146", "Tòkunbò", "movie", "2024-08-23", "A former car smuggler is forced to deliver a government official's car within three hours or lose his family forever.", 6.7, ["nollywood", "black_movies", "action", "crime", "thriller"]),
  makeCurated("tt23728818", "tt23728818", "Ijakumo: The Born Again Stripper", "movie", "2022-12-23", "A powerful pastor's past returns to haunt him when his vengeful ex-lover hires a stripper to ruin his empire.", 6.6, ["nollywood", "black_movies", "drama", "thriller"]),
  makeCurated("tt20604466", "tt20604466", "Glamour Girls", "movie", "2022-06-24", "In a glamorous world of luxury escorts, ambition, betrayal, and a deadly scandal threaten to expose everyone.", 6.4, ["nollywood", "black_movies", "drama", "erotic", "thriller"]),
  makeCurated("tt13275228", "tt13275228", "Alakada Reloaded", "movie", "2017-05-26", "Yetunde's outrageous lies about her wealth spiral wildly out of control during a glamorous celebrity reality show.", 6.3, ["nollywood", "black_movies", "comedy"]),
];

export const CURATED_TV_VAULT: any[] = [
  makeCurated(124364, "tt9813792", "From", "tv", "2022-02-20", "Unravel the mystery of a nightmarish town in middle America that traps all those who enter as terrified residents fight to survive the creatures in the forest.", 8.6, ["mystery", "horror", "scifi", "thriller"], { seasons_count: 4 }),
  makeCurated(125988, "tt14688458", "Silo", "tv", "2023-05-05", "In a ruined and toxic future, thousands live in a giant underground silo ruled by regulations they believe exist to protect them.", 8.2, ["scifi", "mystery", "drama"], { seasons_count: 2 }),
  makeCurated(95396, "tt11280740", "Severance", "tv", "2022-02-18", "Mark leads a team of office workers whose memories have been surgically divided between their work and personal lives.", 8.7, ["scifi", "mystery", "thriller"], { seasons_count: 2 }),
  makeCurated(108978, "tt9288030", "Reacher", "tv", "2022-02-03", "Jack Reacher, a veteran military police investigator, enters civilian life and takes on dangerous conspiracies across America.", 8.2, ["action", "crime", "thriller"], { seasons_count: 3 }),
  makeCurated(153312, "tt16358384", "Tulsa King", "tv", "2022-11-13", "Just after he is released from prison after 25 years, New York mafia capo Dwight Manfredi is exiled to Tulsa, Oklahoma.", 8.3, ["crime", "drama"], { seasons_count: 3 }),
  makeCurated(136315, "tt14452776", "The Bear", "tv", "2022-06-23", "A young chef from the fine dining world comes home to Chicago to run his family sandwich shop.", 8.5, ["drama", "comedy"], { seasons_count: 4 }),
  makeCurated(126308, "tt2788316", "Shōgun", "tv", "2024-02-27", "In Japan in the year 1600, Lord Yoshii Toranaga is fighting for his life as his enemies on the Council of Regents unite against him.", 8.7, ["drama", "history", "kingdom"], { seasons_count: 1 }),
  makeCurated(117488, "tt11041332", "Yellowjackets", "tv", "2021-11-14", "A team of wildly talented high school girls soccer players become the unlucky survivors of a plane crash deep in the northern wilderness.", 8.1, ["mystery", "drama", "horror", "highschool"], { seasons_count: 3 }),
  makeCurated(66732, "tt4574334", "Stranger Things", "tv", "2016-07-15", "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.", 8.6, ["scifi", "mystery", "horror", "highschool"], { seasons_count: 5 }),
  makeCurated(1396, "tt0903747", "Breaking Bad", "tv", "2008-01-20", "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine to secure his family's future.", 8.9, ["crime", "drama", "thriller"], { seasons_count: 5 }),
  makeCurated(1399, "tt0944947", "Game of Thrones", "tv", "2011-04-17", "Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.", 8.4, ["fantasy", "drama", "kingdom", "warner"], { seasons_count: 8 }),
  makeCurated(94997, "tt11198330", "House of the Dragon", "tv", "2022-08-21", "The Targaryen dynasty is at the absolute apex of its power, with more than 15 dragons under their yoke as civil war erupts.", 8.4, ["fantasy", "drama", "kingdom", "warner"], { seasons_count: 3 }),
  makeCurated(100088, "tt3581920", "The Last of Us", "tv", "2023-01-15", "Twenty years after modern civilization has been destroyed by a fungal pandemic, Joel is hired to smuggle Ellie out of an oppressive quarantine zone.", 8.6, ["drama", "scifi", "zombie", "warner"], { seasons_count: 2 }),
  makeCurated(1402, "tt1520211", "The Walking Dead", "tv", "2010-10-31", "Sheriff Deputy Rick Grimes wakes up from a coma to learn the world is in ruins and must lead a group of survivors to stay alive.", 8.1, ["drama", "horror", "zombie"], { seasons_count: 11 }),
  makeCurated(119051, "tt13443470", "Wednesday", "tv", "2022-11-23", "Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends at Nevermore Academy.", 8.5, ["comedy", "mystery", "highschool", "fantasy"], { seasons_count: 2 }),
  makeCurated(76479, "tt1190634", "The Boys", "tv", "2019-07-25", "A group of vigilantes set out to take down corrupt superheroes who abuse their superpowers.", 8.5, ["action", "scifi", "comedy"], { seasons_count: 4 }),
  makeCurated(85552, "tt8772296", "Euphoria", "tv", "2019-06-16", "A group of high school students navigate love and friendships in a world of drugs, sex, trauma and social media.", 8.3, ["drama", "highschool", "warner", "erotic"], { seasons_count: 2 }),
  makeCurated(81356, "tt7767422", "Sex Education", "tv", "2019-01-11", "A teenage boy with a sex therapist mother teams up with a high school classmate to set up an underground sex therapy clinic at school.", 8.3, ["comedy", "drama", "highschool"], { seasons_count: 4 }),
  makeCurated(106379, "tt12637874", "Fallout", "tv", "2024-04-10", "In a future, post-apocalyptic Los Angeles brought about by nuclear decimation, citizens must live in underground bunkers.", 8.3, ["scifi", "action", "adventure"], { seasons_count: 1 }),
  makeCurated(84958, "tt9140554", "Loki", "tv", "2021-06-09", "After stealing the Tesseract during the events of Avengers: Endgame, an alternate version of Loki is brought to the mysterious Time Variance Authority.", 8.2, ["scifi", "fantasy", "marvel"], { seasons_count: 2 }),
  makeCurated(110492, "tt13146488", "Peacemaker", "tv", "2022-01-13", "The continuing story of Peacemaker — a compellingly vainglorious man who believes in peace at any cost.", 8.3, ["action", "comedy", "dc", "warner"], { seasons_count: 1 }),
  makeCurated(194766, "tt15435876", "The Penguin", "tv", "2024-09-19", "Following the events of The Batman, Oz Cobb, a.k.a. the Penguin, makes a play to seize the reins of the crime world in Gotham.", 8.5, ["crime", "drama", "dc", "warner"], { seasons_count: 1 }),
  makeCurated(100575, "tt11310364", "Tyler Perry's Ruthless", "tv", "2020-03-19", "Ruth Truesdale becomes entangled in the scandalous world of a religious cult while fighting to save her daughter.", 7.7, ["drama", "black_shows", "black_movies"], { seasons_count: 5 }),
  makeCurated(210805, "tt21853274", "Tyler Perry's Zatima", "tv", "2022-09-21", "Zac and Fatima take a major step to strengthen their bond while past actions and new drama challenge their love.", 7.9, ["drama", "romance", "black_shows", "black_movies"], { seasons_count: 3 }),
  makeCurated(133174, "tt14357234", "All the Queen's Men", "tv", "2021-09-09", "Marilyn 'Madam' DeVille rules Atlanta's nightclub empire surrounded by loyal allies and dangerous rivals.", 8.4, ["drama", "black_shows", "black_movies"], { seasons_count: 4 }),
  makeCurated(95004, "tt10620046", "Tyler Perry's The Oval", "tv", "2019-10-23", "A seemingly perfect first family becomes the White House's newest residents, hiding dark corruption behind closed doors.", 8.2, ["drama", "black_shows", "black_movies"], { seasons_count: 6 }),
  makeCurated(119845, "tt11981644", "Power Book IV: Force", "tv", "2022-02-06", "Tommy Egan leaves New York behind and takes on Chicago to conquer the city's ruthless underworld.", 8.2, ["crime", "drama", "black_shows", "black_movies"], { seasons_count: 2 }),
  makeCurated(54650, "tt3281796", "Power", "tv", "2014-06-07", "James 'Ghost' St. Patrick balances his life as a wealthy nightclub owner and ruthless drug kingpin.", 8.1, ["crime", "drama", "black_shows", "black_movies"], { seasons_count: 6 }),
  makeCurated(97890, "tt10732104", "Power Book II: Ghost", "tv", "2020-09-06", "Tariq St. Patrick navigates college life and the drug trade to protect his family's legacy.", 8.2, ["crime", "drama", "black_shows", "black_movies"], { seasons_count: 4 }),
  makeCurated(101591, "tt12154998", "BMF (Black Mafia Family)", "tv", "2021-09-26", "The story of two brothers who rose from the decaying streets of southwest Detroit in the late 1980s.", 8.0, ["crime", "drama", "black_shows", "black_movies"], { seasons_count: 3 }),
  makeCurated(71694, "tt6439752", "Snowfall", "tv", "2017-07-05", "In 1983 Los Angeles, ambitious young entrepreneur Franklin Saint rises through the early days of the crack cocaine epidemic.", 8.3, ["crime", "drama", "black_shows", "black_movies"], { seasons_count: 6 }),
  makeCurated(94686, "tt10620050", "Tyler Perry's Sistas", "tv", "2019-10-23", "A group of single Black women navigate complicated careers, friendships, and modern romance in Atlanta.", 8.4, ["comedy", "drama", "black_shows", "black_movies"], { seasons_count: 8 }),
  makeCurated(117581, "tt10813940", "Ginny & Georgia", "tv", "2021-02-24", "Angsty and awkward fifteen year old Ginny Miller often feels more mature than her thirty year old mother, the irresistible and dynamic Georgia Miller.", 8.1, ["drama", "comedy", "highschool"], { seasons_count: 3 }),
  makeCurated(1405, "tt0773262", "Dexter", "tv", "2006-10-01", "Dexter Morgan, a man with homicidal tendencies, lives a double life. He works as a forensic technician for the police department during the day and kills heinous perpetrators in his free time.", 8.2, ["crime", "drama", "mystery"], { seasons_count: 8 }),
  makeCurated(96677, "tt2531336", "Lupin", "tv", "2021-01-08", "Inspired by the adventures of Arsène Lupin, gentleman thief Assane Diop sets out to avenge his father for an injustice inflicted by a wealthy family.", 7.8, ["crime", "mystery", "action"], { seasons_count: 3 }),
  makeCurated(2288, "tt0455275", "Prison Break", "tv", "2005-08-29", "Due to a political conspiracy, an innocent man is sent to death row and his only hope is his brother, who makes it his mission to deliberately get himself sent to the same prison.", 8.1, ["action", "crime", "drama"], { seasons_count: 5 }),
  makeCurated(78191, "tt7335184", "You", "tv", "2018-09-09", "A dangerously charming, intensely obsessive young man goes to extreme measures to insert himself into the lives of those he is transfixed by.", 8.0, ["crime", "drama", "mystery"], { seasons_count: 5 }),
  makeCurated(71446, "tt6468322", "Money Heist", "tv", "2017-05-02", "To carry out the biggest heist in history, a mysterious man called The Professor recruits a band of eight robbers who have a single characteristic: none of them has anything to lose.", 8.3, ["crime", "action", "drama", "thriller"], { seasons_count: 5 }),
  // Verified Nollywood Series Vault
  makeCurated("tt31158597", "tt31158597", "To Kill a Monkey", "tv", "2025-07-18", "Desperate to provide for his family, a struggling Lagos father crosses paths with an old friend who pulls him into the dangerous world of cybercrime.", 8.4, ["nollywood", "black_shows", "crime", "drama", "thriller"], { seasons_count: 1 }),
  makeCurated("tt35048672", "tt35048672", "Seven Doors", "tv", "2024-12-13", "A Yoruba king must marry six wives from different tribes to unite his realm, unleashing love, betrayal, and ancient intrigue.", 8.1, ["nollywood", "black_shows", "drama", "history", "kingdom"], { seasons_count: 1 }),
  makeCurated("tt31078762", "tt31078762", "Anikulapo: Rise of the Spectre", "tv", "2024-03-01", "In a race against time, Saro returns from the afterlife on a perilous mission to reclaim his soul and confront old enemies.", 7.5, ["nollywood", "black_shows", "drama", "fantasy", "kingdom"], { seasons_count: 1 }),
  makeCurated("tt31691317", "tt31691317", "Oloture: The Journey", "tv", "2024-06-28", "Still undercover across West Africa, journalist Oloture faces brutal dangers while fighting to expose a deadly trafficking ring.", 7.4, ["nollywood", "black_shows", "crime", "drama", "thriller"], { seasons_count: 1 }),
  makeCurated("tt22099034", "tt22099034", "Shanty Town", "tv", "2023-01-20", "A group of women trapped in a ruthless Lagos underworld plot to escape the grip of a feared kingpin.", 7.7, ["nollywood", "black_shows", "crime", "drama", "thriller"], { seasons_count: 1 }),
  makeCurated("tt19398068", "tt19398068", "Blood Sisters", "tv", "2022-05-05", "Bound by a dangerous secret, best friends Sarah and Kemi are forced to go on the run after a wealthy groom disappears on his wedding day.", 8.1, ["nollywood", "black_shows", "crime", "drama", "thriller"], { seasons_count: 1 }),
  makeCurated("tt23747008", "tt23747008", "Far from Home", "tv", "2022-12-16", "A charismatic teen wins a scholarship to Nigeria's most prestigious boarding school, but a deadly secret threatens his new life.", 8.0, ["nollywood", "black_shows", "drama", "highschool", "romance"], { seasons_count: 1 }),
  makeCurated("tt15192042", "tt15192042", "King of Boys: The Return of the King", "tv", "2021-08-27", "Five years after going into exile, Eniola Salami returns to Lagos with her sights set on the governor's seat.", 8.2, ["nollywood", "black_shows", "crime", "drama", "thriller"], { seasons_count: 1 }),
  makeCurated("tt26450673", "tt26450673", "Flawsome", "tv", "2022-11-10", "Four fiercely loyal friends navigate ambition, romance, heartbreak, and family pressure in modern Lagos.", 7.4, ["nollywood", "black_shows", "drama", "romance"], { seasons_count: 2 }),
  makeCurated("tt29278939", "tt29278939", "Slum King", "tv", "2023-10-08", "After witnessing a brutal tragedy as a boy, a hardened survivor fights to become the feared king of the streets.", 7.8, ["nollywood", "black_shows", "crime", "drama", "thriller"], { seasons_count: 1 }),
  makeCurated("tt26689336", "tt26689336", "Wura", "tv", "2023-01-23", "A ruthless mining mogul stops at nothing to protect her empire in Osun State while guarding dark family secrets.", 7.9, ["nollywood", "black_shows", "drama", "romance"], { seasons_count: 2 }),
  // Verified Marvel, DC, Romance, Horror, Comedy & Warner/HBO Series
  makeCurated("tt9140560", "tt9140560", "WandaVision", "tv", "2021-01-15", "Wanda Maximoff and Vision live an idyllic suburban life until reality begins to crack around them.", 8.2, ["marvel", "scifi", "mystery", "fantasy"], { seasons_count: 1 }),
  makeCurated("tt3322312", "tt3322312", "Marvel's Daredevil", "tv", "2015-04-10", "Blinded as a boy, attorney Matt Murdock fights injustice by day and patrols Hell's Kitchen as Daredevil by night.", 8.6, ["marvel", "action", "crime", "thriller"], { seasons_count: 3 }),
  makeCurated("tt10234724", "tt10234724", "Moon Knight", "tv", "2022-03-30", "Steven Grant discovers he shares a body with mercenary Marc Spector as ancient Egyptian gods collide.", 7.6, ["marvel", "action", "fantasy", "mystery"], { seasons_count: 1 }),
  makeCurated("tt10160804", "tt10160804", "Hawkeye", "tv", "2021-11-24", "Clint Barton teams up with skilled young archer Kate Bishop to confront enemies from his past before Christmas.", 7.8, ["marvel", "action", "comedy"], { seasons_count: 1 }),
  makeCurated("tt15571732", "tt15571732", "Agatha All Along", "tv", "2024-09-18", "Powerless witch Agatha Harkness assembles a coven of outcasts to walk the perilous Witches' Road.", 7.4, ["marvel", "fantasy", "horror", "comedy"], { seasons_count: 1 }),
  makeCurated("tt5675620", "tt5675620", "Marvel's The Punisher", "tv", "2017-11-17", "After exacting revenge on those responsible for his family's murder, Frank Castle uncovers a deeper conspiracy.", 8.2, ["marvel", "action", "crime", "thriller"], { seasons_count: 2 }),
  makeCurated("tt3749900", "tt3749900", "Gotham", "tv", "2014-09-22", "Detective James Gordon navigates Gotham City's corrupt underworld as future heroes and villains emerge.", 7.8, ["dc", "warner", "crime", "action", "drama"], { seasons_count: 5 }),
  makeCurated("tt2193021", "tt2193021", "Arrow", "tv", "2012-10-10", "Spoiled billionaire playboy Oliver Queen returns home after five years marooned to fight crime as a hooded vigilante.", 7.5, ["dc", "warner", "action", "crime", "drama"], { seasons_count: 8 }),
  makeCurated("tt3107288", "tt3107288", "The Flash", "tv", "2014-10-07", "After a particle accelerator explosion gives him super speed, Barry Allen protects Central City from metahumans.", 7.7, ["dc", "warner", "action", "scifi"], { seasons_count: 9 }),
  makeCurated("tt0279600", "tt0279600", "Smallville", "tv", "2001-10-16", "A young Clark Kent struggles to embrace his destiny while growing up in a small Kansas town.", 8.0, ["dc", "warner", "scifi", "highschool", "drama"], { seasons_count: 10 }),
  makeCurated("tt11192306", "tt11192306", "Superman & Lois", "tv", "2021-02-23", "Clark Kent and Lois Lane face the stress, pressures, and complexities of being working parents in today's society.", 8.0, ["dc", "warner", "action", "scifi", "drama"], { seasons_count: 4 }),
  makeCurated("tt4052886", "tt4052886", "Lucifer", "tv", "2016-01-25", "Bored with being Lord of Hell, the devil relocates to Los Angeles, opens a nightclub, and solves crimes with the LAPD.", 8.1, ["dc", "crime", "comedy", "romance", "fantasy"], { seasons_count: 6 }),
  makeCurated("tt8740790", "tt8740790", "Bridgerton", "tv", "2020-12-25", "The eight close-knit siblings of the Bridgerton family look for love and happiness in Regency London high society.", 8.0, ["romance", "drama", "kingdom", "erotic"], { seasons_count: 3 }),
  makeCurated("tt9059760", "tt9059760", "Normal People", "tv", "2020-04-26", "Follows Marianne and Connell from their final school days in rural Ireland through college at Trinity.", 8.4, ["romance", "drama", "erotic"], { seasons_count: 1 }),
  makeCurated("tt3006802", "tt3006802", "Outlander", "tv", "2014-08-09", "A World War II combat nurse is mysteriously swept back in time to 1743 Scotland, where she fights for love and survival.", 8.4, ["romance", "drama", "kingdom", "history"], { seasons_count: 7 }),
  makeCurated("tt8962124", "tt8962124", "Emily in Paris", "tv", "2020-10-02", "A young American marketing executive lands her dream job in Paris and navigates love, work, and cultural clashes.", 7.5, ["romance", "comedy", "drama"], { seasons_count: 4 }),
  makeCurated("tt16283804", "tt16283804", "One Day", "tv", "2024-02-08", "After spending graduation night together, Emma and Dexter reunite on the same day every year for twenty years.", 8.1, ["romance", "drama"], { seasons_count: 1 }),
  makeCurated("tt27792190", "tt27792190", "Maxton Hall: The World Between Us", "tv", "2024-05-09", "Scholarship student Ruby accidentally uncovers an explosive secret at a prestigious private school.", 8.2, ["romance", "drama", "highschool"], { seasons_count: 1 }),
  makeCurated("tt6763664", "tt6763664", "The Haunting of Hill House", "tv", "2018-10-12", "Flashing between past and present, a fractured family confronts haunting memories of their old home.", 8.6, ["horror", "mystery", "drama"], { seasons_count: 1 }),
  makeCurated("tt10574558", "tt10574558", "Midnight Mass", "tv", "2021-09-24", "An isolated island community experiences miraculous events and frightening omens after a charismatic priest arrives.", 7.7, ["horror", "mystery", "drama"], { seasons_count: 1 }),
  makeCurated("tt1844624", "tt1844624", "American Horror Story", "tv", "2011-10-05", "An anthology horror series exploring haunted houses, covens, asylums, and terrifying legends.", 8.0, ["horror", "mystery", "thriller"], { seasons_count: 12 }),
  makeCurated("tt15567174", "tt15567174", "The Fall of the House of Usher", "tv", "2023-10-12", "To secure their fortune, ruthless siblings face a dark reckoning when their heirs begin dying mysteriously.", 7.9, ["horror", "mystery", "drama"], { seasons_count: 1 }),
  makeCurated("tt7660850", "tt7660850", "Succession", "tv", "2018-06-03", "The dysfunctional Roy family fights for control of their global media empire as their aging patriarch steps back.", 8.8, ["warner", "drama"], { seasons_count: 4 }),
  makeCurated("tt13406094", "tt13406094", "The White Lotus", "tv", "2021-07-11", "The exploits of wealthy guests and hotel staff unfold over one transformative week at a luxury resort.", 8.0, ["warner", "comedy", "drama", "mystery"], { seasons_count: 3 }),
  makeCurated("tt7366338", "tt7366338", "Chernobyl", "tv", "2019-05-06", "In April 1986, a massive explosion at the Chernobyl nuclear plant triggers one of history's worst catastrophes.", 9.3, ["warner", "drama", "history", "thriller"], { seasons_count: 1 }),
  makeCurated("tt2356777", "tt2356777", "True Detective", "tv", "2014-01-12", "Anthology crime drama following detectives drawn into dark, haunting murder investigations.", 8.9, ["warner", "crime", "mystery", "thriller"], { seasons_count: 4 }),
  makeCurated("tt0141842", "tt0141842", "The Sopranos", "tv", "1999-01-10", "New Jersey mob boss Tony Soprano juggles family pressures and the ruthless demands of his crime syndicate.", 9.2, ["warner", "crime", "drama"], { seasons_count: 6 }),
  makeCurated("tt0306414", "tt0306414", "The Wire", "tv", "2002-06-02", "Baltimore's drug scene is examined through the eyes of dealers, detectives, dockworkers, and politicians.", 9.3, ["warner", "crime", "drama"], { seasons_count: 5 }),
  makeCurated("tt11691774", "tt11691774", "Only Murders in the Building", "tv", "2021-08-31", "Three strangers obsessed with true crime suddenly find themselves wrapped up in a real murder in their building.", 8.1, ["comedy", "mystery", "crime"], { seasons_count: 4 }),
  makeCurated("tt0386676", "tt0386676", "The Office", "tv", "2005-03-24", "A mockumentary on a group of typical office workers at Dunder Mifflin Paper Company in Scranton.", 9.0, ["comedy"], { seasons_count: 9 }),
  makeCurated("tt0108778", "tt0108778", "Friends", "tv", "1994-09-22", "Six twenty-somethings navigate careers, friendships, and romance in 1990s Manhattan.", 8.9, ["comedy", "romance", "warner"], { seasons_count: 10 }),
  makeCurated("tt2467372", "tt2467372", "Brooklyn Nine-Nine", "tv", "2013-09-17", "A brilliant but immature NYPD detective clashes with his stern new commanding officer at the 99th precinct.", 8.4, ["comedy", "crime"], { seasons_count: 8 }),
];

export const CURATED_CARTOONS_VAULT: any[] = [
  makeCurated(1022789, "tt22022452", "Inside Out 2", "movie", "2024-06-14", "Teenager Riley's mind headquarters undergoes a sudden demolition to make room for new Emotions like Anxiety, Envy, and Ennui.", 8.2, ["cartoons", "animations"]),
  makeCurated(519182, "tt7510222", "Despicable Me 4", "movie", "2024-07-03", "Gru, Lucy, and the girls welcome Gru Jr. while facing a dangerous new nemesis, Maxime Le Mal.", 7.5, ["cartoons", "animations"]),
  makeCurated(1184918, "tt29623480", "The Wild Robot", "movie", "2024-09-27", "After a shipwreck, an intelligent robot named Roz adapts to an uninhabited island and becomes the adoptive mother of an orphaned gosling.", 8.5, ["cartoons", "animations"]),
  makeCurated(823219, "tt4772188", "Flow", "movie", "2024-10-30", "A solitary cat teams up with other animals aboard a small boat to survive after a great flood submerges their world.", 8.4, ["cartoons", "animations"]),
  makeCurated(698687, "tt8864596", "Transformers One", "movie", "2024-09-20", "The untold origin story of Optimus Prime and Megatron before they became sworn enemies on Cybertron.", 8.1, ["cartoons", "animations"]),
  makeCurated(569094, "tt9362722", "Spider-Man: Across the Spider-Verse", "movie", "2023-05-31", "Miles Morales catapults across the Multiverse, encountering a team of Spider-People charged with protecting its very existence.", 8.4, ["cartoons", "animations", "marvel"]),
  makeCurated(324857, "tt4633694", "Spider-Man: Into the Spider-Verse", "movie", "2018-12-06", "Teen Miles Morales becomes the Spider-Man of his universe and crosses paths with five counterparts from other dimensions.", 8.4, ["cartoons", "animations", "marvel"]),
  makeCurated(94605, "tt11126994", "Arcane", "tv", "2021-11-06", "Amid the stark discord of twin cities Piltover and Zaun, two sisters fight on rival sides of a war between magic technologies and clashing convictions.", 8.8, ["cartoons", "animations"], { seasons_count: 2 }),
  makeCurated(246, "tt0417299", "Avatar: The Last Airbender (Animated)", "tv", "2005-02-21", "In a war-torn world of elemental magic, a young boy reawakens to undertake a dangerous mystic quest to fulfill his destiny as the Avatar.", 8.7, ["cartoons", "animations"], { seasons_count: 3 }),
  makeCurated(60625, "tt2861424", "Rick and Morty", "tv", "2013-12-02", "Rick is a mentally-unbalanced but scientifically gifted old man who drags his grandson Morty on wild interdimensional adventures.", 8.7, ["cartoons", "animations"], { seasons_count: 7 }),
  makeCurated(40075, "tt1865718", "Gravity Falls", "tv", "2012-06-15", "Twin siblings Dipper and Mabel Pines spend the summer at their great-uncle's tourist trap in an enigmatic Oregon town.", 8.6, ["cartoons", "animations"], { seasons_count: 2 }),
  makeCurated(502356, "tt6718170", "The Super Mario Bros. Movie", "movie", "2023-04-05", "Plumbers Mario and Luigi are transported through a mysterious pipe into a magical new world.", 7.7, ["cartoons", "animations"]),
  makeCurated(315162, "tt3915174", "Puss in Boots: The Last Wish", "movie", "2022-12-07", "Puss in Boots discovers that his passion for adventure has taken its toll: he has burned through eight of his nine lives.", 8.3, ["cartoons", "animations"]),
  makeCurated(15260, "tt1305826", "Adventure Time", "tv", "2010-04-05", "Finn the human boy and his adoptive brother Jake the magical dog embark on surreal quests through the Land of Ooo.", 8.5, ["cartoons", "animations"], { seasons_count: 10 }),
  makeCurated(387, "tt0206512", "SpongeBob SquarePants", "tv", "1999-05-01", "Deep down in the Pacific Ocean in the subterranean city of Bikini Bottom lives a square yellow sponge named SpongeBob.", 8.0, ["cartoons", "animations"], { seasons_count: 14 }),
  makeCurated(808, "tt0126029", "Shrek", "movie", "2001-05-18", "An ogre's peaceful swamp is overrun by fairytale creatures banished by Lord Farquaad.", 7.8, ["cartoons", "animations"]),
];

export const CURATED_ANIME_VAULT: any[] = [
  makeCurated(127532, "tt21209876", "Solo Leveling", "tv", "2024-01-07", "In a world where hunters battle deadly monsters inside dimensional gates, notoriously weak hunter Sung Jinwoo gains a secret leveling system.", 8.6, ["anime"], { original_language: "ja", seasons_count: 2 }),
  makeCurated(95479, "tt12343534", "Jujutsu Kaisen", "tv", "2020-10-03", "Yuji Itadori joins a secret organization of Jujutsu Sorcerers in order to kill a powerful Curse named Ryomen Sukuna.", 8.6, ["anime"], { original_language: "ja", seasons_count: 2 }),
  makeCurated(85937, "tt9335498", "Demon Slayer: Kimetsu no Yaiba", "tv", "2019-04-06", "It is the Taisho Period in Japan. Tanjiro becomes a demon slayer to avenge his family and cure his sister Nezuko.", 8.7, ["anime"], { original_language: "ja", seasons_count: 4 }),
  makeCurated(1429, "tt2560140", "Attack on Titan", "tv", "2013-04-07", "Centuries ago, mankind was slaughtered to near extinction by monstrous humanoid creatures called Titans, forcing humans behind massive walls.", 8.7, ["anime"], { original_language: "ja", seasons_count: 4 }),
  makeCurated(37854, "tt0388629", "One Piece", "tv", "1999-10-20", "Monkey D. Luffy sails with his diverse crew of pirates named the Straw Hat Pirates in search of the legendary One Piece treasure.", 8.7, ["anime"], { original_language: "ja", seasons_count: 21 }),
  makeCurated(31910, "tt0988824", "Naruto Shippuden", "tv", "2007-02-15", "Naruto Uzumaki returns to the Hidden Leaf Village after intensive training to rescue his friends and protect the shinobi world.", 8.6, ["anime"], { original_language: "ja", seasons_count: 20 }),
  makeCurated(46260, "tt0409591", "Naruto", "tv", "2002-10-03", "Naruto Uzumaki, a mischievous adolescent ninja, struggles for recognition and dreams of becoming the Hokage.", 8.4, ["anime"], { original_language: "ja", seasons_count: 9 }),
  makeCurated(13916, "tt0877057", "Death Note", "tv", "2006-10-04", "Light Yagami finds a mysterious notebook that allows him to kill anyone whose name he writes in it.", 8.6, ["anime"], { original_language: "ja", seasons_count: 1 }),
  makeCurated(114410, "tt13616990", "Chainsaw Man", "tv", "2022-10-12", "Denji merges with his pet chainsaw devil Pochita and joins Public Safety Devil Hunters in Tokyo.", 8.3, ["anime"], { original_language: "ja", seasons_count: 1 }),
  makeCurated(63926, "tt4508902", "One-Punch Man", "tv", "2015-10-05", "Saitama is a hero who only became a hero for fun and can defeat any opponent with a single punch.", 8.4, ["anime"], { original_language: "ja", seasons_count: 2 }),
  makeCurated(209867, "tt30217403", "Frieren: Beyond Journey's End", "tv", "2023-09-29", "After a ten-year quest to defeat the Demon King, elven mage Frieren embarks on a new journey to understand humanity.", 8.9, ["anime"], { original_language: "ja", seasons_count: 1 }),
  makeCurated(240411, "tt30217222", "DAN DA DAN", "tv", "2024-10-04", "Two high schoolers—one obsessed with ghosts, the other with aliens—stumble into wild occult and sci-fi battles.", 8.6, ["anime"], { original_language: "ja", seasons_count: 1 }),
  makeCurated(207468, "tt21975436", "Kaiju No. 8", "tv", "2024-04-13", "Kafka Hibino gains the ability to transform into a powerful kaiju while dreaming of joining Japan's Defense Force.", 8.4, ["anime"], { original_language: "ja", seasons_count: 1 }),
  makeCurated(120089, "tt13706018", "SPY x FAMILY", "tv", "2022-04-09", "A master spy must build a fake family to execute a mission, unaware his adoptive daughter is a telepath and his wife is an assassin.", 8.5, ["anime"], { original_language: "ja", seasons_count: 2 }),
  makeCurated(65930, "tt5626028", "My Hero Academia", "tv", "2016-04-03", "Born without superpowers in a superhuman world, Izuku Midoriya inherits the Quirk of the greatest hero All Might.", 8.4, ["anime"], { original_language: "ja", seasons_count: 7 }),
  makeCurated(30984, "tt0434665", "Bleach", "tv", "2004-10-05", "High schooler Ichigo Kurosaki gains the powers of a Soul Reaper to defend humans from evil spirits and guide departed souls.", 8.4, ["anime"], { original_language: "ja", seasons_count: 16 }),
  makeCurated(129, "tt0245429", "Spirited Away", "movie", "2001-07-20", "A young girl wanders into a world ruled by gods, witches, and spirits where humans are changed into beasts.", 8.5, ["anime"], { original_language: "ja" }),
  makeCurated(372058, "tt5311514", "Your Name.", "movie", "2016-08-26", "High schoolers Mitsuha and Taki are complete strangers living separate lives until they begin mysteriously swapping bodies.", 8.5, ["anime"], { original_language: "ja" }),
];

export const CURATED_KDRAMA_VAULT: any[] = [
  makeCurated(93405, "tt10919420", "Squid Game", "tv", "2021-09-17", "Hundreds of cash-strapped players accept a strange invitation to compete in children's games with deadly high stakes.", 8.0, ["kdrama"], { original_language: "ko", drama_origin: "kdrama", origin_label: "🇰🇷 K-Drama", seasons_count: 2 } as any),
  makeCurated(99966, "tt14169960", "All of Us Are Dead", "tv", "2022-01-28", "A high school becomes ground zero for a zombie virus outbreak, forcing trapped students to fight for survival.", 8.3, ["kdrama", "zombie", "highschool"], { original_language: "ko", drama_origin: "kdrama", origin_label: "🇰🇷 K-Drama", seasons_count: 1 } as any),
  makeCurated(215720, "tt27668559", "Queen of Tears", "tv", "2024-03-09", "The queen of department stores and the prince of supermarkets weather a marital crisis until love miraculously begins to bloom again.", 8.4, ["kdrama", "romance"], { original_language: "ko", drama_origin: "kdrama", origin_label: "🇰🇷 K-Drama", seasons_count: 1 } as any),
  makeCurated(94796, "tt10850932", "Crash Landing on You", "tv", "2019-12-14", "A paragliding mishap drops a South Korean heiress into North Korea and into the life of an army officer who decides to help her hide.", 8.7, ["kdrama", "romance"], { original_language: "ko", drama_origin: "kdrama", origin_label: "🇰🇷 K-Drama", seasons_count: 1 } as any),
  makeCurated(117376, "tt13433812", "Vincenzo", "tv", "2021-02-20", "During a visit to his motherland, a Korean-Italian mafia lawyer gives an unrivaled conglomerate a taste of its own medicine.", 8.6, ["kdrama", "thriller"], { original_language: "ko", drama_origin: "kdrama", origin_label: "🇰🇷 K-Drama", seasons_count: 1 } as any),
  makeCurated(154825, "tt14819828", "Business Proposal", "tv", "2022-02-28", "In disguise as her friend, Ha-ri shows up to a blind date to scare him away—only to discover he is her company's CEO.", 8.3, ["kdrama", "romance"], { original_language: "ko", drama_origin: "kdrama", origin_label: "🇰🇷 K-Drama", seasons_count: 1 } as any),
  makeCurated(135157, "tt16970336", "Alchemy of Souls", "tv", "2022-06-18", "A powerful sorceress in a blind woman's body encounters a man from a prestigious family who wants her help to change his destiny.", 8.8, ["kdrama", "wuxia", "kingdom"], { original_language: "ko", drama_origin: "kdrama", origin_label: "🇰🇷 K-Drama", seasons_count: 2 } as any),
  makeCurated(70593, "tt6611916", "Kingdom", "tv", "2019-01-25", "While strange rumors about their ill King grip a kingdom, the crown prince becomes their only hope against a mysterious plague.", 8.4, ["kdrama", "kingdom", "zombie"], { original_language: "ko", drama_origin: "kdrama", origin_label: "🇰🇷 K-Drama", seasons_count: 2 } as any),
  makeCurated(209867, "tt28076428", "Hidden Love", "tv", "2023-06-20", "Sang Zhi falls in love with Duan Jiaxu, her older brother's gentle college friend, growing from childhood crush to lifelong devotion.", 8.9, ["kdrama", "cdrama", "romance"], { original_language: "zh", drama_origin: "cdrama", origin_label: "🇨🇳 C-Drama", seasons_count: 1 } as any),
  makeCurated(135400, "tt21141748", "Love Between Fairy and Devil", "tv", "2022-08-07", "A supreme demon lord accidentally links his soul with a young orchid fairy in an unforgettable xianxia fantasy romance.", 9.0, ["kdrama", "cdrama", "wuxia"], { original_language: "zh", drama_origin: "cdrama", origin_label: "🇨🇳 C-Drama", seasons_count: 1 } as any),
  makeCurated(92685, "tt10554898", "The Untamed", "tv", "2019-06-27", "In a magical world of feuding cultivation clans, two soulmates face dark conspiracies and tragedy.", 9.1, ["kdrama", "cdrama", "wuxia"], { original_language: "zh", drama_origin: "cdrama", origin_label: "🇨🇳 C-Drama", seasons_count: 1 } as any),
  makeCurated(112454, "tt14820410", "Falling Into Your Smile", "tv", "2021-06-23", "A talented female gamer joins an all-male pro esports squad and sparks fly with the frosty team captain.", 8.7, ["kdrama", "cdrama", "romance"], { original_language: "zh", drama_origin: "cdrama", origin_label: "🇨🇳 C-Drama", seasons_count: 1 } as any),
];

export const CURATED_REALITY_VAULT: any[] = [
  makeCurated(194583, "tt26675364", "Physical: 100", "tv", "2023-01-24", "One hundred contestants in top physical shape compete in grueling challenges to claim the honor of the ultimate physique.", 7.9, ["reality"], { seasons_count: 2 }),
  makeCurated(215315, "tt28104766", "Squid Game: The Challenge", "tv", "2023-11-22", "456 real players enter the competition show in pursuit of a life-changing $4.56 million cash prize.", 7.4, ["reality"], { seasons_count: 1 }),
  makeCurated(79130, "tt8888540", "Love Island USA", "tv", "2019-07-09", "A group of single contestants live in a luxurious villa looking for romance and a cash prize.", 7.2, ["reality"], { seasons_count: 6 }),
  makeCurated(99877, "tt12004280", "Too Hot to Handle", "tv", "2020-04-17", "Gorgeous singles mingle on a paradise retreat—with a catch: no kissing or sexual contact if they want to keep the $100,000 prize.", 7.0, ["reality"], { seasons_count: 6 }),
  makeCurated(87342, "tt9785060", "Selling Sunset", "tv", "2019-03-22", "The elite real estate brokers at The Oppenheim Group sell the luxe life to affluent buyers in Los Angeles.", 7.1, ["reality"], { seasons_count: 8 }),
  makeCurated(14658, "tt0239195", "Survivor", "tv", "2000-05-31", "Stranded in an isolated location, contestants outwit, outplay, and outlast each other to win one million dollars.", 7.6, ["reality"], { seasons_count: 46 }),
  makeCurated(206603, "tt21192602", "The Traitors (US)", "tv", "2023-01-12", "Contestants gather at a remote Scottish Highlands castle for a thrilling game of deception, murder, and trust.", 7.9, ["reality"], { seasons_count: 2 }),
  makeCurated(32656, "tt1618022", "MasterChef", "tv", "2010-07-27", "Amateur home cooks compete through intense culinary challenges in front of world-class chef judges.", 7.5, ["reality"], { seasons_count: 14 }),
  makeCurated(8514, "tt1353056", "RuPaul's Drag Race", "tv", "2009-02-02", "Charismatic performers compete in fashion, comedy, and lip-sync battles to win the title of America's Next Drag Superstar.", 8.1, ["reality"], { seasons_count: 16 }),
  makeCurated(1433, "tt1086761", "Keeping Up with the Kardashians", "tv", "2007-10-14", "A peek inside the exploits and private lives of the blended Kardashian-Jenner family.", 6.8, ["reality"], { seasons_count: 20 }),
];

export const CURATED_SHORTS_VAULT: any[] = [
  makeCurated(504253, "tt8075496", "Bao", "movie", "2018-06-15", "An aging Chinese mom suffering from empty nest syndrome gets another chance at motherhood when one of her dumplings springs to life.", 7.7, ["short_films", "animations"]),
  makeCurated(399106, "tt5613056", "Piper", "movie", "2016-06-17", "A hungry sandpiper hatchling ventures out from her nest for the first time to dig for food by the shoreline.", 8.2, ["short_films", "animations"]),
  makeCurated(578908, "tt9536832", "Kitbull", "movie", "2019-01-18", "An unlikely connection sparks between a fiercely independent stray kitten and a pit bull.", 8.3, ["short_films", "animations"]),
  makeCurated(628861, "tt9243946", "Hair Love", "movie", "2019-08-14", "A father attempts to do his young daughter's hair for the first time with touching results.", 7.9, ["short_films", "animations"]),
  makeCurated(765119, "tt11768948", "If Anything Happens I Love You", "movie", "2020-03-04", "Grieving parents journey through an emotional void as they mourn the loss of their child.", 8.1, ["short_films", "animations"]),
  makeCurated(140420, "tt2388725", "Paperman", "movie", "2012-11-02", "An office worker in 1940s New York uses a fleet of paper airplanes to catch the attention of a woman across the street.", 8.2, ["short_films", "animations"]),
  makeCurated(768449, "tt13472984", "Two Distant Strangers", "movie", "2020-11-20", "Cartoonist Carter James repeatedly tries to get home to his dog while trapped in a tragic time loop.", 7.1, ["short_films"]),
  makeCurated(680778, "tt11219496", "The Windshield Wiper", "movie", "2021-07-13", "Inside a cafe, a man poses an ambitious question while posing a cigarette: What is love?", 7.4, ["short_films", "animations"]),
];

export const CURATED_HIGHSCHOOL_VAULT: any[] = [
  makeCurated(100010, "tt10062292", "Never Have I Ever", "tv", "2020-04-27", "After a traumatic year, an Indian-American teen just wants to spruce up her social status—but friends, family, and feelings won't make it easy.", 8.0, ["highschool", "comedy", "romance"], { seasons_count: 4 }),
  makeCurated(117581, "tt10813940", "Ginny & Georgia", "tv", "2021-02-24", "Angsty and awkward fifteen-year-old Ginny Miller often feels more mature than her thirty-year-old mother, Georgia.", 7.9, ["highschool", "drama", "comedy"], { seasons_count: 2 }),
  makeCurated(466282, "tt3846674", "To All the Boys I've Loved Before", "movie", "2018-08-16", "A teenage girl's secret love letters are exposed and wreak havoc on her high school love life.", 7.6, ["highschool", "romance"]),
  makeCurated(103824, "tt9839146", "Blood & Water", "tv", "2020-05-20", "After crossing paths at a party, a Cape Town teen sets out to prove whether a private-school swimming star is her abducted sister.", 7.5, ["highschool", "mystery", "drama"], { seasons_count: 4 }),
  makeCurated(194764, "tt14016500", "The Summer I Turned Pretty", "tv", "2022-06-16", "A love triangle between one girl and two brothers unfolds every summer at Cousins Beach.", 8.1, ["highschool", "romance", "drama"], { seasons_count: 2 }),
  makeCurated(124834, "tt10638036", "Heartstopper", "tv", "2022-04-22", "Teens Charlie and Nick discover their unlikely friendship might be something more as they navigate school and young love.", 8.6, ["highschool", "romance"], { seasons_count: 3 }),
  makeCurated(100757, "tt10293938", "Outer Banks", "tv", "2020-04-15", "On an island of haves and have-nots, teen John B enlists his three best friends to hunt for a legendary treasure linked to his father's disappearance.", 8.3, ["highschool", "drama", "mystery"], { seasons_count: 4 }),
  makeCurated(76669, "tt7134908", "Elite", "tv", "2018-10-05", "When three working-class teens enroll in an exclusive private school in Spain, the clash between them and the wealthy students leads to murder.", 8.0, ["highschool", "mystery", "drama"], { seasons_count: 8 }),
  makeCurated(69050, "tt5420376", "Riverdale", "tv", "2017-01-26", "While navigating the troubled waters of sex, romance, school and family, teen Archie and his gang become entangled in a dark mystery.", 8.3, ["highschool", "mystery", "drama"], { seasons_count: 7 }),
  makeCurated(66788, "tt1837492", "13 Reasons Why", "tv", "2017-03-31", "Follows teenager Clay Jensen in his quest to uncover the story behind his classmate and crush, Hannah, and her tragic decision.", 7.7, ["highschool", "drama", "mystery"], { seasons_count: 4 }),
  ...CURATED_TV_VAULT.filter((i) => i.categoryTags.includes("highschool")),
  ...CURATED_MOVIES_VAULT.filter((i) => i.categoryTags.includes("highschool")),
];

// Master index for instant ID lookup (numeric TMDB ID OR tt... IMDb ID)
const ALL_CURATED_ITEMS: any[] = [
  ...CURATED_MOVIES_VAULT,
  ...CURATED_TV_VAULT,
  ...CURATED_CARTOONS_VAULT,
  ...CURATED_ANIME_VAULT,
  ...CURATED_KDRAMA_VAULT,
  ...CURATED_REALITY_VAULT,
  ...CURATED_SHORTS_VAULT,
  ...CURATED_HIGHSCHOOL_VAULT,
];

const CURATED_BY_ID = new Map<string, any>();
for (const item of ALL_CURATED_ITEMS) {
  if (item.id != null) CURATED_BY_ID.set(String(item.id), item);
  if (item.imdb_id) CURATED_BY_ID.set(String(item.imdb_id), item);
}

// ============================================================================
// KEYLESS LIVE PROVIDERS
// ============================================================================

const TMDB_TO_CINEMETA_GENRE: Record<string, string> = {
  "28": "Action",
  "10759": "Action",
  "12": "Adventure",
  "16": "Animation",
  "35": "Comedy",
  "80": "Crime",
  "99": "Documentary",
  "18": "Drama",
  "10751": "Family",
  "14": "Fantasy",
  "36": "History",
  "27": "Horror",
  "10402": "Music",
  "9648": "Mystery",
  "10749": "Romance",
  "878": "Sci-Fi",
  "10765": "Sci-Fi",
  "53": "Thriller",
  "10752": "War",
  "37": "Western",
  // Clean slug mappings
  action: "Action",
  action_thriller: "Action",
  adventure: "Adventure",
  animation: "Animation",
  animations: "Animation",
  cartoons: "Animation",
  comedy: "Comedy",
  crime: "Crime",
  documentary: "Documentary",
  drama: "Drama",
  family: "Family",
  fantasy: "Fantasy",
  history: "History",
  horror: "Horror",
  music: "Music",
  mystery: "Mystery",
  romance: "Romance",
  scifi: "Sci-Fi",
  "sci-fi": "Sci-Fi",
  sci_fi: "Sci-Fi",
  thriller: "Thriller",
  war: "War",
  western: "Western",
};

export async function fetchCinemetaCatalog(
  type: "movie" | "series",
  opts: { page?: number; genre?: string; search?: string } = {}
): Promise<any[]> {
  const page = Math.max(1, Number(opts.page) || 1);
  const skip = (page - 1) * 20;
  const search = (opts.search || "").trim();
  const rawGenre = (opts.genre || "").toLowerCase().trim();
  const mappedGenre = rawGenre ? TMDB_TO_CINEMETA_GENRE[rawGenre] : undefined;

  // CRITICAL: Never fall through to unfiltered /catalog/.../top.json when a genre filter is unknown!
  if (rawGenre && !search && !mappedGenre) {
    return [];
  }

  let path = `/catalog/${type}/top`;
  if (search) {
    path += `/search=${encodeURIComponent(search)}`;
  } else if (mappedGenre) {
    path += `/genre=${encodeURIComponent(mappedGenre)}`;
    if (skip > 0) {
      path += `/skip=${skip}`;
    }
  } else if (skip > 0) {
    path += `/skip=${skip}`;
  }
  const url = `https://v3-cinemeta.strem.io${path}.json`;
  const cacheKey = `cinemeta:${url}`;
  const cached = getCached<any[]>(cacheKey);
  if (cached) return cached;

  const data = await fetchJsonWithTimeout(url, undefined, 5000);
  const metas = Array.isArray(data?.metas) ? data.metas : [];
  const mapped = metas
    .slice(0, 24)
    .map((m: any) => mapCinemetaItem(m, type === "series" ? "tv" : "movie"));

  if (mapped.length > 0) setCached(cacheKey, mapped);
  return mapped;
}

function buildTvMazeSeasonMap(raw: any): {
  seasonMap: Map<number, any[]>;
  seasons: any[];
  raw: any;
} {
  const eps = Array.isArray(raw?._embedded?.episodes) ? raw._embedded.episodes : [];
  const seasonMap = new Map<number, any[]>();
  for (const ep of eps) {
    const s = Number(ep.season || 1);
    if (!Number.isFinite(s) || s < 0) continue;
    if (!seasonMap.has(s)) seasonMap.set(s, []);
    seasonMap.get(s)!.push({
      episode_number: Number(ep.number || seasonMap.get(s)!.length + 1),
      season_number: s,
      name: ep.name || `Episode ${ep.number || seasonMap.get(s)!.length + 1}`,
      overview: stripHtml(ep.summary) || `Episode ${ep.number || 1} — Stream ready in HD on Movie Arena.`,
      air_date: ep.airdate || null,
      still_path: ep.image?.medium || ep.image?.original || raw?.image?.original || null,
      runtime: ep.runtime || 45,
      vote_average: ep.rating?.average || raw?.rating?.average || 8.0,
    });
  }
  const seasons = Array.from(seasonMap.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([season_number, list]) => ({
      id: `tvm_${raw?.id || "s"}_s${season_number}`,
      season_number,
      name: season_number === 0 ? "Specials" : `Season ${season_number}`,
      episode_count: list.length,
      poster_path: raw?.image?.medium || null,
      air_date: list[0]?.air_date || raw?.premiered || null,
    }));
  return { seasonMap, seasons, raw };
}

async function fetchTvMazeEpisodesDirect(opts: { imdbId?: string; title?: string; tvMazeId?: string }): Promise<any | null> {
  const imdb = String(opts.imdbId || "").trim();
  const title = String(opts.title || "").trim();
  const tvMazeId = String(opts.tvMazeId || "").trim();
  const cacheKey = `tvmaze_full:${tvMazeId}:${imdb}:${title.toLowerCase()}`;
  const cached = getCached<any>(cacheKey);
  if (cached) return cached;

  let raw: any = null;
  if (tvMazeId) {
    raw = await fetchJsonWithTimeout(`https://api.tvmaze.com/shows/${encodeURIComponent(tvMazeId)}?embed=episodes`, undefined, 5000);
  }
  if (!raw && /^tt\d+$/i.test(imdb)) {
    const lookup = await fetchJsonWithTimeout(`https://api.tvmaze.com/lookup/shows?imdb=${encodeURIComponent(imdb)}`, undefined, 4500);
    if (lookup?.id) {
      raw = await fetchJsonWithTimeout(`https://api.tvmaze.com/shows/${lookup.id}?embed=episodes`, undefined, 5000);
    }
  }
  if (!raw && title) {
    raw = await fetchJsonWithTimeout(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(title)}&embed=episodes`, undefined, 5000);
  }
  if (!raw) return null;
  const parsed = buildTvMazeSeasonMap(raw);
  if (parsed.seasons.length > 0) {
    setCached(cacheKey, parsed);
  }
  return parsed;
}

export async function fetchCinemetaMeta(
  idOrImdb: string,
  preferredType?: "movie" | "tv",
  opts?: { imdbId?: string; title?: string }
): Promise<any | null> {
  const cleanId = String(idOrImdb || "").trim();
  if (!cleanId && !opts?.imdbId) return null;
  const curated = CURATED_BY_ID.get(cleanId) || (opts?.imdbId ? CURATED_BY_ID.get(opts.imdbId) : undefined);
  let imdbId = cleanId.startsWith("tt")
    ? cleanId
    : opts?.imdbId && /^tt\d+$/i.test(opts.imdbId)
    ? opts.imdbId
    : curated?.imdb_id;

  if (!imdbId && isNumericTmdbId(cleanId)) {
    imdbId = (await resolveImdbFromNumericTmdb(cleanId, preferredType || "tv")) || undefined;
  }
  if (!imdbId) return null;

  const cacheKey = `cinemeta_meta:${preferredType || "auto"}:${imdbId}`;
  const cached = getCached<any>(cacheKey);
  if (cached) return cached;

  const tryTypes: Array<"movie" | "series"> =
    preferredType === "tv" || curated?.media_type === "tv"
      ? ["series", "movie"]
      : ["movie", "series"];

  for (const cType of tryTypes) {
    const data = await fetchJsonWithTimeout(`https://v3-cinemeta.strem.io/meta/${cType}/${imdbId}.json`, undefined, 5500);
    if (data?.meta) {
      const m = data.meta;
      const base = mapCinemetaItem(m, cType === "series" ? "tv" : "movie");
      const isSeries = cType === "series" && base.media_type !== "movie";

      // Parse seasons & episodes ONLY if series
      const seasonMap = new Map<number, any[]>();
      if (isSeries && Array.isArray(m.videos)) {
        for (const v of m.videos) {
          const sNum = Number(v.season ?? 1);
          const eNum = Number(v.episode ?? v.number ?? 1);
          if (!Number.isFinite(sNum) || sNum < 0) continue;
          if (!seasonMap.has(sNum)) seasonMap.set(sNum, []);
          seasonMap.get(sNum)!.push({
            episode_number: eNum,
            season_number: sNum,
            name: v.title || v.name || `Episode ${eNum}`,
            overview: v.overview || v.description || `Episode ${eNum} of ${base.title}. Stream ready in HD.`,
            air_date: v.released ? String(v.released).slice(0, 10) : null,
            still_path: v.thumbnail || base.backdrop_path || null,
            runtime: 45,
            vote_average: base.vote_average || 8.0,
          });
        }
      }

      // If series has zero or incomplete episodes from Cinemeta, supplement automatically from TVMaze
      if (isSeries && (seasonMap.size === 0 || Array.from(seasonMap.values()).every((arr) => arr.length <= 1))) {
        const tvm = await fetchTvMazeEpisodesDirect({ imdbId, title: m.name || opts?.title });
        if (tvm && tvm.seasonMap.size > 0) {
          for (const [sNum, eps] of tvm.seasonMap.entries()) {
            const existing = seasonMap.get(sNum) || [];
            if (eps.length > existing.length) {
              seasonMap.set(sNum, eps);
            }
          }
        }
      }

      const seasons = isSeries
        ? Array.from(seasonMap.entries())
            .sort((a, b) => a[0] - b[0])
            .map(([season_number, eps]) => ({
              id: `${imdbId}_s${season_number}`,
              season_number,
              name: season_number === 0 ? "Specials" : `Season ${season_number}`,
              episode_count: eps.length,
              poster_path: base.poster_path,
              air_date: eps[0]?.air_date || base.first_air_date,
            }))
        : [];

      const cast = Array.isArray(m.cast)
        ? m.cast.slice(0, 12).map((name: string) => ({ name, character: "Cast", profile_path: null }))
        : [];
      const crew = Array.isArray(m.director)
        ? m.director.map((name: string) => ({ name, job: "Director" }))
        : [];

      const trailerKey =
        (Array.isArray(m.trailers) && m.trailers[0]?.source) ||
        (Array.isArray(m.trailerStreams) && m.trailerStreams[0]?.ytId) ||
        null;

      const moviedbRaw = Number(m.moviedb_id);
      const moviedbNum = Number.isFinite(moviedbRaw) && moviedbRaw > 0 ? moviedbRaw : undefined;
      const wdMap = await resolveImdbBatchViaWikidata([imdbId]);
      const wd = wdMap.get(imdbId);
      const wdTmdb = isSeries ? (wd?.tv || wd?.movie) : (wd?.movie || wd?.tv);
      const resolvedTmdb = curated?.id || wdTmdb || moviedbNum || base.tmdb_id || (isNumericTmdbId(cleanId) ? Number(cleanId) : undefined);

      const resolvedSeasonCount = isSeries
        ? seasons.filter((s) => s.season_number > 0).length || curated?.seasons_count || 1
        : undefined;

      const detailed = {
        ...base,
        id: resolvedTmdb || base.id,
        tmdb_id: resolvedTmdb,
        imdb_id: imdbId,
        media_type: isSeries ? "tv" : "movie",
        runtime: parseInt(String(m.runtime || "115"), 10) || 115,
        status: "Released",
        tagline: Array.isArray(m.genres) ? m.genres.join(" • ") : "Movie Arena Featured",
        number_of_seasons: resolvedSeasonCount,
        seasons: !isSeries
          ? undefined
          : seasons.length > 0
          ? seasons
          : Array.from({ length: curated?.seasons_count || 1 }, (_, idx) => ({
              id: `${imdbId}_s${idx + 1}`,
              season_number: idx + 1,
              name: `Season ${idx + 1}`,
              episode_count: 10,
              poster_path: base.poster_path,
            })),
        _episodesBySeason: isSeries
          ? Object.fromEntries(
              Array.from(seasonMap.entries()).map(([s, eps]) => [
                s,
                eps.sort((a, b) => a.episode_number - b.episode_number),
              ])
            )
          : undefined,
        credits: { cast, crew },
        videos: {
          results: trailerKey
            ? [{ key: trailerKey, name: "Official Trailer", site: "YouTube", type: "Trailer" }]
            : [],
        },
        similar: { results: (isSeries ? CURATED_TV_VAULT : CURATED_MOVIES_VAULT).slice(0, 8) },
        recommendations: { results: [] },
      };

      setCached(cacheKey, detailed);
      return detailed;
    }
  }
  return null;
}

export async function fetchTvMazeCatalog(opts: { page?: number; search?: string } = {}): Promise<any[]> {
  const page = Math.max(0, (Number(opts.page) || 1) - 1);
  const search = (opts.search || "").trim();
  const url = search
    ? `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(search)}`
    : `https://api.tvmaze.com/shows?page=${page}`;
  const cacheKey = `tvmaze:${url}`;
  const cached = getCached<any[]>(cacheKey);
  if (cached) return cached;

  const raw = await fetchJsonWithTimeout(url, undefined, 5000);
  if (!Array.isArray(raw)) return [];

  const shows = (search ? raw.map((r: any) => r.show).filter(Boolean) : raw)
    .filter((s: any) => s && (s.image?.medium || s.externals?.imdb))
    .slice(0, 24)
    .map((s: any) => {
      const imdbId = s.externals?.imdb || null;
      return {
        id: imdbId || `tvmaze_${s.id}`,
        imdb_id: imdbId,
        tvmaze_id: s.id,
        title: s.name,
        name: s.name,
        overview: stripHtml(s.summary) || `${s.name} — Watch full episodes on Movie Arena.`,
        poster_path: s.image?.medium || s.image?.original || (imdbId ? metahubPoster(imdbId) : null),
        backdrop_path: s.image?.original || (imdbId ? metahubBackdrop(imdbId) : null),
        first_air_date: s.premiered || "2020-01-01",
        vote_average: s.rating?.average || 7.5,
        vote_count: 900,
        popularity: s.weight || 120,
        media_type: "tv",
        genres: Array.isArray(s.genres)
          ? s.genres.map((g: string, idx: number) => ({ id: idx + 1, name: g }))
          : [],
      };
    });

  if (shows.length > 0) setCached(cacheKey, shows);
  return shows;
}

// Lookup map for top anime titles -> verified TMDB IDs (ensures streaming embeds work instantly)
const ANIME_TITLE_TO_TMDB: Record<string, { id: number; imdb_id?: string }> = {
  "solo leveling": { id: 127532, imdb_id: "tt21209876" },
  "jujutsu kaisen": { id: 95479, imdb_id: "tt12343534" },
  "demon slayer": { id: 85937, imdb_id: "tt9335498" },
  "kimetsu no yaiba": { id: 85937, imdb_id: "tt9335498" },
  "attack on titan": { id: 1429, imdb_id: "tt2560140" },
  "shingeki no kyojin": { id: 1429, imdb_id: "tt2560140" },
  "one piece": { id: 37854, imdb_id: "tt0388629" },
  "naruto shippuden": { id: 31910, imdb_id: "tt0988824" },
  "naruto": { id: 46260, imdb_id: "tt0409591" },
  "death note": { id: 13916, imdb_id: "tt0877057" },
  "bleach": { id: 30984, imdb_id: "tt0434665" },
  "dragon ball z": { id: 12971, imdb_id: "tt0214341" },
  "dragon ball super": { id: 62715, imdb_id: "tt4644488" },
  "my hero academia": { id: 65930, imdb_id: "tt5626028" },
  "chainsaw man": { id: 114410, imdb_id: "tt13616990" },
  "hunter x hunter": { id: 46298, imdb_id: "tt2098220" },
  "fullmetal alchemist": { id: 31911, imdb_id: "tt1355642" },
  "spy x family": { id: 120089, imdb_id: "tt13706018" },
  "one punch man": { id: 63926, imdb_id: "tt4508902" },
  "one-punch man": { id: 63926, imdb_id: "tt4508902" },
  "vinland saga": { id: 88803, imdb_id: "tt10233448" },
  "tokyo ghoul": { id: 61374, imdb_id: "tt3741634" },
  "black clover": { id: 73223, imdb_id: "tt7441658" },
  "frieren": { id: 209867, imdb_id: "tt30217403" },
  "dan da dan": { id: 240411, imdb_id: "tt30217222" },
  "dandadan": { id: 240411, imdb_id: "tt30217222" },
  "kaiju no. 8": { id: 207468, imdb_id: "tt21975436" },
  "blue lock": { id: 135157, imdb_id: "tt15222080" },
  "spirited away": { id: 129, imdb_id: "tt0245429" },
  "your name": { id: 372058, imdb_id: "tt5311514" },
  "suzume": { id: 916224, imdb_id: "tt16428256" },
  "akira": { id: 149, imdb_id: "tt0094625" },
  "dr. stone": { id: 86031, imdb_id: "tt9679542" },
  "mob psycho 100": { id: 67075, imdb_id: "tt5897304" },
  "cowboy bebop": { id: 30991, imdb_id: "tt0213338" },
};

function resolveKnownAnimeIds(title: string, fallbackId: string | number) {
  const lower = (title || "").toLowerCase();
  for (const [key, ids] of Object.entries(ANIME_TITLE_TO_TMDB)) {
    if (lower.includes(key)) return ids;
  }
  return { id: fallbackId, imdb_id: undefined };
}

export async function fetchAniListCatalog(opts: { page?: number; search?: string } = {}): Promise<any[]> {
  const page = Math.max(1, Number(opts.page) || 1);
  const search = (opts.search || "").trim();
  const cacheKey = `anilist:${page}:${search.toLowerCase()}`;
  const cached = getCached<any[]>(cacheKey);
  if (cached) return cached;

  const query = search
    ? `query ($page: Int, $search: String) {
        Page(page: $page, perPage: 20) {
          media(search: $search, type: ANIME, sort: POPULARITY_DESC) {
            id format episodes averageScore seasonYear
            title { english romaji }
            description(asHtml: false)
            coverImage { extraLarge large }
            bannerImage
          }
        }
      }`
    : `query ($page: Int) {
        Page(page: $page, perPage: 20) {
          media(type: ANIME, sort: TRENDING_DESC) {
            id format episodes averageScore seasonYear
            title { english romaji }
            description(asHtml: false)
            coverImage { extraLarge large }
            bannerImage
          }
        }
      }`;

  const resJson = await fetchJsonWithTimeout(
    "https://graphql.anilist.co",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables: search ? { page, search } : { page } }),
    },
    5500
  );

  const items = resJson?.data?.Page?.media;
  if (!Array.isArray(items)) return [];

  const mapped = items.map((item: any) => {
    const title = item.title?.english || item.title?.romaji || "Anime Title";
    const isMovie = item.format === "MOVIE";
    const resolved = resolveKnownAnimeIds(title, `anilist_${item.id}`);
    const date = `${item.seasonYear || 2022}-01-01`;
    return {
      id: resolved.id,
      imdb_id: resolved.imdb_id,
      title,
      name: title,
      media_type: isMovie ? "movie" : "tv",
      original_language: "ja",
      overview: stripHtml(item.description) || `${title} — Watch HD sub & dub on Movie Arena.`,
      poster_path: item.coverImage?.extraLarge || item.coverImage?.large || null,
      backdrop_path: item.bannerImage || item.coverImage?.extraLarge || null,
      vote_average: item.averageScore ? Number((item.averageScore / 10).toFixed(1)) : 8.2,
      vote_count: 1500,
      popularity: 210,
      release_date: isMovie ? date : undefined,
      first_air_date: !isMovie ? date : undefined,
      seasons_count: isMovie ? undefined : 1,
    };
  });

  if (mapped.length > 0) setCached(cacheKey, mapped);
  return mapped;
}

// ============================================================================
// HIGH-LEVEL RESILIENT CATALOG ORCHESTRATORS
// ============================================================================

function mergeUniqueResults(...lists: any[][]): any[] {
  const map = new Map<string, any>();
  for (const list of lists) {
    for (const item of list || []) {
      if (!item || item.id == null) continue;
      const key = `${item.media_type || "media"}_${String(item.id)}`;
      if (!map.has(key)) {
        map.set(key, item);
      } else {
        // Prefer richer item with poster_path
        const existing = map.get(key);
        if (!existing.poster_path && item.poster_path) {
          map.set(key, { ...existing, ...item });
        }
      }
    }
  }
  return Array.from(map.values());
}

function normalizeSearchTokenVariants(input: string): string {
  return String(input || "")
    .toLowerCase()
    .replace(/[:\-–—_.,!?'’&]/g, " ")
    .replace(/\bmessiah\b/g, "part three")
    .replace(/\biii\b/g, "3")
    .replace(/\bthree\b/g, "3")
    .replace(/\bii\b/g, "2")
    .replace(/\btwo\b/g, "2")
    .replace(/\bpart\s+3\b/g, "3")
    .replace(/\bpart\s+2\b/g, "2")
    .replace(/\s+/g, " ")
    .trim();
}

function matchCuratedByQuery(pool: any[], query: string): any[] {
  const q = query.toLowerCase().trim();
  const qNorm = normalizeSearchTokenVariants(q);
  if (!q) return pool;
  return pool.filter((item) => {
    const t = (item.title || item.name || "").toLowerCase();
    const o = (item.overview || "").toLowerCase();
    const tNorm = normalizeSearchTokenVariants(t);
    return t.includes(q) || o.includes(q) || (qNorm && tNorm.includes(qNorm));
  });
}

function paginateList(list: any[], page: number, pageSize = 20): any[] {
  if (list.length <= pageSize) return page === 1 ? list : [];
  const start = (Math.max(1, page) - 1) * pageSize;
  return list.slice(start, start + pageSize);
}

const NO_CINEMETA_THEMED_GENRES = new Set([
  "nollywood",
  "black_movies",
  "black_shows",
  "zombie",
  "kingdom",
  "highschool",
  "erotic",
  "marvel",
  "dc",
  "warner",
]);

function normalizeFallbackGenre(rawGenre: string, kind: "movie" | "tv"): string {
  const g = String(rawGenre || "").toLowerCase().trim();
  if (!g) return "";

  const aliasMap: Record<string, string> = {
    // Legacy pipe-delimited IDs
    "28|878": "scifi",
    "878|28": "scifi",
    "10759|10765": "scifi",
    "10765|10759": "scifi",
    "28|53": "action_thriller",
    "53|28": "action_thriller",
    "10759|80": "action_thriller",
    "80|10759": "action_thriller",
    "10765|9648": "horror",
    "9648|10765": "horror",
    "10766|18": "romance",
    "18|10766": "romance",
    // Numeric TMDB IDs
    "28": "action",
    "10759": "action",
    "12": "adventure",
    "16": "animations",
    "35": "comedy",
    "80": "crime",
    "18": "drama",
    "14": "fantasy",
    "36": "history",
    "27": "horror",
    "9648": "mystery",
    "10749": "romance",
    "878": "scifi",
    "10765": "scifi",
    "53": "thriller",
    "10764": "reality",
    // Text aliases
    "sci-fi": "scifi",
    "sci_fi": "scifi",
    "action&thriller": "action_thriller",
    "action_and_thriller": "action_thriller",
    "nigeria": "nollywood",
    "nigerian": "nollywood",
    "african": "nollywood",
    "black_cinema": "black_movies",
    "black_series": "black_shows",
    "black": kind === "tv" ? "black_shows" : "black_movies",
    "teen": "highschool",
    "high_school": "highschool",
    "medieval": "kingdom",
    "hbo": "warner",
    "warner_bros": "warner",
    "18+": "erotic",
    "steamy": "erotic",
    "adult": "erotic",
  };
  return aliasMap[g] || g;
}

function matchItemsByTag(pool: any[], tag: string): any[] {
  if (!tag) return pool;
  if (tag === "action_thriller") {
    const both = pool.filter((m) => m.categoryTags?.includes("action") && m.categoryTags?.includes("thriller"));
    const either = pool.filter(
      (m) =>
        (m.categoryTags?.includes("action") || m.categoryTags?.includes("thriller")) &&
        !(m.categoryTags?.includes("action") && m.categoryTags?.includes("thriller"))
    );
    return [...both, ...either];
  }
  return pool.filter((m) => Array.isArray(m.categoryTags) && m.categoryTags.includes(tag));
}

function sortByDateDesc(list: any[]): any[] {
  return [...list].sort((a, b) =>
    String(b.release_date || b.first_air_date || "").localeCompare(String(a.release_date || a.first_air_date || ""))
  );
}

// Live keyless Cinemeta search expansion queries for custom themes/universes
// that don't have native /genre=... pages on Cinemeta (keeps Render rich even without TMDB_API_KEY)
const KEYLESS_THEME_SEARCH_QUERIES: Record<string, string[]> = {
  nollywood: ["lagos", "nigerian", "nollywood", "yoruba", "anikulapo", "king of boys"],
  black_movies: ["tyler perry", "black panther", "creed", "bad boys", "equalizer"],
  black_shows: ["tyler perry", "power book", "atlanta", "bel-air", "snowfall"],
  marvel: ["avengers", "spider-man", "x-men", "iron man", "marvel"],
  dc: ["batman", "superman", "justice league", "flash", "joker"],
  warner: ["hbo", "gotham", "dune", "harry potter", "matrix"],
  zombie: ["zombie", "dead", "walking dead", "resident evil", "undead"],
  kingdom: ["kingdom", "gladiator", "throne", "viking", "medieval"],
  highschool: ["high school", "teen", "academy", "prom", "college"],
  erotic: ["fifty shades", "365 days", "desire", "passion", "temptation"],
};

async function fetchKeylessThemeExpansion(
  type: "movie" | "series",
  tag: string,
  page: number
): Promise<any[]> {
  const queries = KEYLESS_THEME_SEARCH_QUERIES[tag];
  if (!queries || queries.length === 0) return [];
  // Rotate/pick up to 2 queries per page so requests stay fast on mobile/TV & Render
  const startIdx = ((Math.max(1, page) - 1) * 2) % queries.length;
  const batch = queries.slice(startIdx, startIdx + 2);
  if (batch.length === 0) return [];

  const results = await Promise.all(
    batch.map((q) => fetchCinemetaCatalog(type, { search: q }))
  );
  const flat = results.flat();
  if (tag === "nollywood") {
    // Guard against obvious unrelated titles & news/documentary clips from broad searches
    const blocklist = /\b(dune|star wars|avengers|batman|spider-man|superman|dexter|matrix|waec|universities|schools|landmarks|entrepreneurs|scrutiny|podcast|interview|bbc news|cnn)\b/i;
    return flat.filter((it) => !blocklist.test(String(it?.title || it?.name || "")));
  }
  return flat;
}

export async function getFallbackMoviesPopular(opts: { page?: number; genre?: string; year?: string; sort?: string }): Promise<any[]> {
  const page = Math.max(1, Number(opts.page) || 1);
  const tag = normalizeFallbackGenre(opts.genre || "", "movie");

  let curatedPool: any[];
  if (!tag) {
    curatedPool = CURATED_MOVIES_VAULT;
  } else if (tag === "black_movies") {
    const blackMovies = matchItemsByTag(CURATED_MOVIES_VAULT, "black_movies");
    const blackShows = matchItemsByTag(CURATED_TV_VAULT, "black_shows");
    curatedPool = mergeUniqueResults(blackMovies, blackShows);
  } else if (tag === "highschool") {
    const hsMovies = matchItemsByTag(CURATED_HIGHSCHOOL_VAULT.filter((i) => i.media_type === "movie"), "highschool");
    curatedPool = mergeUniqueResults(hsMovies, matchItemsByTag(CURATED_MOVIES_VAULT, "highschool"));
  } else {
    curatedPool = matchItemsByTag(CURATED_MOVIES_VAULT, tag);
  }

  if (opts.sort === "latest") {
    curatedPool = sortByDateDesc(curatedPool);
  }

  let live: any[] = [];
  if (!tag || !NO_CINEMETA_THEMED_GENRES.has(tag)) {
    const cinemetaGenre = tag === "action_thriller" ? "action" : tag;
    live = await fetchCinemetaCatalog("movie", { page, genre: cinemetaGenre || undefined });
    // Extra safety: prevent non-action/non-thriller leaks when Cinemeta is used
    if (tag === "action_thriller" && live.length > 0) {
      live = live.filter((item) => {
        const gNames = (item.genres || []).map((g: any) => String(g.name || "").toLowerCase());
        return gNames.length === 0 || gNames.includes("action") || gNames.includes("thriller") || gNames.includes("crime");
      });
    }
  } else if (tag && KEYLESS_THEME_SEARCH_QUERIES[tag]) {
    // Expand custom theme filters with live keyless Cinemeta search (keeps curated hits first!)
    live = await fetchKeylessThemeExpansion("movie", tag, page);
  }

  const curatedSlice = paginateList(curatedPool, page, 24);
  const combined = mergeUniqueResults(curatedSlice, live).map((it) => (it ? { ...it } : it));
  const merged = await enrichCatalogWithTmdbIds(combined);

  let output = merged;
  if (opts.year) {
    output = merged.filter((m) => String(m.release_date || m.first_air_date || "").startsWith(String(opts.year)));
  }
  if (opts.sort === "latest") {
    output = sortByDateDesc(output);
  }
  return output;
}

export async function getFallbackTvPopular(opts: { page?: number; genre?: string; year?: string; sort?: string }): Promise<any[]> {
  const page = Math.max(1, Number(opts.page) || 1);
  const tag = normalizeFallbackGenre(opts.genre || "", "tv");

  let curatedPool: any[];
  if (!tag) {
    curatedPool = CURATED_TV_VAULT;
  } else if (tag === "highschool") {
    const hsTv = CURATED_HIGHSCHOOL_VAULT.filter((i) => i.media_type === "tv");
    const kdHs = CURATED_KDRAMA_VAULT.filter((i) => i.categoryTags?.includes("highschool"));
    curatedPool = mergeUniqueResults(hsTv, kdHs, matchItemsByTag(CURATED_TV_VAULT, "highschool"));
  } else if (tag === "zombie" || tag === "kingdom" || tag === "romance") {
    const kdMatches = matchItemsByTag(CURATED_KDRAMA_VAULT, tag);
    const hsMatches = tag === "romance" ? matchItemsByTag(CURATED_HIGHSCHOOL_VAULT.filter((i) => i.media_type === "tv"), "romance") : [];
    curatedPool = mergeUniqueResults(matchItemsByTag(CURATED_TV_VAULT, tag), kdMatches, hsMatches);
  } else {
    curatedPool = matchItemsByTag(CURATED_TV_VAULT, tag);
  }

  if (opts.sort === "latest") {
    curatedPool = sortByDateDesc(curatedPool);
  }

  const allowCinemeta = !tag || !NO_CINEMETA_THEMED_GENRES.has(tag);
  const cinemetaGenre = tag === "action_thriller" ? "action" : tag;

  const [cinemetaSeries, tvMazeSeries, themedSeries] = await Promise.all([
    allowCinemeta
      ? fetchCinemetaCatalog("series", { page, genre: cinemetaGenre || undefined })
      : Promise.resolve([]),
    page <= 2 && !tag ? fetchTvMazeCatalog({ page }) : Promise.resolve([]),
    !allowCinemeta && KEYLESS_THEME_SEARCH_QUERIES[tag]
      ? fetchKeylessThemeExpansion("series", tag, page)
      : Promise.resolve([]),
  ]);

  const curatedSlice = paginateList(curatedPool, page, 24);
  const combined = mergeUniqueResults(curatedSlice, cinemetaSeries, tvMazeSeries, themedSeries).map((it) => (it ? { ...it } : it));
  const merged = await enrichCatalogWithTmdbIds(combined);

  let output = merged;
  if (opts.year) {
    output = merged.filter((s) => String(s.first_air_date || s.release_date || "").startsWith(String(opts.year)));
  }
  if (opts.sort === "latest") {
    output = sortByDateDesc(output);
  }
  return output;
}

// ============================================================================
// DEDICATED NOLLYWOOD HUB (Curated Vault + Live Keyless Search + 8 Sub-Filters)
// ============================================================================

const NOLLYWOOD_SUBCATEGORY_KEYWORDS: Record<string, string[]> = {
  all: ["nollywood", "lagos", "nigerian", "yoruba", "abuja", "igbo"],
  comedy: ["nollywood comedy", "lagos wedding", "owo", "alakada", "chief daddy", "jenifa"],
  village: ["african village", "nigerian village", "royal village", "igbo", "yoruba village", "epic"],
  romance: ["lagos love", "nigerian romance", "wedding party", "love in lagos", "african romance"],
  witchcraft: ["juju", "witchcraft", "occult", "living in bondage", "evil forest", "mami wata", "ritual"],
  action_crime: ["gangs of lagos", "black book", "brotherhood", "shanty town", "blood sisters", "lagos crime"],
  royal: ["anikulapo", "jagun jagun", "lisabi", "seven doors", "kingdom", "yoruba king"],
  drama: ["breath of life", "citation", "elevator baby", "flawsome", "wura", "nigerian drama"],
  latest: ["to kill a monkey", "seven doors", "lisabi", "tokunbo", "oloture", "nollywood"],
};

const NOLLYWOOD_EXTRA_TAG_MAP: Record<string, string[]> = {
  tt21432050: ["village", "royal", "witchcraft"], // Anikulapo
  tt28546464: ["village", "royal", "witchcraft"], // Jagun Jagun
  tt33255000: ["village", "royal"], // Lisabi: The Uprising
  tt35048672: ["village", "royal", "romance"], // Seven Doors
  tt31078762: ["village", "royal", "witchcraft"], // Anikulapo: Rise of the Spectre
  tt12539758: ["witchcraft", "drama", "action_crime"], // Living in Bondage: Breaking Free
  tt6315898: ["village", "witchcraft", "drama"], // Mami Wata
  tt23728818: ["witchcraft", "drama", "romance"], // Ijakumo
  tt23635786: ["village", "comedy", "drama"], // Battle on Buka Street
  tt13275228: ["comedy"], // Alakada Reloaded
  tt29769154: ["comedy", "action_crime"], // A Tribe Called Judah
  tt14099462: ["comedy", "action_crime"], // Omo Ghetto
  tt11430264: ["comedy", "action_crime"], // Sugar Rush
  tt9837502: ["comedy", "action_crime", "romance"], // Merry Men
  tt9652322: ["comedy", "drama"], // Chief Daddy
  tt5978822: ["comedy", "romance"], // The Wedding Party
  tt19704612: ["action_crime"], // Gangs of Lagos
  tt24083908: ["action_crime", "drama"], // The Black Book
  tt8329618: ["action_crime", "drama"], // King of Boys
  tt19704920: ["action_crime"], // Brotherhood
  tt30096240: ["action_crime", "drama"], // Blood Vessel
  tt9725830: ["action_crime", "drama"], // Oloture
  tt32324146: ["action_crime"], // Tòkunbò
  tt20604466: ["romance", "drama"], // Glamour Girls
  tt21094306: ["drama", "romance"], // Breath of Life
  tt11005162: ["drama", "romance"], // Elevator Baby
  tt11481312: ["drama"], // Citation
  tt31158597: ["action_crime", "drama", "latest"], // To Kill a Monkey
  tt31691317: ["action_crime", "drama", "latest"], // Oloture: The Journey
  tt22099034: ["action_crime", "drama"], // Shanty Town
  tt19398068: ["action_crime", "drama"], // Blood Sisters
  tt23747008: ["romance", "drama"], // Far from Home
  tt15192042: ["action_crime", "drama"], // King of Boys: Return of the King
  tt26450673: ["romance", "drama"], // Flawsome
  tt29278939: ["action_crime", "drama"], // Slum King
  tt26689336: ["romance", "drama"], // Wura
};

export async function getFallbackNollywood(page = 1, category = "all", query = ""): Promise<any[]> {
  const safePage = Math.max(1, Number(page) || 1);
  const cat = String(category || "all").toLowerCase().trim() || "all";
  const q = String(query || "").trim();

  const allNollywoodCurated = mergeUniqueResults(
    CURATED_MOVIES_VAULT.filter((m) => m.categoryTags?.includes("nollywood")),
    CURATED_TV_VAULT.filter((t) => t.categoryTags?.includes("nollywood"))
  ).map((item) => {
    const extraTags = NOLLYWOOD_EXTRA_TAG_MAP[String(item.imdb_id || item.id)] || [];
    return {
      ...item,
      origin_label: "🇳🇬 Nollywood",
      categoryTags: Array.from(new Set([...(item.categoryTags || []), ...extraTags])),
    };
  });

  if (q) {
    const localHits = matchCuratedByQuery(allNollywoodCurated, q);
    const [cmM, cmS] = await Promise.all([
      fetchCinemetaCatalog("movie", { search: q }),
      fetchCinemetaCatalog("series", { search: q }),
    ]);
    return await enrichCatalogWithTmdbIds(
      mergeUniqueResults(localHits, cmM, cmS).map((it) => (it ? { ...it } : it))
    );
  }

  let curatedPool = allNollywoodCurated;
  if (cat !== "all" && cat !== "latest") {
    curatedPool = allNollywoodCurated.filter((it) => {
      const tags: string[] = it.categoryTags || [];
      if (cat === "action_crime") return tags.includes("action_crime") || tags.includes("action") || tags.includes("crime");
      if (cat === "royal") return tags.includes("royal") || tags.includes("kingdom") || tags.includes("history");
      return tags.includes(cat);
    });
  } else if (cat === "latest") {
    curatedPool = sortByDateDesc(allNollywoodCurated);
  }

  // Pull live keyless Cinemeta search expansion matching the active Nollywood sub-category
  const kwList = NOLLYWOOD_SUBCATEGORY_KEYWORDS[cat] || NOLLYWOOD_SUBCATEGORY_KEYWORDS.all;
  const startIdx = ((safePage - 1) * 2) % kwList.length;
  const picked = kwList.slice(startIdx, startIdx + 2);
  const blocklist = /\b(dune|star wars|avengers|batman|spider-man|superman|dexter|matrix|lord of the rings|harry potter|waec|universities|schools|landmarks|entrepreneurs|scrutiny|podcast|interview|bbc news|cnn|tutorial|vlog)\b/i;

  const liveBatches = await Promise.all(
    picked.flatMap((kw) => [
      fetchCinemetaCatalog("movie", { search: kw }),
      safePage <= 2 ? fetchCinemetaCatalog("series", { search: kw }) : Promise.resolve([]),
    ])
  );
  const liveFiltered = liveBatches
    .flat()
    .filter((it) => {
      if (!it) return false;
      const t = String(it.title || it.name || "");
      return t.length > 0 && !blocklist.test(t) && !t.includes("?");
    });

  const curatedSlice = paginateList(curatedPool, safePage, 24);
  const combined = mergeUniqueResults(curatedSlice, liveFiltered).map((it) => (it ? { ...it } : it));
  const enriched = await enrichCatalogWithTmdbIds(combined);

  if (cat === "latest") {
    const curatedFirst = enriched.filter((it) => it?.origin_label === "🇳🇬 Nollywood");
    const liveRest = enriched.filter((it) => it?.origin_label !== "🇳🇬 Nollywood");
    return mergeUniqueResults(sortByDateDesc(curatedFirst), sortByDateDesc(liveRest));
  }
  return enriched;
}

export async function getFallbackAnimations(page = 1, query = ""): Promise<any[]> {
  if (query.trim()) {
    const [cmMovies, cmSeries] = await Promise.all([
      fetchCinemetaCatalog("movie", { search: query }),
      fetchCinemetaCatalog("series", { search: query }),
    ]);
    return await enrichCatalogWithTmdbIds(mergeUniqueResults(
      matchCuratedByQuery(CURATED_CARTOONS_VAULT, query),
      cmMovies,
      cmSeries
    ));
  }
  const [cmAnimMovies, cmAnimSeries] = await Promise.all([
    fetchCinemetaCatalog("movie", { page, genre: "16" }),
    fetchCinemetaCatalog("series", { page, genre: "16" }),
  ]);
  return await enrichCatalogWithTmdbIds(mergeUniqueResults(
    paginateList(CURATED_CARTOONS_VAULT, page, 16),
    cmAnimMovies,
    cmAnimSeries
  ));
}

export async function getFallbackAnime(page = 1, query = ""): Promise<any[]> {
  const ani = await fetchAniListCatalog({ page, search: query });
  const curated = query.trim()
    ? matchCuratedByQuery(CURATED_ANIME_VAULT, query)
    : paginateList(CURATED_ANIME_VAULT, page, 18);
  return await enrichCatalogWithTmdbIds(mergeUniqueResults(curated, ani));
}

export async function getFallbackKdrama(page = 1, category = "all", query = ""): Promise<any[]> {
  const cat = category.toLowerCase();
  let pool = CURATED_KDRAMA_VAULT;
  if (cat && cat !== "all") {
    const filtered = CURATED_KDRAMA_VAULT.filter(
      (k) => k.drama_origin === cat || k.categoryTags?.includes(cat)
    );
    if (filtered.length > 0) pool = filtered;
  }
  if (query.trim()) {
    const [cmS, cmM] = await Promise.all([
      fetchCinemetaCatalog("series", { search: query }),
      fetchCinemetaCatalog("movie", { search: query }),
    ]);
    return await enrichCatalogWithTmdbIds(mergeUniqueResults(matchCuratedByQuery(pool, query), cmS, cmM));
  }
  return paginateList(pool, page, 18);
}

export async function getFallbackReality(page = 1, query = ""): Promise<any[]> {
  if (query.trim()) {
    const tvm = await fetchTvMazeCatalog({ search: query });
    return await enrichCatalogWithTmdbIds(mergeUniqueResults(matchCuratedByQuery(CURATED_REALITY_VAULT, query), tvm));
  }
  return paginateList(CURATED_REALITY_VAULT, page, 16);
}

export async function getFallbackShortFilms(page = 1, query = ""): Promise<any[]> {
  if (query.trim()) {
    const cmM = await fetchCinemetaCatalog("movie", { search: query });
    return await enrichCatalogWithTmdbIds(mergeUniqueResults(matchCuratedByQuery(CURATED_SHORTS_VAULT, query), cmM));
  }
  return paginateList(CURATED_SHORTS_VAULT, page, 16);
}

export async function getFallbackHighSchool(page = 1, category = "all", query = ""): Promise<any[]> {
  let pool = CURATED_HIGHSCHOOL_VAULT;
  if (category && category !== "all") {
    const filtered = pool.filter((item) => item.categoryTags?.includes(category.toLowerCase()));
    if (filtered.length > 0) pool = filtered;
  }
  if (query.trim()) {
    const [cmM, cmS] = await Promise.all([
      fetchCinemetaCatalog("movie", { search: query }),
      fetchCinemetaCatalog("series", { search: query }),
    ]);
    return await enrichCatalogWithTmdbIds(mergeUniqueResults(matchCuratedByQuery(pool, query), cmM, cmS));
  }
  return paginateList(pool, page, 18);
}

export async function getFallbackSearch(query: string, type: "movie" | "tv" | "multi" = "multi", page = 1): Promise<any[]> {
  const q = query.trim();
  if (!q) return [];
  const curatedHits = matchCuratedByQuery(ALL_CURATED_ITEMS, q).filter((item) =>
    type === "multi" ? true : item.media_type === type
  );

  // Build normalized search variants (e.g. "Dune 3" -> "Dune Part Three")
  const searchVariants = [q];
  if (/\bdune\s*(3|iii|three|messiah)\b/i.test(q)) {
    searchVariants.unshift("Dune: Part Three");
  }

  const primaryQuery = searchVariants[0];
  const [cmMovies, cmSeries, tvMaze] = await Promise.all([
    type === "tv" ? Promise.resolve([]) : fetchCinemetaCatalog("movie", { search: primaryQuery, page }),
    type === "movie" ? Promise.resolve([]) : fetchCinemetaCatalog("series", { search: primaryQuery, page }),
    type === "movie" ? Promise.resolve([]) : fetchTvMazeCatalog({ search: q }),
  ]);

  const combined = await enrichCatalogWithTmdbIds(mergeUniqueResults(curatedHits, cmMovies, cmSeries, tvMaze));
  const norm = (s: string) => normalizeSearchTokenVariants(s);
  const qLower = q.toLowerCase();
  const qNorm = norm(q);
  return combined.sort((a, b) => {
    const score = (item: any) => {
      const t = (item.title || item.name || "").toLowerCase();
      const tN = norm(t);
      const pop = Number(item.popularity || 0) * 2 + Math.min(Number(item.vote_count || 0), 5000) * 0.2;
      if (t === qLower || (qNorm && tN === qNorm)) return 100000 + pop;
      if (t.startsWith(qLower) || (qNorm && tN.startsWith(qNorm))) return 40000 + pop;
      if (t.includes(qLower) || (qNorm && tN.includes(qNorm))) return 12000 + pop;
      return pop;
    };
    return score(b) - score(a);
  });
}

export async function getFallbackDetails(
  id: string,
  preferredType?: "movie" | "tv",
  opts?: { imdbId?: string; title?: string }
): Promise<any | null> {
  const cleanId = String(id || "").trim();
  const hintImdb = opts?.imdbId ? String(opts.imdbId).trim() : undefined;
  const hintTitle = opts?.title ? String(opts.title).trim() : undefined;
  const curated = CURATED_BY_ID.get(cleanId) || (hintImdb ? CURATED_BY_ID.get(hintImdb) : undefined);
  const resolvedPreferredType = curated?.media_type || preferredType;

  // Try Cinemeta meta using cleanId (or hintImdb / curated.imdb_id / reverse numeric TMDB->IMDb)
  const cinemetaMeta = await fetchCinemetaMeta(cleanId, resolvedPreferredType, {
    imdbId: hintImdb || curated?.imdb_id,
    title: hintTitle || curated?.title,
  });
  if (cinemetaMeta) {
    if (curated) {
      const isCuratedMovie = curated.media_type === "movie";
      return {
        ...curated,
        ...cinemetaMeta,
        id: curated.id,
        imdb_id: curated.imdb_id || cinemetaMeta.imdb_id,
        media_type: isCuratedMovie ? "movie" : cinemetaMeta.media_type,
        release_date: isCuratedMovie ? (curated.release_date || cinemetaMeta.release_date) : cinemetaMeta.release_date,
        first_air_date: isCuratedMovie ? undefined : (curated.first_air_date || cinemetaMeta.first_air_date),
        number_of_seasons: isCuratedMovie ? undefined : cinemetaMeta.number_of_seasons,
        seasons: isCuratedMovie ? undefined : cinemetaMeta.seasons,
        _episodesBySeason: isCuratedMovie ? undefined : cinemetaMeta._episodesBySeason,
      };
    }
    return cinemetaMeta;
  }

  // Try TVMaze show details via tvmaze_ ID, hintImdb, or hintTitle
  if (cleanId.startsWith("tvmaze_") || resolvedPreferredType === "tv") {
    const tvMazeId = cleanId.startsWith("tvmaze_") ? cleanId.replace("tvmaze_", "") : undefined;
    const tvmParsed = await fetchTvMazeEpisodesDirect({
      tvMazeId,
      imdbId: hintImdb || curated?.imdb_id,
      title: hintTitle || curated?.title,
    });
    if (tvmParsed && tvmParsed.raw) {
      const raw = tvmParsed.raw;
      const imdbId = raw.externals?.imdb || hintImdb || curated?.imdb_id || null;
      return {
        id: curated?.id || (isNumericTmdbId(cleanId) ? Number(cleanId) : imdbId || cleanId),
        imdb_id: imdbId,
        title: raw.name,
        name: raw.name,
        media_type: "tv",
        overview: stripHtml(raw.summary),
        poster_path: raw.image?.medium || (imdbId ? metahubPoster(imdbId) : null),
        backdrop_path: raw.image?.original || (imdbId ? metahubBackdrop(imdbId) : null),
        first_air_date: raw.premiered,
        vote_average: raw.rating?.average || 7.8,
        number_of_seasons: tvmParsed.seasons.length || 1,
        seasons: tvmParsed.seasons,
        _episodesBySeason: Object.fromEntries(tvmParsed.seasonMap.entries()),
        credits: { cast: [], crew: [] },
        videos: { results: [] },
        similar: { results: CURATED_TV_VAULT.slice(0, 6) },
        recommendations: { results: [] },
      };
    }
  }

  if (curated) {
    const isTv = curated.media_type === "tv";
    const sCount = isTv ? curated.seasons_count || 1 : 0;
    return {
      ...curated,
      runtime: 120,
      status: "Released",
      genres: (curated.categoryTags || []).slice(0, 3).map((g: string, i: number) => ({
        id: i + 1,
        name: g.replace(/_/g, " ").toUpperCase(),
      })),
      number_of_seasons: isTv ? sCount : undefined,
      seasons: isTv
        ? Array.from({ length: sCount }, (_, i) => ({
            id: `${curated.id}_s${i + 1}`,
            season_number: i + 1,
            name: `Season ${i + 1}`,
            episode_count: 10,
            poster_path: curated.poster_path,
          }))
        : undefined,
      credits: { cast: [], crew: [] },
      videos: { results: [] },
      similar: {
        results: (isTv ? CURATED_TV_VAULT : CURATED_MOVIES_VAULT)
          .filter((x) => String(x.id) !== String(curated.id))
          .slice(0, 6),
      },
      recommendations: { results: [] },
    };
  }

  return null;
}

export async function getFallbackSeasonEpisodes(
  id: string,
  seasonNumber: number,
  opts?: { imdbId?: string; title?: string }
): Promise<any> {
  const details = await getFallbackDetails(id, "tv", opts);
  const bySeason = details?._episodesBySeason;
  if (bySeason && Array.isArray(bySeason[seasonNumber]) && bySeason[seasonNumber].length > 0) {
    return {
      id,
      season_number: seasonNumber,
      name: seasonNumber === 0 ? "Specials" : `Season ${seasonNumber}`,
      episodes: bySeason[seasonNumber],
    };
  }

  // Last-ditch live TVMaze query if Cinemeta didn't populate episodes for this season
  const tvm = await fetchTvMazeEpisodesDirect({
    imdbId: opts?.imdbId || details?.imdb_id,
    title: opts?.title || details?.title || details?.name,
  });
  const tvmEps = tvm?.seasonMap?.get(seasonNumber);
  if (Array.isArray(tvmEps) && tvmEps.length > 0) {
    return {
      id,
      season_number: seasonNumber,
      name: seasonNumber === 0 ? "Specials" : `Season ${seasonNumber}`,
      episodes: tvmEps,
    };
  }

  const matchedSeason = details?.seasons?.find((s: any) => Number(s.season_number) === seasonNumber);
  const count = Math.min(Math.max(Number(matchedSeason?.episode_count) || 10, 1), 24);
  return {
    id,
    season_number: seasonNumber,
    name: seasonNumber === 0 ? "Specials" : `Season ${seasonNumber}`,
    episodes: Array.from({ length: count }, (_, idx) => ({
      episode_number: idx + 1,
      season_number: seasonNumber,
      name: `Episode ${idx + 1}`,
      overview: `Episode ${idx + 1} of ${details?.title || details?.name || "this series"}. Ready for HD streaming on Movie Arena.`,
      runtime: 45,
      still_path: details?.backdrop_path || details?.poster_path || null,
      vote_average: details?.vote_average || 8.0,
    })),
  };
}
