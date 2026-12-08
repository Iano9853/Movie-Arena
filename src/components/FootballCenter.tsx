import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import Hls from "hls.js";
import { 
  Trophy, Activity, Play, Tv, Search, Filter, Clock, Radio, 
  ChevronDown, ExternalLink, Maximize, Volume2, VolumeX, Share2, 
  RotateCcw, Check, Flame, Zap, Layers, Sparkles, Info, X,
  RefreshCw, ShieldCheck, Wifi, SlidersHorizontal, AlertCircle, Compass
} from "lucide-react";
import Modern3DDropdown, { DropdownOption } from "./Modern3DDropdown";
import WildlifeDocumentariesHub from "./WildlifeDocumentariesHub";
import { setMasterAudioGain, setDialogueClarifier, maximizeMovieVolume } from "../utils/audioBooster";
import { safeCopyText, getAppOrigin, sanitizeExternalUrl } from "../lib/safeWeb";

export interface FootballMatch {
  id: string;
  sport: "football" | "basketball" | "cricket" | "motorsport" | "tennis" | "combat" | "rugby" | "baseball" | "american_football";
  league: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
  homeScore: number;
  awayScore: number;
  minute: number;
  status: "LIVE" | "UPCOMING" | "FT";
  gameTime: string;
  stadium: string;
  tvChannel: string;
  streamUrl: string;
  isPopular?: boolean;
  servers: FootballMatchServers;
  stats?: {
    possession?: [number, number];
    shotsOnTarget?: [number, number];
    corners?: [number, number];
    fouls?: [number, number];
  };
  highlights?: string[];
}

export interface FootballMatchServers {
  paramount_aq?: string;
  golazo_aq?: string;
  vix_espaniol_aq?: string;
  dazn_aq?: string;
  eurosport1_aq?: string;
  eurosport2_aq?: string;
  foxsports_aq?: string;
  bellator_aq?: string;
  sonyliv_eng?: string;
  sonyliv_hin?: string;
  sonyliv_tam?: string;
  sonyliv_tel?: string;
  sonyliv_kan?: string;
  low?: string;
  server1?: string;
  server2?: string;
  server3?: string;
  server4?: string;
  [key: string]: string | undefined;
}

export interface SportsServerOption {
  key: string;
  label: string;
  badge: string;
  quality: string;
  desc: string;
  language: string;
}

export const SPORTS_SERVER_OPTIONS: SportsServerOption[] = [
  { key: "paramount_aq", label: "beIN XTRA HD", badge: "UEFA LIVE", quality: "1080p HD", desc: "beIN Sports XTRA · Fast Cloud Relay (UEFA & La Liga)", language: "English" },
  { key: "golazo_aq", label: "Freesports EU HD", badge: "UEFA / UCL", quality: "1080p HD", desc: "World of Freesports 24/7 European Action", language: "English" },
  { key: "bellator_aq", label: "beIN Sports 3 HD", badge: "EPL / UCL", quality: "1080p HD", desc: "beIN Sports English 3 · Live Matches", language: "English" },
  { key: "sonyliv_eng", label: "beIN Sports 1 HD", badge: "LA LIGA", quality: "1080p HD", desc: "beIN Sports English 1 · Alternate Feed", language: "English" },
  { key: "dazn_aq", label: "FTF Pro Soccer", badge: "EURO CUP", quality: "1080p HD", desc: "FTF Sports HD Live Football & Track", language: "English" },
  { key: "sonyliv_tel", label: "SportsGrid HD", badge: "SPORTS HUB", quality: "1080p HD", desc: "SportsGrid Live 24/7 Global Action Feed", language: "English" },
  { key: "eurosport1_aq", label: "Freesports EU 2", badge: "EUROPE", quality: "1080p HD", desc: "European Multi-Sport Continuous Relay", language: "English / EU" },
  { key: "eurosport2_aq", label: "TSN The Ocho HD", badge: "MULTI-SPORT", quality: "1080p HD", desc: "TSN The Ocho 24/7 Global Sports Feed", language: "English" },
  { key: "sonyliv_tam", label: "FIFA+ Live HD", badge: "FIFA", quality: "1080p HD", desc: "FIFA+ Global Football Live Network", language: "English" },
  { key: "vix_espaniol_aq", label: "beIN Español", badge: "ESPAÑOL", quality: "1080p HD", desc: "beIN Sports XTRA en Español 24/7 Broadcast", language: "Español" },
  { key: "foxsports_aq", label: "NBC Sports NOW", badge: "EPL DESK", quality: "1080p HD", desc: "Live Match Studio & Premier League Highlights", language: "English" },
  { key: "sonyliv_hin", label: "DD Sports HD", badge: "CRICKET+", quality: "1080p HD", desc: "DD Sports Live Cricket & Multi-Sport Feed", language: "English/Hindi" },
  { key: "sonyliv_kan", label: "Fox Sports Live", badge: "HIGHLIGHTS", quality: "1080p HD", desc: "Fox Sports 24/7 Live Scores & News", language: "English" },
  { key: "low", label: "Data Saver", badge: "LITE", quality: "480p LITE", desc: "Low Bandwidth Sports Relay", language: "Adaptive Lite" }
];

export const DEFAULT_SPORTS_SERVERS: FootballMatchServers = {
  paramount_aq: "https://bein-xtra-bein.amagi.tv/playlist.m3u8",
  golazo_aq: "https://mainstreammedia-worldoffreesportsintl-rakuten.amagi.tv/playlist.m3u8",
  eurosport1_aq: "https://mainstreammedia-worldoffreesportsintl-rakuten.amagi.tv/playlist.m3u8",
  eurosport2_aq: "https://d3pnbvng3bx2nj.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-rds8g35qfqrnv/TSN_The_Ocho.m3u8",
  vix_espaniol_aq: "https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8",
  dazn_aq: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8",
  foxsports_aq: "https://d4whmvwm0rdvi.cloudfront.net/10007/99993008/hls/master.m3u8?ads.xumo_channelId=99993008",
  bellator_aq: "http://27.124.71.27/beIN_Sports_3/index.m3u8",
  sonyliv_eng: "http://27.124.71.27/beIN_Sports_1/index.m3u8",
  sonyliv_hin: "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index.m3u8",
  sonyliv_tam: "https://95cedebd.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/Vml6aW9fRklGQVBsdXNFbmdsaXNoX0hMUw/playlist.m3u8",
  sonyliv_tel: "https://sportsgrid-tribal.amagi.tv/playlist.m3u8",
  sonyliv_kan: "https://skynewsau-live-premium.akamaized.net/hls/live/2105307/foxsportsnews/live_1080p.m3u8",
  low: "https://live1.acangroup.org:1929/publiclive/crtv_sport/playlist.m3u8",
  server1: "https://bein-xtra-bein.amagi.tv/playlist.m3u8",
  server2: "https://mainstreammedia-worldoffreesportsintl-rakuten.amagi.tv/playlist.m3u8",
  server3: "http://27.124.71.27/beIN_Sports_3/index.m3u8",
  server4: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8"
};

export interface SportsTvBroadcaster {
  id: string;
  name: string;
  badge: string;
  logo: string;
  group: string;
  streamUrl: string;
  resolution: string;
  servers: FootballMatchServers;
}

