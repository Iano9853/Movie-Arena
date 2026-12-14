export interface StreamingServerInfo {
  id: string;
  slot: number;
  label: string;
  name: string;
  badgeColor: string;
  description: string;
}

export const STREAMING_SERVERS: StreamingServerInfo[] = [
  {
    id: "vidlink",
    slot: 1,
    label: "Server 1",
    name: "VidLink PRO",
    badgeColor: "purple",
    description: "4K/1080p multi-audio & synced subtitles"
  },
  {
    id: "vidsrc_fast",
    slot: 2,
    label: "Server 2",
    name: "VidSrc Fast ⚡",
    badgeColor: "amber",
    description: "Direct ultra-low latency VidSrc stream node"
  },
  {
    id: "autoembed",
    slot: 3,
    label: "Server 3",
    name: "AutoEmbed Direct ⚡",
    badgeColor: "cyan",
    description: "Direct multi-CDN player node"
  },
  {
    id: "vidfast",
    slot: 4,
    label: "Server 4",
    name: "VidFast 4K ⚡",
    badgeColor: "emerald",
    description: "High-speed global adaptive CDN"
  },
  {
    id: "twoembed",
    slot: 5,
    label: "Server 5",
    name: "2Embed VIP",
    badgeColor: "blue",
    description: "Clean 1080p stream mirror"
  },
  {
    id: "nontongo",
    slot: 6,
    label: "Server 6",
    name: "NontonGo VIP",
    badgeColor: "pink",
    description: "Unrestricted direct embed player"
  },
  {
    id: "vidrock",
    slot: 7,
    label: "Server 7",
    name: "VidRock Cinema ⚡",
    badgeColor: "teal",
    description: "Dedicated high-bitrate cinema mirror"
  },
  {
    id: "vidsrc_to",
    slot: 8,
    label: "Server 8",
    name: "VidSrc TO ⚡",
    badgeColor: "rose",
    description: "Fast alternate stream cluster"
  },
  {
    id: "moviesapi",
    slot: 9,
    label: "Server 9",
    name: "MoviesAPI 4K ⚡",
    badgeColor: "indigo",
    description: "Ad-clean backup global cloud stream node"
  }
];

const SERVER_ALIASES: Record<string, string> = {
  server1: "vidlink",
  vidlink: "vidlink",

  server2: "vidsrc_fast",
  vidsrc_fast: "vidsrc_fast",
  vidsrc: "vidsrc_fast",
  vidsrc_sh: "vidsrc_fast",
  vidsrc_me: "vidsrc_fast",

  server3: "autoembed",
  autoembed: "autoembed",

  server4: "vidfast",
  vidfast: "vidfast",
  videasy: "vidfast",
  embed_su: "vidfast",

  server5: "twoembed",
  twoembed: "twoembed",
  "2embed": "twoembed",
  twoembed_skin: "twoembed",
  "2embed_skin": "twoembed",
  smashystream: "twoembed",
  smashy: "twoembed",
  "2embed_stream": "twoembed",
  twoembed_stream: "twoembed",

  server6: "nontongo",
  nontongo: "nontongo",

  server7: "vidrock",
  vidrock: "vidrock",

  server8: "vidsrc_to",
  vidsrc_to: "vidsrc_to",
  vidsrc_su: "vidsrc_to",
  vidsrc_rip: "vidsrc_to",
  embed_123: "vidsrc_to",
  "123embed": "vidsrc_to",

  server9: "moviesapi",
  moviesapi: "moviesapi",
  vidnest: "moviesapi",
  vidsrc_pm: "moviesapi",
  vidsrc_net: "moviesapi",
  vidsrc_xyz: "moviesapi",
  vidsrc_in: "moviesapi",
  vidsrc_io: "moviesapi",
  vidsrc_cc: "moviesapi",
  vidbinge: "moviesapi",
  anyembed: "moviesapi",
  superembed: "moviesapi",
  multiembed: "moviesapi",
  rivestream: "moviesapi"
};

export function normalizeServerId(server?: string): string {
  if (!server) return "autoembed";
  const key = server.trim().toLowerCase();
  return SERVER_ALIASES[key] || "autoembed";
}

export function getServerMeta(server?: string): StreamingServerInfo {
  const normalized = normalizeServerId(server);
  return (
    STREAMING_SERVERS.find((s) => s.id === normalized) || STREAMING_SERVERS[2]
  );
}

export function buildCanonicalEmbedUrl(
  server: string,
  type: "movie" | "tv",
  tmdbId: string | number,
  season: number = 1,
  episode: number = 1,
  startAt?: number
): string {
  const startSec = typeof startAt === "number" && startAt > 0 ? Math.floor(startAt) : 0;

  if (server === "youtube" || server === "nocookie") {
    return `https://www.youtube-nocookie.com/embed/${tmdbId}?autoplay=1&enablejsapi=1&playsinline=1&rel=0${startSec > 0 ? `&start=${startSec}` : ""}`;
  }

  const canonical = normalizeServerId(server);
  const s = Math.max(1, Number(season) || 1);
  const e = Math.max(1, Number(episode) || 1);
  const startSuffix = startSec > 0 ? `&startAt=${startSec}` : "";

  switch (canonical) {
    case "vidlink":
      return type === "movie"
        ? `https://vidlink.pro/movie/${tmdbId}?autoplay=true${startSuffix}`
        : `https://vidlink.pro/tv/${tmdbId}/${s}/${e}?autoplay=true${startSuffix}`;

    case "vidsrc_fast":
      return type === "movie"
        ? `https://vidsrc.sh/embed/movie/${tmdbId}/`
        : `https://vidsrc.sh/embed/tv/${tmdbId}/${s}/${e}/`;

    case "autoembed":
      return type === "movie"
        ? `https://player.autoembed.me/embed/movie/${tmdbId}`
        : `https://player.autoembed.me/embed/tv/${tmdbId}/${s}/${e}`;

    case "vidfast":
      return type === "movie"
        ? `https://vidfast.vc/movie/${tmdbId}?autoPlay=true${startSuffix}`
        : `https://vidfast.vc/tv/${tmdbId}/${s}/${e}?autoPlay=true${startSuffix}`;

    case "twoembed":
      return type === "movie"
        ? `https://www.2embed.cc/embed/${tmdbId}`
        : `https://www.2embed.cc/embedtv/${tmdbId}&s=${s}&e=${e}`;

    case "nontongo":
      return type === "movie"
        ? `https://www.nontongo.win/embed/movie/${tmdbId}`
        : `https://www.nontongo.win/embed/tv/${tmdbId}/${s}/${e}`;

    case "vidrock":
      return type === "movie"
        ? `https://vidrock.net/embed/movie/${tmdbId}`
        : `https://vidrock.net/embed/tv/${tmdbId}/${s}/${e}`;

    case "vidsrc_to":
      return type === "movie"
        ? `https://vidsrc.to/embed/movie/${tmdbId}`
        : `https://vidsrc.to/embed/tv/${tmdbId}/${s}/${e}`;

    case "moviesapi":
      return type === "movie"
        ? `https://bingeapi.st/embed/movie/${tmdbId}`
        : `https://bingeapi.st/embed/tv/${tmdbId}/${s}/${e}`;

    default:
      return type === "movie"
        ? `https://player.autoembed.me/embed/movie/${tmdbId}`
        : `https://player.autoembed.me/embed/tv/${tmdbId}/${s}/${e}`;
  }
}
