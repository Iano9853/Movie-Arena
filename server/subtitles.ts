export interface SubtitleCue {
  startSec: number;
  endSec: number;
  text: string;
}

export interface SubtitleTrackOption {
  id: string;
  lang: string;
  langLabel: string;
  fileName: string;
  releaseName: string;
  url: string;
}

export interface SubtitleLookupResult {
  ok: boolean;
  imdbId: string | null;
  selectedTrack: SubtitleTrackOption | null;
  availableTracks: SubtitleTrackOption[];
  cues: SubtitleCue[];
  message?: string;
}

const LANG_LABELS: Record<string, string> = {
  eng: "English",
  en: "English",
  swa: "Kiswahili",
  sw: "Kiswahili",
  spa: "Spanish",
  es: "Spanish",
  fre: "French",
  fra: "French",
  fr: "French",
  ara: "Arabic",
  ar: "Arabic",
  por: "Portuguese",
  pt: "Portuguese",
  pob: "Portuguese (BR)",
  ger: "German",
  deu: "German",
  de: "German",
  ita: "Italian",
  it: "Italian",
  hin: "Hindi",
  hi: "Hindi",
  jpn: "Japanese",
  ja: "Japanese",
  kor: "Korean",
  ko: "Korean",
  chi: "Chinese",
  zho: "Chinese",
  zh: "Chinese",
  rus: "Russian",
  ru: "Russian",
  tur: "Turkish",
  tr: "Turkish",
  dut: "Dutch",
  nld: "Dutch",
  nl: "Dutch",
  pol: "Polish",
  pl: "Polish",
  ind: "Indonesian",
  id: "Indonesian"
};

const LANG_ALIASES: Record<string, string[]> = {
  en: ["eng", "en"],
  eng: ["eng", "en"],
  sw: ["swa", "sw"],
  swa: ["swa", "sw"],
  es: ["spa", "es"],
  spa: ["spa", "es"],
  fr: ["fre", "fra", "fr"],
  fre: ["fre", "fra", "fr"],
  fra: ["fra", "fre", "fr"],
  ar: ["ara", "ar"],
  ara: ["ara", "ar"],
  pt: ["por", "pob", "pt"],
  por: ["por", "pob", "pt"],
  de: ["ger", "deu", "de"],
  ger: ["ger", "deu", "de"],
  deu: ["deu", "ger", "de"],
  it: ["ita", "it"],
  ita: ["ita", "it"],
  hi: ["hin", "hi"],
  hin: ["hin", "hi"],
  ja: ["jpn", "ja"],
  jpn: ["jpn", "ja"],
  ko: ["kor", "ko"],
  kor: ["kor", "ko"],
  zh: ["chi", "zho", "zh"],
  chi: ["chi", "zho", "zh"]
};

const subtitleCueCache = new Map<string, { expiresAt: number; data: SubtitleLookupResult }>();

function getLangLabel(code: string): string {
  const clean = (code || "").trim().toLowerCase();
  return LANG_LABELS[clean] || clean.toUpperCase() || "Unknown";
}

function isAllowedSubtitleUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return host.endsWith(".strem.io") || host.endsWith(".opensubtitles.org") || host === "opensubtitles-v3.strem.io";
  } catch {
    return false;
  }
}

function parseTimestampToSeconds(ts: string): number {
  const clean = ts.trim().replace(",", ".");
  const parts = clean.split(":");
  if (parts.length === 3) {
    const h = parseFloat(parts[0]) || 0;
    const m = parseFloat(parts[1]) || 0;
    const s = parseFloat(parts[2]) || 0;
    return h * 3600 + m * 60 + s;
  }
  if (parts.length === 2) {
    const m = parseFloat(parts[0]) || 0;
    const s = parseFloat(parts[1]) || 0;
    return m * 60 + s;
  }
  return 0;
}