// Segment-verified unencrypted 24/7 Live Sports Broadcaster Channels (pure H.264 + AAC, zero MP2/HEVC/Pluto-DRM)
export const LIVE_SPORTS_BROADCASTERS: SportsTvBroadcaster[] = [
  {
    id: "broadcaster_bein_sports_xtra",
    name: "beIN SPORTS XTRA HD",
    badge: "UEFA & LA LIGA",
    logo: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=150",
    group: "beIN Sports Network",
    streamUrl: "https://bein-xtra-bein.amagi.tv/playlist.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://bein-xtra-bein.amagi.tv/playlist.m3u8",
      vix_espaniol_aq: "https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8"
    }
  },
  {
    id: "broadcaster_cbs_golazo",
    name: "World of Freesports EU HD",
    badge: "UEFA & MULTI-SPORT",
    logo: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=150",
    group: "European Sports Network",
    streamUrl: "https://mainstreammedia-worldoffreesportsintl-rakuten.amagi.tv/playlist.m3u8",
    resolution: "1080p 60FPS",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://mainstreammedia-worldoffreesportsintl-rakuten.amagi.tv/playlist.m3u8",
      golazo_aq: "https://mainstreammedia-worldoffreesportsintl-rakuten.amagi.tv/playlist.m3u8"
    }
  },
  {
    id: "broadcaster_bein_en_3",
    name: "beIN Sports English 3 HD",
    badge: "PREMIER & LA LIGA",
    logo: "https://images.unsplash.com/photo-1579952562854-3a21029f502f?auto=format&fit=crop&q=80&w=150",
    group: "beIN Sports English",
    streamUrl: "http://27.124.71.27/beIN_Sports_3/index.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "http://27.124.71.27/beIN_Sports_3/index.m3u8",
      bellator_aq: "http://27.124.71.27/beIN_Sports_3/index.m3u8"
    }
  },
  {
    id: "broadcaster_bein_usa",
    name: "beIN Sports English 1 HD",
    badge: "UEFA & EPL LIVE",
    logo: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=150",
    group: "beIN Sports English",
    streamUrl: "http://27.124.71.27/beIN_Sports_1/index.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "http://27.124.71.27/beIN_Sports_1/index.m3u8"
    }
  },
  {
    id: "broadcaster_premier_sports_1",
    name: "FTF Pro Football Live HD",
    badge: "LA LIGA & CUPS",
    logo: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=150",
    group: "European Football HD",
    streamUrl: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8",
      dazn_aq: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8"
    }
  },
  {
    id: "broadcaster_fifa_plus",
    name: "FIFA+ Global Football HD",
    badge: "FIFA MATCHES 24/7",
    logo: "https://images.unsplash.com/photo-1579952562854-3a21029f502f?auto=format&fit=crop&q=80&w=150",
    group: "FIFA+ Official Network",
    streamUrl: "https://95cedebd.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/Vml6aW9fRklGQVBsdXNFbmdsaXNoX0hMUw/playlist.m3u8",
    resolution: "1080p 60FPS",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://95cedebd.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/Vml6aW9fRklGQVBsdXNFbmdsaXNoX0hMUw/playlist.m3u8"
    }
  },
  {
    id: "broadcaster_eurosport1_live",
    name: "TSN The Ocho Sports HD",
    badge: "EUROPEAN ARENA",
    logo: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&q=80&w=150",
    group: "Global Sports Network",
    streamUrl: "https://d3pnbvng3bx2nj.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-rds8g35qfqrnv/TSN_The_Ocho.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://d3pnbvng3bx2nj.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-rds8g35qfqrnv/TSN_The_Ocho.m3u8",
      eurosport2_aq: "https://d3pnbvng3bx2nj.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-rds8g35qfqrnv/TSN_The_Ocho.m3u8"
    }
  },
  {
    id: "broadcaster_nbc_sports",
    name: "NBC Sports NOW HD",
    badge: "EPL & STUDIO DESK",
    logo: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=150",
    group: "NBC Sports Network",
    streamUrl: "https://d4whmvwm0rdvi.cloudfront.net/10007/99993008/hls/master.m3u8?ads.xumo_channelId=99993008",
    resolution: "1080p 60FPS",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://d4whmvwm0rdvi.cloudfront.net/10007/99993008/hls/master.m3u8?ads.xumo_channelId=99993008"
    }
  },
  {
    id: "broadcaster_bein_espanol",
    name: "beIN SPORTS XTRA en Español",
    badge: "EN ESPAÑOL HD",
    logo: "https://images.unsplash.com/photo-1540747737956-fd63fa261867?auto=format&fit=crop&q=80&w=150",
    group: "beIN / ViX Español",
    streamUrl: "https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8",
      vix_espaniol_aq: "https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8"
    }
  },
  {
    id: "broadcaster_fightbox_hd",
    name: "SportsGrid Live Sports HD",
    badge: "LIVE COVERAGE 24/7",
    logo: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=150",
    group: "Global Live Action",
    streamUrl: "https://sportsgrid-tribal.amagi.tv/playlist.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://sportsgrid-tribal.amagi.tv/playlist.m3u8",
      sonyliv_tel: "https://sportsgrid-tribal.amagi.tv/playlist.m3u8"
    }
  },
  {
    id: "broadcaster_dd_sports",
    name: "DD Sports Live HD (India)",
    badge: "CRICKET & SPORTS",
    logo: "https://images.unsplash.com/photo-1540747737956-fd63fa261867?auto=format&fit=crop&q=80&w=150",
    group: "India Cricket & Sports",
    streamUrl: "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index.m3u8",
      sonyliv_hin: "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index.m3u8"
    }
  },
  {
    id: "broadcaster_nba_tv",
    name: "NBA Action & Court TV HD",
    badge: "BASKETBALL LIVE",
    logo: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=150",
    group: "Basketball Network",
    streamUrl: "https://stream1.antenaplay.ro/promo/nba-meci/playlist.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://stream1.antenaplay.ro/promo/nba-meci/playlist.m3u8"
    }
  },
  {
    id: "broadcaster_espn_ocho",
    name: "TSN The Ocho Live HD",
    badge: "ALL SPORTS 24/7",
    logo: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=150",
    group: "Global Sports Network",
    streamUrl: "https://d3pnbvng3bx2nj.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-rds8g35qfqrnv/TSN_The_Ocho.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://d3pnbvng3bx2nj.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-rds8g35qfqrnv/TSN_The_Ocho.m3u8"
    }
  },
  {
    id: "broadcaster_ftf_sports",
    name: "FTF Sports HD (Soccer & Track)",
    badge: "PRO SOCCER & TRACK",
    logo: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=150",
    group: "European Soccer & Athletics",
    streamUrl: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8"
    }
  },
  {
    id: "broadcaster_fox_sports",
    name: "Fox Sports Live News HD",
    badge: "1080P SCORES",
    logo: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=150",
    group: "Fox Sports Desk",
    streamUrl: "https://skynewsau-live-premium.akamaized.net/hls/live/2105307/foxsportsnews/live_1080p.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://skynewsau-live-premium.akamaized.net/hls/live/2105307/foxsportsnews/live_1080p.m3u8",
      sonyliv_kan: "https://skynewsau-live-premium.akamaized.net/hls/live/2105307/foxsportsnews/live_1080p.m3u8"
    }
  },
  {
    id: "broadcaster_redbull_tv",
    name: "Red Bull Action Sports TV HD",
    badge: "MOTORSPORT & EXTREME",
    logo: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=150",
    group: "Motorsport & Action",
    streamUrl: "https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8",
    resolution: "1080p HD",
    servers: {
      ...DEFAULT_SPORTS_SERVERS,
      paramount_aq: "https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8"
    }
  }
];

// Initial empty array; populated live from /api/sports/scrape-live (real ESPN scoreboards only)
export const INITIAL_SPORTS_MATCHES: FootballMatch[] = [];

// 🏆 SPORT DROPDOWN OPTIONS (User's primary selection control)
export const SPORT_DROPDOWN_OPTIONS: DropdownOption[] = [
  { value: "all", label: "⚽ All Live Sports & Football", icon: "🏆", badge: "ALL", description: "All ongoing matches & live stadium feeds" },
  { value: "football", label: "⚽ Football (Premier League, UCL, La Liga)", icon: "⚽", badge: "SOCCER", description: "EPL, Champions League, El Clásico, Serie A & AFCON" },
  { value: "cricket", label: "🏏 Cricket (IPL & ICC T20)", icon: "🏏", badge: "CRICKET", description: "IPL, Test cricket, T20 World Cup & ODI series" },
  { value: "basketball", label: "🏀 Basketball (NBA & EuroLeague)", icon: "🏀", badge: "NBA", description: "NBA live games, playoffs, Finals and EuroLeague" },
  { value: "motorsport", label: "🏎️ Motorsport (Formula 1 & MotoGP)", icon: "🏎️", badge: "F1", description: "F1 Grand Prix live track feeds, qualifiers & MotoGP" },
  { value: "combat", label: "🥊 Combat Sports (UFC & Boxing)", icon: "🥊", badge: "FIGHT", description: "UFC main cards, title fights, WWE & Boxing" },
  { value: "tennis", label: "🎾 Tennis (Grand Slams & ATP)", icon: "🎾", badge: "TENNIS", description: "Wimbledon, US Open, Roland Garros & ATP 1000" },
  { value: "rugby", label: "🏉 Rugby (Six Nations)", icon: "🏉", badge: "RUGBY", description: "All Blacks, Springboks & Six Nations tournament" },
  { value: "tv_channels", label: "📺 24/7 Live Sports TV Broadcasters", icon: "📺", badge: "24/7 TV", description: "beIN Sports, FIFA+, Eurosport, NBC Sports & FightBox" }
];

interface FootballCenterProps {
  onBackToMovies?: () => void;
  initialMatchId?: string;
  onOpenWildlife?: () => void;
  isDataSaver?: boolean;
  bufferStrategy?: string;
}

export default function FootballCenter({
  onBackToMovies,
  initialMatchId,
  onOpenWildlife,
  isDataSaver = false,
  bufferStrategy = "balanced"
}: FootballCenterProps) {
  const [selectedSport, setSelectedSport] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [matches, setMatches] = useState<FootballMatch[]>(INITIAL_SPORTS_MATCHES);
  const [broadcasters] = useState<SportsTvBroadcaster[]>(LIVE_SPORTS_BROADCASTERS);
  const [activeMatch, setActiveMatch] = useState<FootballMatch | null>(null);
  const [activeBroadcaster, setActiveBroadcaster] = useState<SportsTvBroadcaster | null>(LIVE_SPORTS_BROADCASTERS[0]);

  // Match-specific commentary / highlights from YouTube
  const [matchStreams, setMatchStreams] = useState<{ id: string; title: string; channel: string; isLive: boolean; duration: string; embedUrl: string }[]>([]);
  const [isLoadingMatchStreams, setIsLoadingMatchStreams] = useState<boolean>(false);
  const [customEmbedOverride, setCustomEmbedOverride] = useState<{ title: string; url: string } | null>(null);

  // Active Stream Server mirror
  const [activeServer, setActiveServer] = useState<string>("paramount_aq");
  const [useProxy, setUseProxy] = useState<boolean>(true);
  const [streamError, setStreamError] = useState<string | null>(null);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [statusFilter, setStatusFilter] = useState<"ALL" | "LIVE" | "UPCOMING" | "CHANNELS">("ALL");
  const [leagueFilter, setLeagueFilter] = useState<"ALL" | "UEFA" | "PREMIER" | "LALIGA" | "EUROPA">("ALL");
  const [cheerNotice, setCheerNotice] = useState<string | null>(null);
  const [isCopiedLink, setIsCopiedLink] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isAutoplayMuted, setIsAutoplayMuted] = useState<boolean>(false);

  // DOM Refs
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerStageRef = useRef<HTMLDivElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const failedServersRef = useRef<Set<string>>(new Set());
  const triedProxyFlipRef = useRef<Set<string>>(new Set());

  // Fetch dynamic real fixtures from /api/sports/scrape-live
  const fetchScrapedLiveMatches = async (sportCategory = "all", query = "") => {
    setIsRefreshing(true);
    try {
      const catParam = sportCategory === "tv_channels" ? "all" : sportCategory;
      const res = await fetch(`/api/sports/scrape-live?category=${encodeURIComponent(catParam)}&search=${encodeURIComponent(query)}`);
      if (res.ok) {
        const data = await res.json();
        const incomingMatches = Array.isArray(data.matches) && data.matches.length > 0 
          ? data.matches 
          : (Array.isArray(data.results) ? data.results.filter((r: any) => !r.isTvChannel) : []);

        if (incomingMatches.length > 0) {
          const scraped: FootballMatch[] = incomingMatches.map((r: any, idx: number) => ({
            id: r.id || `scraped_${idx}_${Date.now()}`,
            sport: (r.category as any) || "football",
            league: r.league || "Live Sports Championship 🏆",
            homeTeam: r.homeTeam || "Team A",
            awayTeam: r.awayTeam || "Team B",
            homeLogo: r.homeLogo || "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=150",
            awayLogo: r.awayLogo || "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=150",
            homeScore: typeof r.homeScore === "number" ? r.homeScore : 0,
            awayScore: typeof r.awayScore === "number" ? r.awayScore : 0,
            minute: typeof r.minute === "number" ? r.minute : 0,
            status: r.status === "FT" ? "FT" : (r.status === "LIVE" ? "LIVE" : "UPCOMING"),
            gameTime: r.gameTime || (r.status === "FT" ? "Full Time" : "Scheduled"),
            stadium: r.stadium || r.tvChannel || "Official Stadium",
            tvChannel: r.tvChannel || "Official Broadcaster",
            streamUrl: r.streamUrl || r.servers?.paramount_aq || DEFAULT_SPORTS_SERVERS.paramount_aq!,
            isPopular: Boolean(r.isPopular),
            servers: {
              paramount_aq: r.servers?.paramount_aq || r.streamUrl || DEFAULT_SPORTS_SERVERS.paramount_aq,
              golazo_aq: r.servers?.golazo_aq || DEFAULT_SPORTS_SERVERS.golazo_aq,
              eurosport1_aq: r.servers?.eurosport1_aq || DEFAULT_SPORTS_SERVERS.eurosport1_aq,
              eurosport2_aq: r.servers?.eurosport2_aq || DEFAULT_SPORTS_SERVERS.eurosport2_aq,
              vix_espaniol_aq: r.servers?.vix_espaniol_aq || DEFAULT_SPORTS_SERVERS.vix_espaniol_aq,
              dazn_aq: r.servers?.dazn_aq || DEFAULT_SPORTS_SERVERS.dazn_aq,
              foxsports_aq: r.servers?.foxsports_aq || DEFAULT_SPORTS_SERVERS.foxsports_aq,
              bellator_aq: r.servers?.bellator_aq || DEFAULT_SPORTS_SERVERS.bellator_aq,
              sonyliv_eng: r.servers?.sonyliv_eng || DEFAULT_SPORTS_SERVERS.sonyliv_eng,
              sonyliv_hin: r.servers?.sonyliv_hin || DEFAULT_SPORTS_SERVERS.sonyliv_hin,
              sonyliv_tam: r.servers?.sonyliv_tam || DEFAULT_SPORTS_SERVERS.sonyliv_tam,
              sonyliv_tel: r.servers?.sonyliv_tel || DEFAULT_SPORTS_SERVERS.sonyliv_tel,
              sonyliv_kan: r.servers?.sonyliv_kan || DEFAULT_SPORTS_SERVERS.sonyliv_kan,
              low: r.servers?.low || DEFAULT_SPORTS_SERVERS.low,
              server1: r.servers?.paramount_aq || r.servers?.server1 || DEFAULT_SPORTS_SERVERS.paramount_aq,
              server2: r.servers?.golazo_aq || r.servers?.server2 || DEFAULT_SPORTS_SERVERS.golazo_aq,
              server3: r.servers?.eurosport1_aq || r.servers?.server3 || DEFAULT_SPORTS_SERVERS.eurosport1_aq,
              server4: r.servers?.sonyliv_eng || r.servers?.server4 || DEFAULT_SPORTS_SERVERS.sonyliv_eng
            }
          }));

          setMatches(scraped);

          if (initialMatchId) {
            const initFound = scraped.find(s => s.id === initialMatchId);
            if (initFound) {
              setActiveMatch(initFound);
              setActiveBroadcaster(null);
              return;
            }
          }

          setActiveMatch((current) => {
            if (!current) return null;
            return scraped.find(s => s.id === current.id) || current;
          });
        } else {
          setMatches([]);
        }
      }
    } catch (err) {
      console.warn("Live sports feed fetch failed:", err);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchScrapedLiveMatches(selectedSport, searchQuery);
  }, [selectedSport]);

  // Fetch match-specific coverage/highlights when activeMatch changes
  useEffect(() => {
    if (!activeMatch) {
      setMatchStreams([]);
      setIsLoadingMatchStreams(false);
      return;
    }
    let cancelled = false;
    setIsLoadingMatchStreams(true);
    fetch(`/api/sports/match-streams?home=${encodeURIComponent(activeMatch.homeTeam)}&away=${encodeURIComponent(activeMatch.awayTeam)}&status=${encodeURIComponent(activeMatch.status)}`)
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (!cancelled && data?.success && Array.isArray(data.streams)) {
          setMatchStreams(data.streams);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setIsLoadingMatchStreams(false);
      });
    return () => { cancelled = true; };
  }, [activeMatch?.id]);

  // Compute active stream URL from custom embed override, broadcaster, or active match
  const currentStreamUrl = useMemo(() => {
    const rawCandidate = (() => {
      if (customEmbedOverride?.url) return customEmbedOverride.url;
      const item = activeBroadcaster || activeMatch;
      if (!item) return DEFAULT_SPORTS_SERVERS.paramount_aq!;

      const srvs = item.servers as Record<string, string | undefined>;
      if (srvs) {
        if (srvs[activeServer]) return srvs[activeServer]!;
        if (activeServer === "paramount_aq" && srvs.server1) return srvs.server1;
        if (activeServer === "vix_espaniol_aq" && srvs.server2) return srvs.server2;
        if (activeServer === "dazn_aq" && srvs.server3) return srvs.server3;
        if (activeServer === "sonyliv_eng" && srvs.server4) return srvs.server4;
        if (srvs.paramount_aq) return srvs.paramount_aq;
        if (srvs.server1) return srvs.server1;
        const anyFirst = Object.values(srvs).find(Boolean);
        if (anyFirst) return anyFirst;
      }
      return item.streamUrl || DEFAULT_SPORTS_SERVERS.paramount_aq!;
    })();
    return sanitizeExternalUrl(rawCandidate) || DEFAULT_SPORTS_SERVERS.paramount_aq!;
  }, [customEmbedOverride, activeMatch, activeBroadcaster, activeServer]);

  // Determine stream type (HLS playlist vs iframe embed)
  const isEmbed = useMemo(() => {
    if (!currentStreamUrl) return false;
    if (/\.(m3u8|m3u)(\?|$)/i.test(currentStreamUrl)) return false;
    return Boolean(customEmbedOverride?.url) ||
           currentStreamUrl.includes("youtube.com") ||
           currentStreamUrl.includes("youtube-nocookie.com") ||
           currentStreamUrl.includes("youtu.be") ||
           currentStreamUrl.includes("dailymotion.com") ||
           currentStreamUrl.includes("vimeo.com") ||
           currentStreamUrl.includes("/embed/") ||
           currentStreamUrl.includes("streamapi.cc") ||
           currentStreamUrl.includes("sportsrc") ||
           currentStreamUrl.includes("scoreaxis.com");
  }, [currentStreamUrl, customEmbedOverride]);

  const isM3u8 = !isEmbed;

  // Real Hls.js stream player pipeline with automatic proxying, muted autoplay fallback & bounded failover
  useEffect(() => {
    setStreamError(null);
    setIsBuffering(false);
    setIsAutoplayMuted(false);

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    let onWaiting: (() => void) | null = null;
    let onPlaying: (() => void) | null = null;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let watchdogTimer: ReturnType<typeof setInterval> | null = null;
    let destroyed = false;
    const video = videoRef.current;

    const safeStartPlayback = () => {
      if (!video || destroyed) return;
      video.play().catch(() => {
        // Mobile & desktop browsers block unmuted autoplay without direct tap; start muted cleanly with an unmute overlay
        video.muted = true;
        setIsAutoplayMuted(true);
        video.play().catch(() => {});
      });
    };

    if (isM3u8 && video && currentStreamUrl) {
      const targetUrl = currentStreamUrl.trim();
      const mustProxyForHttps =
        typeof window !== "undefined" &&
        window.location.protocol === "https:" &&
        targetUrl.startsWith("http://");
      const finalStreamUrl = ((useProxy || mustProxyForHttps) && targetUrl.startsWith("http"))
        ? `${window.location.origin}/api/proxy-m3u8?url=${encodeURIComponent(targetUrl)}`
        : targetUrl;

      if (Hls.isSupported()) {
        let networkRetries = 0;
        let mediaRecoveries = 0;
        let lastTime = -1;
        let stuckTicks = 0;
        const lowData = isDataSaver || bufferStrategy === "data_saver" || activeServer === "low";
        const hls = new Hls({
          enableWorker: false,
          lowLatencyMode: false,
          liveSyncDurationCount: 3,
          liveMaxLatencyDurationCount: 10,
          capLevelToPlayerSize: true,
          startLevel: lowData ? 0 : -1,
          abrEwmaDefaultEstimate: lowData ? 600_000 : 1_200_000,
          maxBufferLength: lowData ? 12 : 24,
          maxMaxBufferLength: lowData ? 22 : 40,
          backBufferLength: lowData ? 10 : 45,
          maxBufferSize: (lowData ? 10 : 35) * 1000 * 1000,
          maxBufferHole: 1.0,
          nudgeOffset: 0.3,
          nudgeMaxRetry: 15,
          manifestLoadingMaxRetry: 6,
          manifestLoadingTimeOut: 15000,
          manifestLoadingRetryDelay: 800,
          levelLoadingMaxRetry: 6,
          levelLoadingTimeOut: 15000,
          levelLoadingRetryDelay: 800,
          fragLoadingMaxRetry: 6,
          fragLoadingTimeOut: 20000,
          fragLoadingRetryDelay: 700,
          appendErrorMaxRetry: 6
        });
        hls.autoLevelCapping = lowData ? 1 : -1;

        hlsRef.current = hls;
        hls.loadSource(finalStreamUrl);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setIsBuffering(false);
          safeStartPlayback();
        });

        hls.on(Hls.Events.FRAG_BUFFERED, () => {
          networkRetries = 0;
          mediaRecoveries = 0;
          stuckTicks = 0;
          setIsBuffering(false);
        });

        onWaiting = () => setIsBuffering(true);
        onPlaying = () => {
          stuckTicks = 0;
          setIsBuffering(false);
        };
        video.addEventListener("waiting", onWaiting);
        video.addEventListener("playing", onPlaying);

        // Playback progress watchdog: nudges past discontinuity buffer holes or restarts live edge load if frozen >5s
        watchdogTimer = setInterval(() => {
          if (destroyed || !video || video.paused || video.ended) return;
          const ct = video.currentTime;
          if (lastTime >= 0 && Math.abs(ct - lastTime) < 0.05) {
            stuckTicks++;
            if (stuckTicks >= 2) {
              const buffered = video.buffered;
              let nudged = false;
              for (let i = 0; i < buffered.length; i++) {
                if (buffered.start(i) > ct + 0.05 && buffered.start(i) - ct < 6) {
                  video.currentTime = buffered.start(i) + 0.15;
                  safeStartPlayback();
                  nudged = true;
                  break;
                }
              }
              if (!nudged) {
                hls.startLoad(-1);
                safeStartPlayback();
              }
              if (stuckTicks >= 5) {
                stuckTicks = 0;
                if (hls.currentLevel > 0) {
                  hls.currentLevel = 0;
                } else {
                  hls.recoverMediaError();
                }
              }
            }
          } else {
            stuckTicks = 0;
            setIsBuffering(false);
          }
          lastTime = ct;
        }, 2500);

        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (destroyed) return;

          if (!data.fatal) {
            if (
              data.details === Hls.ErrorDetails.BUFFER_STALLED_ERROR ||
              data.details === Hls.ErrorDetails.BUFFER_NUDGE_ON_STALL
            ) {
              const buffered = video.buffered;
              if (buffered.length > 0) {
                const ct = video.currentTime;
                for (let i = 0; i < buffered.length; i++) {
                  if (buffered.start(i) > ct && buffered.start(i) - ct < 6) {
                    video.currentTime = buffered.start(i) + 0.15;
                    safeStartPlayback();
                    break;
                  }
                }
              }
            }
            return;
          }

          if (data.type === Hls.ErrorTypes.NETWORK_ERROR && networkRetries < 4) {
            networkRetries++;
            const delay = Math.min(2400, 600 * networkRetries);
            if (retryTimer) clearTimeout(retryTimer);
            retryTimer = setTimeout(() => {
              if (!destroyed && hlsRef.current === hls) {
                hls.startLoad(-1);
              }
            }, delay);
          } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR && mediaRecoveries < 3) {
            mediaRecoveries++;
            hls.recoverMediaError();
          } else {
            hls.destroy();
            hlsRef.current = null;
            const flipKey = `${activeServer}:${useProxy ? "p" : "d"}`;
            if (!mustProxyForHttps && !triedProxyFlipRef.current.has(flipKey)) {
              triedProxyFlipRef.current.add(flipKey);
              setUseProxy(!useProxy);
              return;
            }
            failedServersRef.current.add(activeServer);
            const allKeys = SPORTS_SERVER_OPTIONS.map(s => s.key);
            const nextKey = allKeys.find(k => !failedServersRef.current.has(k));
            if (nextKey) {
              setActiveServer(nextKey);
            } else {
              setStreamError("Selected relay is currently unreachable. Try another 24/7 broadcaster card or Match Highlights.");
            }
          }
        });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = finalStreamUrl;
        video.addEventListener("loadedmetadata", () => {
          safeStartPlayback();
        });
        video.addEventListener("error", () => {
          setStreamError("Native decoder failed. Switch to another feed tab above.");
        });
      }
    }

    return () => {
      destroyed = true;
      if (retryTimer) clearTimeout(retryTimer);
      if (watchdogTimer) clearInterval(watchdogTimer);
      if (video && onWaiting) video.removeEventListener("waiting", onWaiting);
      if (video && onPlaying) video.removeEventListener("playing", onPlaying);
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [currentStreamUrl, isM3u8, useProxy, activeServer, isDataSaver, bufferStrategy]);

  // Filter matches based on selectedSport, statusFilter, leagueFilter, and searchQuery
  const filteredMatches = useMemo(() => {
    return matches.filter((match) => {
      if (selectedSport !== "all" && selectedSport !== "tv_channels") {
        if (match.sport !== selectedSport) return false;
      }
      if (statusFilter === "LIVE" && match.status !== "LIVE") return false;
      if (statusFilter === "UPCOMING" && match.status !== "UPCOMING") return false;
      if (leagueFilter !== "ALL") {
        const l = match.league.toLowerCase();
        if (leagueFilter === "UEFA" && !l.includes("champions") && !l.includes("uefa")) return false;
        if (leagueFilter === "PREMIER" && !l.includes("premier")) return false;
        if (leagueFilter === "LALIGA" && !l.includes("la liga")) return false;
        if (leagueFilter === "EUROPA" && !l.includes("europa")) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQuery = 
          match.homeTeam.toLowerCase().includes(q) ||
          match.awayTeam.toLowerCase().includes(q) ||
          match.league.toLowerCase().includes(q) ||
          match.stadium.toLowerCase().includes(q) ||
          match.tvChannel.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }
      return true;
    });
  }, [matches, selectedSport, statusFilter, leagueFilter, searchQuery]);

  // Handle selecting a match to inspect / stream
  const handleWatchMatch = (match: FootballMatch, preferredServer?: string) => {
    failedServersRef.current.clear();
    triedProxyFlipRef.current.clear();
    setCustomEmbedOverride(null);
    setActiveBroadcaster(null);
    setActiveMatch(match);
    setActiveServer(preferredServer || "paramount_aq");
    setStreamError(null);
    setTimeout(() => {
      playerStageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  // Handle watching 24/7 TV Broadcaster channel
  const handleWatchBroadcaster = (channel: SportsTvBroadcaster) => {
    failedServersRef.current.clear();
    triedProxyFlipRef.current.clear();
    setCustomEmbedOverride(null);
    setActiveMatch(null);
    setActiveBroadcaster(channel);
    setActiveServer("paramount_aq");
    setStreamError(null);
    setTimeout(() => {
      playerStageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  // Handle fan reactions
  const handleCheer = (emoji: string, text: string) => {
    setCheerNotice(`${emoji} ${text}!`);
    setTimeout(() => setCheerNotice(null), 2500);
  };

  // Handle copying direct match link
  const handleShareMatch = async (match: FootballMatch) => {
    const origin = getAppOrigin();
    const path = window.location.pathname;
    const url = `${origin}${path}?tab=football_center&match=${match.id}`;
    const ok = await safeCopyText(url);
    if (ok) {
      setIsCopiedLink(true);
      setTimeout(() => setIsCopiedLink(false), 3000);
    }
  };

  const currentTitle = activeMatch 
    ? `${activeMatch.homeTeam} vs ${activeMatch.awayTeam}` 
    : (activeBroadcaster ? activeBroadcaster.name : "Live Sports Stadium");

  return (
    <div className="space-y-6 animate-fadeIn text-left text-zinc-100 font-sans pb-16">
      
      {/* 🏟️ FOOTBALL CENTER HERO & BROADCAST BANNER */}
      <div className="relative overflow-hidden rounded-2xl bg-[#0e111a] border border-white/10 p-4 sm:p-6 shadow-xl">
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center space-x-2 text-xs">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              <span className="font-mono font-bold text-amber-400 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <span>LIVE MATCH ENGINE</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400">HIGH-SPEED SPORTS STREAMS</span>
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-extrabold tracking-tight text-white uppercase leading-tight">
              ⚽ Football Center <span className="text-amber-400">&amp;</span> Sports Stadium
            </h2>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
              Stream live matches across Premier League, UEFA Champions League, La Liga, NBA, Cricket, and F1. Select your sport, choose any relay feed, and watch in HD.
            </p>
          </div>

          {/* Quick Metrics & Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 flex-wrap">
            <div className="bg-[#131622] border border-white/10 rounded-xl px-3 py-2 text-center min-w-[75px]">
              <span className="text-[10px] text-zinc-400 uppercase font-mono block">Live</span>
              <span className="text-base sm:text-lg font-bold text-amber-400 font-mono">
                {matches.filter(m => m.status === "LIVE").length}
              </span>
            </div>
            <div className="bg-[#131622] border border-white/10 rounded-xl px-3 py-2 text-center min-w-[75px]">
              <span className="text-[10px] text-zinc-400 uppercase font-mono block">Sports</span>
              <span className="text-base sm:text-lg font-bold text-zinc-200 font-mono">9</span>
            </div>
            <div className="bg-[#131622] border border-white/10 rounded-xl px-3 py-2 text-center min-w-[75px]">
              <span className="text-[10px] text-zinc-400 uppercase font-mono block">Relays</span>
              <span className="text-base sm:text-lg font-bold text-amber-400 font-mono">1080p</span>
            </div>
            <button
              onClick={() => {
                const el = document.getElementById("wildlife-sanctuary");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-[#131622] hover:bg-[#181d2e] border border-white/10 text-zinc-300 hover:text-white px-3 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer text-xs font-semibold uppercase tracking-wider"
              title="Jump directly to Wildlife & Nature Documentaries"
            >
              <span>🦁 Wildlife Docs</span>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
            </button>
            <button
              onClick={() => fetchScrapedLiveMatches(selectedSport, searchQuery)}
              disabled={isRefreshing}
              className="bg-[#131622] hover:bg-[#181d2e] border border-white/10 text-zinc-300 hover:text-white p-2.5 rounded-xl flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
              title="Refresh stadium feeds"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin text-amber-400" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {/* 📺 ACTIVE MATCH CINEMA STAGE & DUAL-ENGINE VIDEO PLAYER VIEWPORT */}
      <div ref={playerStageRef} className="scroll-mt-4">
        {(activeMatch || activeBroadcaster) ? (
          <div className="bg-[#0b0e18] border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative">
            
            {/* Player Header Bar with Live Match HUD */}
            <div className="bg-[#101422] border-b border-white/10 p-3 sm:p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                <span className="px-2.5 py-1 bg-red-600/90 text-white text-[10px] font-bold rounded-lg uppercase tracking-wider flex items-center space-x-1.5 shadow">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                  <span>LIVE • {activeMatch ? activeMatch.gameTime : "BROADCAST"}</span>
                </span>
                
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white leading-tight flex items-center space-x-2">
                    {activeMatch ? (
                      <>
                        <span>{activeMatch.homeTeam}</span>
                        <span className="text-amber-400 font-black px-2 py-0.5 bg-amber-950/60 rounded border border-amber-500/30 font-mono text-xs sm:text-sm">
                          {activeMatch.homeScore} - {activeMatch.awayScore}
                        </span>
                        <span>{activeMatch.awayTeam}</span>
                      </>
                    ) : (
                      <span>{activeBroadcaster?.name}</span>
                    )}
                  </h3>
                  <p className="text-[11px] text-zinc-400 font-mono mt-0.5">
                    {activeMatch ? `${activeMatch.league} • ${activeMatch.stadium} • ` : `${activeBroadcaster?.group} • `}
                    <span className="text-amber-400 font-semibold">{activeMatch ? activeMatch.tvChannel : activeBroadcaster?.resolution}</span>
                  </p>
                </div>
              </div>

              {/* Server selector tabs & Proxy toggle on active player */}
              <div className="flex items-center space-x-2 flex-wrap gap-2 w-full lg:w-auto justify-end">
                {/* Mode toggle */}
                <button
                  onClick={() => setUseProxy(!useProxy)}
                  className="bg-[#141824] hover:bg-[#1a2030] px-2.5 py-1.5 rounded-xl border border-white/10 text-[9px] font-mono font-bold text-zinc-300 hover:text-white flex items-center gap-1.5 shadow cursor-pointer transition-all active:scale-95"
                  title="Switch between Cloud Proxy and Direct Browser Stream"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${useProxy ? 'bg-amber-400 animate-pulse' : 'bg-zinc-400'}`}></span>
                  <span>{useProxy ? "PROXIED (CLOUD)" : "DIRECT (BROWSER)"}</span>
                </button>

                {/* Server Switcher (All 9 Requested Server Feeds) */}
                <div className="flex items-center space-x-1 bg-[#090b12] border border-white/10 p-1 rounded-xl text-[11px] font-bold font-mono overflow-x-auto max-w-full scrollbar-thin">
                  <span className="text-amber-400 text-[10px] px-1.5 hidden xl:inline whitespace-nowrap flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    FEEDS:
                  </span>
                  {SPORTS_SERVER_OPTIONS.map((srv) => {
                    const isActive = !customEmbedOverride && activeServer === srv.key;
                    return (
                      <button
                        key={srv.key}
                        onClick={() => {
                          setCustomEmbedOverride(null);
                          setActiveServer(srv.key);
                          setStreamError(null);
                        }}
                        className={`px-2 py-1 rounded-lg transition-all cursor-pointer whitespace-nowrap text-[11px] flex items-center gap-1.5 ${
                          isActive 
                            ? "bg-amber-500 text-black font-extrabold shadow-md scale-105" 
                            : "text-zinc-400 hover:text-white hover:bg-white/5"
                        }`}
                        title={`${srv.label} (${srv.language}) - ${srv.desc}`}
                      >
                        <span>{srv.label}</span>
                        <span className={`text-[8px] px-1 py-0.2 rounded font-normal uppercase ${isActive ? 'bg-black/20 text-black font-bold' : 'bg-white/10 text-zinc-300'}`}>
                          {srv.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Match-specific Live Match Servers / Commentary / Highlights Switcher when inspecting a fixture */}
            {activeMatch && (
              <div className="bg-[#0d111c] border-b border-white/5 px-4 py-2 flex items-center gap-2 overflow-x-auto text-[11px]">
                <span className="font-mono font-bold text-emerald-400 uppercase shrink-0">
                  Live Match Servers ({activeMatch.homeTeam} vs {activeMatch.awayTeam}):
                </span>
                {isLoadingMatchStreams ? (
                  <span className="text-amber-300 font-mono text-[10px] animate-pulse">
                    Searching live match servers, watchalongs &amp; highlights...
                  </span>
                ) : matchStreams.length > 0 ? (
                  <>
                    {customEmbedOverride && (
                      <button
                        type="button"
                        onClick={() => setCustomEmbedOverride(null)}
                        className="px-2.5 py-1 rounded-lg shrink-0 font-mono text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 cursor-pointer"
                      >
                        ← Back to Network Feed
                      </button>
                    )}
                    {matchStreams.map((ms) => {
                      const safeEmbed = sanitizeExternalUrl(ms.embedUrl);
                      if (!safeEmbed) return null;
                      const selected = customEmbedOverride?.url === safeEmbed;
                      return (
                        <button
                          key={ms.id}
                          onClick={() => setCustomEmbedOverride({ title: ms.title, url: safeEmbed })}
                          className={`px-2.5 py-1 rounded-lg shrink-0 font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                            selected
                              ? "bg-emerald-500 text-black font-bold"
                              : "bg-white/5 hover:bg-white/10 text-zinc-300"
                          }`}
                          title={`${ms.title} — ${ms.channel}`}
                        >
                          {ms.isLive && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
                          <span className="max-w-[210px] truncate">{ms.title}</span>
                        </button>
                      );
                    })}
                  </>
                ) : (
                  <span className="text-zinc-500 font-mono text-[10px]">
                    {activeMatch.tvChannel} • Switch live sports broadcaster relays on the bar above
                  </span>
                )}
              </div>
            )}

            {/* Video Player Display Container (Hls.js + HTML5 Video Engine) */}
            <div className="relative aspect-video w-full bg-black group flex items-center justify-center overflow-hidden">
              {isEmbed ? (
                <iframe 
                  key={`match-frame-${activeServer}-${currentStreamUrl}`}
                  src={currentStreamUrl}
                  title={currentTitle}
                  className="w-full h-full border-none bg-black"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="origin"
                />
              ) : (
                <video
                  ref={videoRef}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full bg-black object-contain focus:outline-none"
                  poster="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1200"
                />
              )}

              {/* Clickable Unmute Overlay when mobile/browser autoplay started muted */}
              {isM3u8 && isAutoplayMuted && !streamError && (
                <button
                  type="button"
                  onClick={() => {
                    if (videoRef.current) {
                      videoRef.current.muted = false;
                      videoRef.current.play().catch(() => {});
                    }
                    setIsAutoplayMuted(false);
                  }}
                  className="absolute bottom-14 left-4 z-20 min-h-[44px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs shadow-xl flex items-center gap-2 cursor-pointer transition-all active:scale-95"
                >
                  <VolumeX className="w-4 h-4 shrink-0" />
                  <span>Tap to Unmute Audio</span>
                </button>
              )}

              {/* Stream buffering overlay */}
              {isBuffering && !streamError && (
                <div className="absolute top-4 right-4 z-20 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-amber-500/30 text-amber-300 text-[11px] font-mono flex items-center space-x-2">
                  <Activity className="w-3.5 h-3.5 animate-spin text-amber-400" />
                  <span>Connecting Satellite Relay...</span>
                </div>
              )}

              {/* Stream Error Recovery Banner */}
              {streamError && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-zinc-950/95 p-6 text-center space-y-3">
                  <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full flex items-center justify-center text-xl font-bold">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <div className="max-w-md space-y-1">
                    <h5 className="font-bold text-sm text-white uppercase tracking-wider">Stream Mirror Interruption</h5>
                    <p className="text-xs text-zinc-300 leading-relaxed">{streamError}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => {
                        const currentIdx = SPORTS_SERVER_OPTIONS.findIndex(s => s.key === activeServer);
                        const nextIdx = currentIdx >= 0 ? (currentIdx + 1) % SPORTS_SERVER_OPTIONS.length : 0;
                        setActiveServer(SPORTS_SERVER_OPTIONS[nextIdx].key);
                        setStreamError(null);
                      }}
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-lg active:scale-95"
                    >
                      Switch to Next Feed ({SPORTS_SERVER_OPTIONS[(SPORTS_SERVER_OPTIONS.findIndex(s => s.key === activeServer) + 1) % SPORTS_SERVER_OPTIONS.length]?.label || "Next"}) 🔄
                    </button>
                    <button
                      onClick={() => setUseProxy(!useProxy)}
                      className="px-3 py-2 bg-white/10 hover:bg-white/15 text-zinc-300 font-mono text-xs rounded-xl transition-all cursor-pointer"
                    >
                      Toggle {useProxy ? "Direct" : "Proxy"} Mode
                    </button>
                  </div>
                </div>
              )}

              {/* Floating Cheer Notification */}
              <AnimatePresence>
                {cheerNotice && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -15, scale: 0.9 }}
                    className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#0d101a]/95 border border-amber-500/40 text-amber-300 px-4 py-2 rounded-xl text-xs font-bold font-mono shadow-2xl backdrop-blur-md z-30"
                  >
                    {cheerNotice}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Audio & Multi-Language Commentary Feed Drawer (Cricfy-style) */}
            <div className="bg-[#0b0e17] px-4 py-2.5 border-t border-white/5 flex items-center justify-between gap-3 text-xs flex-wrap">
              <div className="flex items-center space-x-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[11px] font-mono font-bold text-zinc-300">
                  Audio & Language Feeds:
                </span>
                <span className="text-[10px] text-amber-400 font-mono">
                  Active: {SPORTS_SERVER_OPTIONS.find(s => s.key === activeServer)?.label || "Paramount-AQ"} ({SPORTS_SERVER_OPTIONS.find(s => s.key === activeServer)?.language})
                </span>
              </div>
              <div className="flex items-center space-x-1.5 overflow-x-auto max-w-full scrollbar-thin py-1">
                {SPORTS_SERVER_OPTIONS.map((srv) => {
                  const isActive = activeServer === srv.key;
                  return (
                    <button
                      key={`strip-${srv.key}`}
                      onClick={() => {
                        setActiveServer(srv.key);
                        setStreamError(null);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? "bg-amber-400 text-black shadow-md ring-1 ring-amber-300 scale-105"
                          : "bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white border border-white/5"
                      }`}
                      title={`${srv.label} - ${srv.desc}`}
                    >
                      <span>{srv.label}</span>
                      <span className={`text-[8px] px-1 py-0.2 rounded font-mono ${isActive ? "bg-black/20 text-black" : "text-zinc-500 bg-black/40"}`}>
                        {srv.quality}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Player Controls Footer & Fan Reactions Bar */}
            <div className="bg-zinc-950 p-4 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              {/* Fan Live Reactions */}
              <div className="flex items-center space-x-1.5 flex-wrap gap-1">
                <span className="text-[10px] text-zinc-500 font-mono uppercase mr-1">React:</span>
                <button 
                  onClick={() => handleCheer("⚽", "GOALLLLL")}
                  className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-bold transition-all cursor-pointer active:scale-95"
                  title="Cheer Goal!"
                >
                  ⚽ Goal!
                </button>
                <button 
                  onClick={() => handleCheer("🔥", "WHAT A PLAY")}
                  className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-amber-300 font-bold transition-all cursor-pointer active:scale-95"
                  title="Hype Play!"
                >
                  🔥 Hype!
                </button>
                <button 
                  onClick={() => handleCheer("🧤", "SUPER SAVE")}
                  className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-amber-300 font-bold transition-all cursor-pointer active:scale-95"
                  title="Big Save!"
                >
                  🧤 Save!
                </button>
                <button 
                  onClick={() => handleCheer("👏", "BRAVO")}
                  className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-bold transition-all cursor-pointer active:scale-95"
                >
                  👏 Bravo
                </button>
              </div>

              {/* Utility Actions */}
              <div className="flex items-center space-x-2">
                {activeMatch && (
                  <button
                    onClick={() => handleShareMatch(activeMatch)}
                    className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-zinc-300 hover:text-white font-medium flex items-center space-x-1.5 transition-all cursor-pointer"
                    title="Share match link"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{isCopiedLink ? "Copied Link! ✓" : "Share Match"}</span>
                  </button>
                )}

                {currentStreamUrl.startsWith("http") && (
                  <a
                    href={currentStreamUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center space-x-1.5 transition-all shadow-md cursor-pointer"
                    title="Launch stream in separate window"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Direct Feed</span>
                  </a>
                )}
              </div>
            </div>

            {/* Live Match Timeline / Highlights Bar if available */}
            {activeMatch?.highlights && activeMatch.highlights.length > 0 && (
              <div className="bg-black/50 border-t border-white/5 p-3 px-4 flex items-center gap-3 overflow-x-auto text-[11px] font-mono text-zinc-400">
                <span className="text-emerald-400 font-bold uppercase shrink-0">Timeline:</span>
                {activeMatch.highlights.map((h, i) => (
                  <span key={`${activeMatch.id}-hl-${i}-${String(h).slice(0, 16)}`} className="shrink-0 bg-white/5 px-2.5 py-1 rounded-md text-zinc-300">
                    {h}
                  </span>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </div>

      {/* 🧭 PRIMARY SPORT SELECTION CONTROL BAR: 3D DROP DOWN MENU & TABS */}
      <div className="bg-neutral-950 border-2 border-white/10 rounded-3xl p-5 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* THE SPORT SELECTOR DROP DOWN MENU (User's specific requirement) */}
          <div className="flex-1 max-w-md">
            <Modern3DDropdown
              id="football-center-sport-dropdown"
              label="🏆 Select Sport to Stream"
              value={selectedSport}
              onChange={(val) => {
                setSelectedSport(val);
                if (val === "tv_channels") {
                  setStatusFilter("CHANNELS");
                } else if (statusFilter === "CHANNELS") {
                  setStatusFilter("ALL");
                }
              }}
              options={SPORT_DROPDOWN_OPTIONS}
              theme="emerald"
              triggerIcon={<Trophy className="w-4 h-4 text-emerald-400" />}
              placeholder="Choose sport..."
            />
          </div>

          {/* Quick Search Input */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search team, league, or venue..."
              className="w-full bg-neutral-900 border border-white/10 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-all font-sans"
            />
          </div>

          {/* Status Tabs: ALL, LIVE, UPCOMING, 24/7 TV */}
          <div className="flex items-center space-x-1.5 bg-neutral-900 border border-white/10 p-1.5 rounded-2xl self-start md:self-center overflow-x-auto">
            {(["ALL", "LIVE", "UPCOMING", "CHANNELS"] as const).map((tab) => {
              const isActive = statusFilter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => {
                    setStatusFilter(tab);
                    if (tab === "CHANNELS") {
                      setSelectedSport("tv_channels");
                    } else if (selectedSport === "tv_channels") {
                      setSelectedSport("all");
                    }
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-emerald-600 text-white shadow-md font-black"
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {tab === "LIVE" ? "🔴 Live Now" : (tab === "UPCOMING" ? "⏰ Today's Fixtures" : (tab === "CHANNELS" ? "📺 24/7 TV Channels" : "All Sports"))}
                </button>
              );
            })}
          </div>
        </div>

        {/* League Quick-Filter Strip: UEFA Champions League, Premier League, La Liga, Europa League */}
        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-0.5 scrollbar-thin">
          <span className="text-[11px] font-mono font-semibold text-zinc-400 uppercase tracking-wider shrink-0">
            Leagues:
          </span>
          {([
            { id: "ALL", label: "All Leagues" },
            { id: "UEFA", label: "UEFA Champions League" },
            { id: "PREMIER", label: "Premier League" },
            { id: "LALIGA", label: "La Liga" },
            { id: "EUROPA", label: "Europa League" }
          ] as const).map((lg) => {
            const active = leagueFilter === lg.id;
            return (
              <button
                key={lg.id}
                type="button"
                onClick={() => {
                  setLeagueFilter(lg.id);
                  if (lg.id !== "ALL") {
                    setSelectedSport("football");
                    if (statusFilter === "CHANNELS") setStatusFilter("ALL");
                  }
                }}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                  active
                    ? "bg-amber-500 text-black border-amber-400 shadow-sm font-bold"
                    : "bg-white/5 hover:bg-white/10 text-zinc-300 border-white/10"
                }`}
              >
                {lg.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 📺 24/7 LIVE SPORTS BROADCASTER CAROUSEL (CRICFY TV MODE) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Tv className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider">
              24/7 Live Sports Broadcasters (Cricfy TV Feeds)
            </h3>
          </div>
          <span className="text-[11px] font-mono text-zinc-400">
            {broadcasters.length} Channels Active
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3">
          {broadcasters.map((ch) => {
            const isPlaying = activeBroadcaster?.id === ch.id;
            return (
              <div
                key={ch.id}
                onClick={() => handleWatchBroadcaster(ch)}
                className={`p-3 rounded-2xl border transition-all cursor-pointer group flex flex-col justify-between space-y-2 relative overflow-hidden ${
                  isPlaying 
                    ? "bg-gradient-to-br from-emerald-950 via-neutral-900 to-black border-emerald-500 shadow-lg shadow-emerald-500/20 ring-2 ring-emerald-500/50" 
                    : "bg-neutral-950/80 hover:bg-neutral-900 border-white/10 hover:border-emerald-500/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] bg-red-600 text-white font-mono font-black px-1.5 py-0.5 rounded uppercase flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-white animate-ping"></span>
                    <span>LIVE TV</span>
                  </span>
                  <span className="text-[9px] text-zinc-400 font-mono">{ch.resolution}</span>
                </div>

                <div className="flex items-center space-x-2.5">
                  <img
                    src={ch.logo}
                    alt={ch.name}
                    className="w-8 h-8 rounded-lg object-cover border border-white/10 shrink-0 bg-neutral-900"
                    referrerPolicy="no-referrer"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                  />
                  <div className="min-w-0 flex-1">
                    <h5 className="text-xs font-black text-white truncate group-hover:text-emerald-400 transition-colors">
                      {ch.name}
                    </h5>
                    <p className="text-[10px] text-zinc-400 truncate">{ch.group}</p>
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between text-[10px] font-mono font-bold text-emerald-400">
                  <span>{ch.badge}</span>
                  <span className="group-hover:translate-x-1 transition-transform">Stream ▶</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ⚽ LIVE MATCHES GRID (FOR EACH WITH DROP DOWN MENU AND WATCH BUTTON) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider">
              {selectedSport === "tv_channels" ? "Sports Channels" : "Live Matches & Today's Schedule"}
            </h3>
          </div>
          <span className="text-[11px] font-mono text-zinc-400">
            Showing {filteredMatches.length} Matches
          </span>
        </div>

        {filteredMatches.length === 0 ? (
          <div className="bg-neutral-950 border border-white/5 rounded-3xl p-12 text-center space-y-3">
            <Trophy className="w-10 h-10 text-zinc-600 mx-auto" />
            <h4 className="text-sm font-bold text-white uppercase">No fixtures matching filter</h4>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              Try switching your sport selection in the dropdown menu or clearing your search keywords.
            </p>
            <button
              onClick={() => {
                setSelectedSport("all");
                setSearchQuery("");
                setStatusFilter("ALL");
              }}
              className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold uppercase transition-all cursor-pointer hover:bg-emerald-500"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredMatches.map((match) => {
              const isCurrentlyPlaying = activeMatch?.id === match.id && !activeBroadcaster;
              const isLive = match.status === "LIVE";

              return (
                <div
                  key={match.id}
                  className={`bg-neutral-950/90 border rounded-3xl p-4 sm:p-5 transition-all shadow-lg flex flex-col justify-between space-y-4 group relative overflow-hidden ${
                    isCurrentlyPlaying
                      ? "border-emerald-500 shadow-emerald-500/10 ring-2 ring-emerald-500/40 bg-gradient-to-br from-emerald-950/30 via-neutral-950 to-black"
                      : "border-white/10 hover:border-emerald-500/40 hover:bg-neutral-900/60"
                  }`}
                >
                  {/* Top Header: League, Venue & Live Badge */}
                  <div className="flex items-center justify-between text-xs border-b border-white/5 pb-2.5">
                    <div className="flex items-center space-x-2 truncate">
                      <span className="font-mono text-emerald-400 font-bold uppercase text-[10px] tracking-wider truncate">
                        {match.league}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      {isLive ? (
                        <span className="px-2 py-0.5 bg-red-600/90 text-white text-[9px] font-black rounded uppercase tracking-wider flex items-center space-x-1 animate-pulse">
                          <span className="w-1 h-1 bg-white rounded-full"></span>
                          <span>{match.gameTime}</span>
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-zinc-800 text-zinc-300 text-[9px] font-mono font-bold rounded uppercase">
                          {match.gameTime}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Team Crests & Live Score Board HUD */}
                  <div className="grid grid-cols-5 items-center py-2 gap-2 text-center">
                    {/* Home Team */}
                    <div className="col-span-2 flex flex-col items-center space-y-2">
                      <img
                        src={match.homeLogo}
                        alt={match.homeTeam}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover border border-white/10 shadow-md group-hover:scale-105 transition-transform bg-neutral-900"
                        referrerPolicy="no-referrer"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                      />
                      <span className="text-xs sm:text-sm font-black text-white leading-tight">
                        {match.homeTeam}
                      </span>
                    </div>

                    {/* Score / VS Center */}
                    <div className="col-span-1 flex flex-col items-center justify-center space-y-1">
                      {isLive ? (
                        <div className="bg-emerald-950/80 border border-emerald-500/40 px-3 py-1.5 rounded-xl text-center shadow-inner">
                          <span className="text-base sm:text-xl font-black text-emerald-400 font-mono tracking-wider">
                            {match.homeScore} : {match.awayScore}
                          </span>
                        </div>
                      ) : (
                        <div className="bg-neutral-900 border border-white/10 px-2.5 py-1 rounded-xl text-center">
                          <span className="text-xs font-mono font-bold text-zinc-400">VS</span>
                        </div>
                      )}
                      <span className="text-[9px] text-zinc-500 font-mono uppercase">
                        {match.stadium.split(",")[0]}
                      </span>
                    </div>

                    {/* Away Team */}
                    <div className="col-span-2 flex flex-col items-center space-y-2">
                      <img
                        src={match.awayLogo}
                        alt={match.awayTeam}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover border border-white/10 shadow-md group-hover:scale-105 transition-transform bg-neutral-900"
                        referrerPolicy="no-referrer"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                      />
                      <span className="text-xs sm:text-sm font-black text-white leading-tight">
                        {match.awayTeam}
                      </span>
                    </div>
                  </div>

                  {/* Match Broadcast Channel & Stadium Venue */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 pt-1 border-t border-white/5">
                    <span className="text-amber-400 font-bold truncate max-w-[190px]">
                      {match.tvChannel}
                    </span>
                    <span className="text-zinc-500 text-[10px]">
                      4K Broadcast
                    </span>
                  </div>

                  {/* MATCH ACTIONS: STREAM SERVER DROPDOWN + WATCH MATCH BUTTON */}
                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    
                    {/* Stream Server Selection Dropdown */}
                    <div className="relative sm:w-48">
                      <select
                        value={isCurrentlyPlaying ? activeServer : "paramount_aq"}
                        onChange={(e) => handleWatchMatch(match, e.target.value)}
                        className="w-full bg-neutral-900 border border-white/10 text-zinc-300 text-xs font-mono font-bold rounded-xl px-2.5 py-2.5 focus:outline-none focus:border-emerald-500 cursor-pointer transition-all"
                      >
                        {SPORTS_SERVER_OPTIONS.map(srv => (
                          <option key={srv.key} value={srv.key}>
                            {srv.label} ({srv.badge})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Launch / Watch CTA Button */}
                    <button
                      onClick={() => handleWatchMatch(match, "paramount_aq")}
                      className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all cursor-pointer shadow-lg active:scale-95 ${
                        isCurrentlyPlaying
                          ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30 ring-2 ring-emerald-400/50"
                          : "bg-gradient-to-r from-emerald-600 to-amber-500 hover:from-emerald-500 hover:to-amber-500 text-white shadow-emerald-900/20"
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-white shrink-0" />
                      <span>{isCurrentlyPlaying ? "Now Watching ⚽" : "Watch Match / Feeds ⚽"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 🚀 QUICK SATELLITE CUSTOM STREAM INJECTOR (POWER FEATURE) */}
      <div className="bg-neutral-950 border border-white/5 rounded-3xl p-6 text-left space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
          <div className="space-y-0.5">
            <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Satellite Custom Stream Launcher</span>
            </h4>
            <p className="text-[11px] text-zinc-400">
              Have your own match feed URL or custom HLS stream link? Paste it below to launch it instantly in the theater player.
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.target as HTMLFormElement;
            const rawUrlInput = (form.elements.namedItem("streamUrl") as HTMLInputElement).value.trim();
            const urlInput = sanitizeExternalUrl(rawUrlInput);
            const titleInput = (form.elements.namedItem("matchTitle") as HTMLInputElement).value.trim() || "Custom Satellite Live Stream";
            if (!urlInput) {
              setStreamError("Please enter a valid http:// or https:// stream URL.");
              return;
            }

            const customMatch: FootballMatch = {
              id: `custom_${Date.now()}`,
              sport: "football",
              league: "Custom Web Stream 🛰️",
              homeTeam: titleInput,
              awayTeam: "Live Broadcast",
              homeLogo: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=150",
              awayLogo: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=150",
              homeScore: 0,
              awayScore: 0,
              minute: 0,
              status: "LIVE",
              gameTime: "Live Feed",
              stadium: "Digital Satellite Uplink",
              tvChannel: "Direct Ingest Node",
              streamUrl: urlInput,
              servers: {
                paramount_aq: urlInput,
                server1: urlInput,
                server2: urlInput
              }
            };

            setCustomEmbedOverride(null);
            setActiveBroadcaster(null);
            setMatches([customMatch, ...matches]);
            setActiveMatch(customMatch);
            setActiveServer("paramount_aq");
            form.reset();
            setTimeout(() => {
              playerStageRef.current?.scrollIntoView({ behavior: "smooth" });
            }, 80);
          }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <input
            type="text"
            name="matchTitle"
            placeholder="Match / Fixture Title (e.g. Arsenal vs Bayern Munich)..."
            className="flex-1 bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-sans"
          />
          <input
            type="url"
            name="streamUrl"
            placeholder="Paste M3U8 or stream URL..."
            required
            className="flex-1 bg-neutral-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
          />
          <button
            type="submit"
            className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow active:scale-95 shrink-0"
          >
            Launch Stream ⚡
          </button>
        </form>
      </div>

      {/* 🦁 DISCOVER WILDLIFE DOCUMENTARIES (SECTIONS RIGHT BELOW FOOTBALL CENTER) */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-neutral-950 to-[#0d1018] border border-emerald-500/30 rounded-3xl p-6 text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-mono text-[10px] font-black uppercase">
            <Compass className="w-3.5 h-3.5 text-emerald-400" />
            <span>Nat Geo Wild &amp; Animal Planet Sanctuary</span>
          </div>
          <h3 className="text-base font-black text-white font-display uppercase tracking-tight">
            Acclaimed Wildlife Documentaries &amp; Live African Safari Cams
          </h3>
          <p className="text-xs text-zinc-300 max-w-xl font-sans">
            Ready for nature? Explore Africa's Serengeti lion prides, BBC Earth's Blue Planet marine abyss, and live 24/7 watering hole safari feeds right below!
          </p>
        </div>
        <button
          onClick={() => {
            if (onOpenWildlife) {
              onOpenWildlife();
            } else {
              const el = document.getElementById("wildlife-section");
              el?.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-400 hover:to-amber-500 text-black font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-emerald-500/30 shrink-0 active:scale-95 flex items-center space-x-2"
        >
          <span>Watch Documentaries 🦁</span>
        </button>
      </div>

    </div>
  );
}