export function parseSrtOrVttCues(rawText: string): SubtitleCue[] {
  if (!rawText) return [];
  const normalized = rawText
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n");

  const blocks = normalized.split(/\n{2,}/);
  const cues: SubtitleCue[] = [];

  for (const block of blocks) {
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) continue;

    const timingIdx = lines.findIndex((l) => l.includes("-->"));
    if (timingIdx === -1) continue;

    const timingLine = lines[timingIdx];
    const [startRaw, endRawWithSettings] = timingLine.split("-->");
    if (!startRaw || !endRawWithSettings) continue;

    const endRaw = endRawWithSettings.trim().split(/\s+/)[0] || "";
    const startSec = parseTimestampToSeconds(startRaw);
    const endSec = parseTimestampToSeconds(endRaw);
    if (!Number.isFinite(startSec) || !Number.isFinite(endSec) || endSec <= startSec) continue;

    const textLines = lines
      .slice(timingIdx + 1)
      .map((l) =>
        l
          .replace(/\{\\[^}]+\}/g, "")
          .replace(/<[^>]+>/g, "")
          .trim()
      )
      .filter(Boolean);

    const text = textLines.join("\n").trim();
    if (!text) continue;

    cues.push({ startSec, endSec, text });
    if (cues.length >= 4000) break;
  }

  return cues;
}

async function resolveImdbId(params: {
  type: "movie" | "tv";
  tmdbId?: string;
  imdbId?: string;
  title?: string;
  tmdbApiKey?: string;
}): Promise<string | null> {
  const { type, tmdbId, imdbId, title, tmdbApiKey } = params;

  if (imdbId && /^tt\d+$/i.test(imdbId.trim())) {
    return imdbId.trim();
  }
  if (tmdbId && /^tt\d+$/i.test(tmdbId.trim())) {
    return tmdbId.trim();
  }

  if (tmdbId && /^\d+$/.test(tmdbId.trim()) && tmdbApiKey) {
    try {
      const endpoint =
        type === "tv"
          ? `https://api.themoviedb.org/3/tv/${tmdbId.trim()}/external_ids?api_key=${tmdbApiKey}`
          : `https://api.themoviedb.org/3/movie/${tmdbId.trim()}/external_ids?api_key=${tmdbApiKey}`;
      const res = await fetch(endpoint, { signal: AbortSignal.timeout(5000) });
      if (res.ok) {
        const data: any = await res.json();
        if (data?.imdb_id && /^tt\d+$/i.test(data.imdb_id)) {
          return String(data.imdb_id);
        }
      }
    } catch {}
  }

  const cleanTitle = (title || "").replace(/\s*\(S\d+\s*Ep\d+\)$/i, "").replace(/\s*\(\d{4}\)$/, "").trim();
  if (cleanTitle) {
    try {
      const cinemetaType = type === "tv" ? "series" : "movie";
      const res = await fetch(
        `https://v3-cinemeta.strem.io/catalog/${cinemetaType}/top/search=${encodeURIComponent(cleanTitle)}.json`,
        { signal: AbortSignal.timeout(5000) }
      );
      if (res.ok) {
        const data: any = await res.json();
        const metas: any[] = Array.isArray(data?.metas) ? data.metas : [];
        const normalizedTarget = cleanTitle.toLowerCase();
        const exact =
          metas.find((m) => String(m?.name || "").trim().toLowerCase() === normalizedTarget) ||
          metas.find((m) => String(m?.name || "").toLowerCase().includes(normalizedTarget)) ||
          metas[0];
        const candidateId = exact?.imdb_id || exact?.id;
        if (candidateId && /^tt\d+$/i.test(String(candidateId))) {
          return String(candidateId);
        }
      }
    } catch {}
  }

  return null;
}

export async function lookupTitleSubtitles(params: {
  type: "movie" | "tv";
  tmdbId?: string;
  imdbId?: string;
  title?: string;
  season?: number;
  episode?: number;
  lang?: string;
  trackUrl?: string;
  tmdbApiKey?: string;
}): Promise<SubtitleLookupResult> {
  const { type, tmdbId, imdbId: passedImdbId, title, season = 1, episode = 1, lang = "eng", trackUrl, tmdbApiKey } = params;

  const resolvedImdbId = await resolveImdbId({
    type,
    tmdbId,
    imdbId: passedImdbId,
    title,
    tmdbApiKey
  });

  if (!resolvedImdbId) {
    return {
      ok: false,
      imdbId: null,
      selectedTrack: null,
      availableTracks: [],
      cues: [],
      message: "Could not identify an IMDb subtitle match for this title. Try the CC button inside the video frame."
    };
  }

  const cacheKey = `${type}:${resolvedImdbId}:${type === "tv" ? `${season}:${episode}` : "0"}:${lang}:${trackUrl || ""}`;
  const cached = subtitleCueCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const stremPath =
    type === "tv"
      ? `series/${encodeURIComponent(resolvedImdbId)}:${Math.max(1, season)}:${Math.max(1, episode)}`
      : `movie/${encodeURIComponent(resolvedImdbId)}`;

  const listRes = await fetch(`https://opensubtitles-v3.strem.io/subtitles/${stremPath}.json`, {
    signal: AbortSignal.timeout(7000)
  });

  if (!listRes.ok) {
    return {
      ok: false,
      imdbId: resolvedImdbId,
      selectedTrack: null,
      availableTracks: [],
      cues: [],
      message: "Subtitle database is temporarily unavailable. Use the CC icon inside the video screen."
    };
  }

  const listData: any = await listRes.json();
  const rawSubs: any[] = Array.isArray(listData?.subtitles) ? listData.subtitles : [];

  if (rawSubs.length === 0) {
    return {
      ok: false,
      imdbId: resolvedImdbId,
      selectedTrack: null,
      availableTracks: [],
      cues: [],
      message: "No external subtitle tracks found for this title yet. Try the CC button inside the video frame."
    };
  }

  const seenTrackKey = new Set<string>();
  const availableTracks: SubtitleTrackOption[] = [];
  const perLangCount = new Map<string, number>();

  for (const s of rawSubs) {
    if (!s?.url || !isAllowedSubtitleUrl(String(s.url))) continue;
    const langCode = String(s.lang || "eng").toLowerCase();
    const count = perLangCount.get(langCode) || 0;
    if (count >= 3) continue; // keep top 3 releases per language to stay concise
    const dedupeKey = `${langCode}:${s.subtitleFileName || s.id}`;
    if (seenTrackKey.has(dedupeKey)) continue;
    seenTrackKey.add(dedupeKey);
    perLangCount.set(langCode, count + 1);

    availableTracks.push({
      id: String(s.id || `${langCode}-${count}`),
      lang: langCode,
      langLabel: getLangLabel(langCode),
      fileName: String(s.subtitleFileName || `${getLangLabel(langCode)} Subtitles`),
      releaseName: String(s.movieReleaseName || title || ""),
      url: String(s.url)
    });

    if (availableTracks.length >= 36) break;
  }

  const requestedLangKey = (lang || "eng").trim().toLowerCase();
  const matchAliases = LANG_ALIASES[requestedLangKey] || [requestedLangKey];

  let selectedTrack: SubtitleTrackOption | null = null;
  if (trackUrl && isAllowedSubtitleUrl(trackUrl)) {
    selectedTrack = availableTracks.find((t) => t.url === trackUrl) || {
      id: "custom",
      lang: requestedLangKey,
      langLabel: getLangLabel(requestedLangKey),
      fileName: "Selected Subtitle Track",
      releaseName: title || "",
      url: trackUrl
    };
  }

  if (!selectedTrack) {
    selectedTrack =
      availableTracks.find((t) => matchAliases.includes(t.lang)) ||
      availableTracks.find((t) => ["eng", "en"].includes(t.lang)) ||
      availableTracks[0] ||
      null;
  }

  if (!selectedTrack) {
    return {
      ok: false,
      imdbId: resolvedImdbId,
      selectedTrack: null,
      availableTracks,
      cues: [],
      message: "No downloadable subtitle track found for this language."
    };
  }

  let cues: SubtitleCue[] = [];
  try {
    const subRes = await fetch(selectedTrack.url, { signal: AbortSignal.timeout(7000) });
    if (subRes.ok) {
      const srtText = await subRes.text();
      cues = parseSrtOrVttCues(srtText);
    }
  } catch {}

  const result: SubtitleLookupResult = {
    ok: cues.length > 0,
    imdbId: resolvedImdbId,
    selectedTrack,
    availableTracks,
    cues,
    message:
      cues.length > 0
        ? undefined
        : "Subtitle file could not be parsed cleanly. Try another track or the player's built-in CC button."
  };

  if (subtitleCueCache.size >= 100) {
    const firstKey = subtitleCueCache.keys().next().value;
    if (firstKey) subtitleCueCache.delete(firstKey);
  }
  subtitleCueCache.set(cacheKey, {
    expiresAt: Date.now() + 15 * 60 * 1000,
    data: result
  });

  return result;
}
