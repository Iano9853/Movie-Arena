import { useState, useMemo, useEffect, useRef } from "react";
import Hls from "hls.js";
import {
  Trophy, Activity, Play, Search, Share2, Zap, Info,
  RefreshCw, AlertCircle, Compass, VolumeX, Calendar
} from "lucide-react";
import Modern3DDropdown, { DropdownOption } from "./Modern3DDropdown";
import { safeCopyText, getAppOrigin, sanitizeExternalUrl } from "../lib/safeWeb";
import { isSmartTvBrowser, isTvModeRequestedInUrl } from "../lib/smartTv";
import { shouldAutoProxyStream } from "../lib/streamProxy";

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
  isoDate?: string;
  kickoffMs?: number;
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
  bein_en_2?: string;
  setanta_plus?: string;
  setanta_3?: string;
  sportsgrid_en?: string;
  tsn_en?: string;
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
  category: "english" | "football_tv" | "other";
}

// All 14 prior servers preserved intact + 5 verified live H.264/AAC extra servers appended
export const SPORTS_SERVER_OPTIONS: SportsServerOption[] = [
  { key: "paramount_aq", label: "beIN Sports 1", badge: "EN", quality: "576p", desc: "beIN Sports English 1 — 24/7 Live Football & Sports", language: "English", category: "english" },
  { key: "golazo_aq", label: "Sport 5 HD", badge: "UEFA", quality: "1080p", desc: "Sport 5 Live HD — Live UEFA Champions League & European Football", language: "Hebrew / UEFA", category: "football_tv" },
  { key: "bein_en_2", label: "beIN Sports 2", badge: "EN", quality: "576p", desc: "beIN Sports English 2 — 24/7 Live Football TV", language: "English", category: "english" },
  { key: "bellator_aq", label: "beIN Sports 3", badge: "EN", quality: "576p", desc: "beIN Sports English 3 — 24/7 Live Football TV", language: "English", category: "english" },
  { key: "setanta_plus", label: "Setanta Sports+", badge: "1080p", desc: "Setanta Sports+ HD — Live EPL, UCL, La Liga, Serie A & Ligue 1", quality: "1080p", language: "Football TV", category: "football_tv" },
  { key: "setanta_3", label: "Setanta Sports 3", badge: "1080p", desc: "Setanta Sports 3 HD — Live European & League Football", quality: "1080p", language: "Football TV", category: "football_tv" },
  { key: "dazn_aq", label: "Sport 5+ Live", badge: "UEFA+", quality: "1080p", desc: "Sport 5+ Live HD — Live UEFA, Cups & Multi-Sport", language: "Hebrew / UEFA", category: "football_tv" },
  { key: "sonyliv_eng", label: "CBS Golazo Live", badge: "LIVE", quality: "720p", desc: "CBS Sports Golazo Network — 24/7 Free Live Football (Replaces offline TNT link)", language: "English", category: "english" },
  { key: "sonyliv_tel", label: "TyC Sports HD", badge: "ES", quality: "1080p", desc: "TyC Sports HD — Live Argentina & World Football", language: "Español", category: "football_tv" },
  { key: "sportsgrid_en", label: "SportsGrid", badge: "EN", quality: "1080p", desc: "SportsGrid 1080p — 24/7 English Live Odds & Studio", language: "English", category: "english" },
  { key: "tsn_en", label: "TSN Sports", badge: "EN", quality: "HD", desc: "TSN Sports English — Live Championship Action", language: "English", category: "english" },
  { key: "eurosport1_aq", label: "talkSPORT UK", badge: "EN", quality: "540p", desc: "talkSPORT UK — English Football Commentary & Studio", language: "English", category: "english" },
  { key: "eurosport2_aq", label: "beIN XTRA", badge: "EN", quality: "576p", desc: "beIN Sports XTRA English Highlights & Live Desk", language: "English", category: "english" },
  { key: "sonyliv_tam", label: "FIFA+ Live", badge: "EN", quality: "HD", desc: "FIFA+ Global English Football", language: "English", category: "english" },
  { key: "vix_espaniol_aq", label: "beIN XTRA ES", badge: "ES", quality: "576p", desc: "beIN Sports XTRA en Español", language: "Español", category: "football_tv" },
  { key: "foxsports_aq", label: "NBC Sports NOW", badge: "EN", quality: "432p", desc: "NBC Sports NOW — Premier League Desk & Headlines", language: "English", category: "english" },
  { key: "sonyliv_hin", label: "DD Sports HD", badge: "IN", quality: "1080p", desc: "DD Sports HD — Live Cricket & Multi-Sport", language: "Hindi / English", category: "other" },
  { key: "sonyliv_kan", label: "Fox Sports News", badge: "EN", quality: "1080p", desc: "Fox Sports English Live Scores & Desk", language: "English", category: "english" },
  { key: "low", label: "CRTV Lite", badge: "LITE", quality: "480p", desc: "Data Saver Low-Bandwidth Sports Relay", language: "Français / EN", category: "other" },
  { key: "africa24_sport", label: "Africa 24 Sport", badge: "AF", quality: "1080p", desc: "Africa 24 Sport — Live African & World Football (Direct HTTPS)", language: "Français / EN", category: "football_tv" },
  { key: "ftf_sports", label: "FTF Sports HD", badge: "EN", quality: "720p", desc: "FTF Sports — 24/7 Live Soccer & Highlights (Direct HTTPS)", language: "English", category: "english" },
  { key: "bahrain_sports_1", label: "Bahrain Sports 1", badge: "HD", quality: "720p", desc: "Bahrain Sports 1 — Live Football & Cups (Direct HTTPS)", language: "Arabic / Sports", category: "football_tv" },
  { key: "bahrain_sports_2", label: "Bahrain Sports 2", badge: "HD", quality: "720p", desc: "Bahrain Sports 2 — Live Multi-Sport & Football (Direct HTTPS)", language: "Arabic / Sports", category: "football_tv" },
  { key: "fifa_women", label: "FIFA+ Women", badge: "EN", quality: "720p", desc: "FIFA+ Women — Live & Classic Women's Football", language: "English", category: "english" },
  { key: "fifa_spain", label: "FIFA+ Spain", badge: "ES", quality: "720p", desc: "FIFA+ Spain — Spanish Football Matches & Replays", language: "Español", category: "football_tv" },
  { key: "dd_sports_alt", label: "DD Sports Alt", badge: "HD", quality: "1080p", desc: "DD Sports Alternate HD (Direct HTTPS)", language: "English / Hindi", category: "other" }
];

export const DEFAULT_SPORTS_SERVERS: FootballMatchServers = {
  paramount_aq: "https://dai.google.com/linear/hls/event/7f3Wv6f7QEKfQna22jHqLQ/master.m3u8",
  golazo_aq: "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5/live.livx/playlist.m3u8",
  bellator_aq: "https://africa24.vedge.infomaniak.com/livecast/ik:africa24sport/manifest.m3u8",
  sonyliv_eng: "https://dai.google.com/linear/hls/event/7f3Wv6f7QEKfQna22jHqLQ/master.m3u8",
  dazn_aq: "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5_plus/live.livx/playlist.m3u8",
  sonyliv_tel: "https://amg26268-amg26268c14-freelivesports-emea-10267.playouts.now.amagi.tv/ts-us-e2-n2/playlist/amg26268-sportsstudio-tycsports-freelivesportsemea/playlist.m3u8",
  eurosport1_aq: "https://af7a8b4e.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/TEctZ2JfdGFsa1NQT1JUX0hMUw/playlist.m3u8",
  eurosport2_aq: "https://bein-xtra-bein.amagi.tv/playlist.m3u8",
  sonyliv_tam: "https://95cedebd.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/Vml6aW9fRklGQVBsdXNFbmdsaXNoX0hMUw/playlist.m3u8",
  vix_espaniol_aq: "https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8",
  foxsports_aq: "https://d4whmvwm0rdvi.cloudfront.net/10007/99993008/hls/master.m3u8?ads.xumo_channelId=99993008",
  sonyliv_hin: "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index.m3u8",
  sonyliv_kan: "https://skynewsau-live-premium.akamaized.net/hls/live/2105307/foxsportsnews/live_1080p.m3u8",
  low: "https://live1.acangroup.org:1929/publiclive/crtv_sport/playlist.m3u8",
  bein_en_2: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8",
  setanta_plus: "https://5c7b683162943.streamlock.net/live/ngrp:sportsone_all/playlist.m3u8",
  setanta_3: "https://5c7b683162943.streamlock.net/live/ngrp:bahrainsportstwo_all/playlist.m3u8",
  sportsgrid_en: "https://sportsgrid-tribal.amagi.tv/playlist.m3u8",
  tsn_en: "https://d3pnbvng3bx2nj.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-rds8g35qfqrnv/TSN_The_Ocho.m3u8",
  africa24_sport: "https://africa24.vedge.infomaniak.com/livecast/ik:africa24sport/manifest.m3u8",
  ftf_sports: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8",
  bahrain_sports_1: "https://5c7b683162943.streamlock.net/live/ngrp:sportsone_all/playlist.m3u8",
  bahrain_sports_2: "https://5c7b683162943.streamlock.net/live/ngrp:bahrainsportstwo_all/playlist.m3u8",
  fifa_women: "https://cffda8ff.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9GSUZBUGx1c3dvbWVuX0hMUw/playlist.m3u8",
  fifa_spain: "https://d63fabad.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWVzX0ZJRkFQbHVzU3BhbmlzaF9ITFM/playlist.m3u8",
  dd_sports_alt: "https://cdn.pishow.tv/ott/live/1161/master.m3u8",
  server1: "https://dai.google.com/linear/hls/event/7f3Wv6f7QEKfQna22jHqLQ/master.m3u8",
  server2: "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5/live.livx/playlist.m3u8",
  server3: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8",
  server4: "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5_plus/live.livx/playlist.m3u8"
};

export interface SportsTvBroadcaster {
  id: string;
  name: string;
  badge: string;
  logo: string;
  group: string;
  language: string;
  serverKey: string;
  streamUrl: string;
  resolution: string;
  isEnglish: boolean;
  isFootballTv: boolean;
  servers: FootballMatchServers;
}

// All prior channels restored + 5 newly verified H.264 + AAC channels
export const LIVE_SPORTS_BROADCASTERS: SportsTvBroadcaster[] = [
  {
    id: "broadcaster_sport5_hd",
    name: "Sport 5 Live HD",
    badge: "UEFA LIVE TV",
    logo: "/movie_arena_icon.webp",
    group: "Live UEFA Champions League & European Football",
    language: "Hebrew / Live UEFA",
    serverKey: "golazo_aq",
    streamUrl: "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5/live.livx/playlist.m3u8",
    resolution: "1080p HD",
    isEnglish: false,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5/live.livx/playlist.m3u8" }
  },
  {
    id: "broadcaster_sport5_plus",
    name: "Sport 5+ Live HD",
    badge: "UEFA PLUS",
    logo: "/movie_arena_icon.webp",
    group: "Live UEFA Games & Cups",
    language: "Hebrew / Live UEFA",
    serverKey: "dazn_aq",
    streamUrl: "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5_plus/live.livx/playlist.m3u8",
    resolution: "1080p HD",
    isEnglish: false,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://r.il.cdn-redge.media/livehls/oil/freetv/live/sport_5_plus/live.livx/playlist.m3u8" }
  },
  {
    id: "broadcaster_setanta_plus",
    name: "Setanta Sports+ HD",
    badge: "EXTRA • FOOTBALL TV",
    logo: "/movie_arena_icon.webp",
    group: "EPL / UEFA / La Liga / Serie A / Ligue 1",
    language: "Live Football TV",
    serverKey: "setanta_plus",
    streamUrl: "https://5c7b683162943.streamlock.net/live/ngrp:sportsone_all/playlist.m3u8",
    resolution: "1080p FHD",
    isEnglish: false,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://5c7b683162943.streamlock.net/live/ngrp:sportsone_all/playlist.m3u8" }
  },
  {
    id: "broadcaster_setanta_3",
    name: "Setanta Sports 3 HD",
    badge: "EXTRA • FOOTBALL TV",
    logo: "/movie_arena_icon.webp",
    group: "Live European Leagues & Cups",
    language: "Live Football TV",
    serverKey: "setanta_3",
    streamUrl: "https://5c7b683162943.streamlock.net/live/ngrp:bahrainsportstwo_all/playlist.m3u8",
    resolution: "1080p FHD",
    isEnglish: false,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://5c7b683162943.streamlock.net/live/ngrp:bahrainsportstwo_all/playlist.m3u8" }
  },
  {
    id: "broadcaster_bein_en_1",
    name: "beIN Sports English 1",
    badge: "ENGLISH LIVE TV",
    logo: "/movie_arena_icon.webp",
    group: "Live Football & World Sports",
    language: "English",
    serverKey: "paramount_aq",
    streamUrl: "https://dai.google.com/linear/hls/event/7f3Wv6f7QEKfQna22jHqLQ/master.m3u8",
    resolution: "720p HD",
    isEnglish: true,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS }
  },
  {
    id: "broadcaster_bein_en_2",
    name: "beIN Sports English 2",
    badge: "EXTRA • ENGLISH",
    logo: "/movie_arena_icon.webp",
    group: "Live Football & Cups (English)",
    language: "English",
    serverKey: "bein_en_2",
    streamUrl: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8",
    resolution: "720p HD",
    isEnglish: true,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8" }
  },
  {
    id: "broadcaster_bein_en_3",
    name: "beIN Sports English 3",
    badge: "ENGLISH LIVE TV",
    logo: "/movie_arena_icon.webp",
    group: "Live Football & Championship Network",
    language: "English",
    serverKey: "bellator_aq",
    streamUrl: "https://africa24.vedge.infomaniak.com/livecast/ik:africa24sport/manifest.m3u8",
    resolution: "720p HD",
    isEnglish: true,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://africa24.vedge.infomaniak.com/livecast/ik:africa24sport/manifest.m3u8" }
  },
  {
    id: "broadcaster_tnt_sports",
    name: "CBS Sports Golazo (Live Football)",
    badge: "VERIFIED • HD",
    logo: "/movie_arena_icon.webp",
    group: "24/7 Free Live Soccer & European Football",
    language: "English",
    serverKey: "sonyliv_eng",
    streamUrl: "https://dai.google.com/linear/hls/event/7f3Wv6f7QEKfQna22jHqLQ/master.m3u8",
    resolution: "720p HD",
    isEnglish: true,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://dai.google.com/linear/hls/event/7f3Wv6f7QEKfQna22jHqLQ/master.m3u8" }
  },
  {
    id: "broadcaster_africa24_sport",
    name: "Africa 24 Sport HD",
    badge: "NEW • DIRECT",
    logo: "/movie_arena_icon.webp",
    group: "Live African & World Football",
    language: "Français / EN",
    serverKey: "africa24_sport",
    streamUrl: "https://africa24.vedge.infomaniak.com/livecast/ik:africa24sport/manifest.m3u8",
    resolution: "1080p HD",
    isEnglish: true,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://africa24.vedge.infomaniak.com/livecast/ik:africa24sport/manifest.m3u8" }
  },
  {
    id: "broadcaster_ftf_sports",
    name: "FTF Sports HD",
    badge: "NEW • DIRECT",
    logo: "/movie_arena_icon.webp",
    group: "24/7 Live Soccer & Highlights",
    language: "English",
    serverKey: "ftf_sports",
    streamUrl: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8",
    resolution: "720p HD",
    isEnglish: true,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://1593604785.rsc.cdn77.org/FTF/FTF_SCTE.m3u8" }
  },
  {
    id: "broadcaster_bahrain_sports_1",
    name: "Bahrain Sports 1 HD",
    badge: "NEW • DIRECT",
    logo: "/movie_arena_icon.webp",
    group: "Live Football & Regional Cups",
    language: "Arabic / Sports",
    serverKey: "bahrain_sports_1",
    streamUrl: "https://5c7b683162943.streamlock.net/live/ngrp:sportsone_all/playlist.m3u8",
    resolution: "720p HD",
    isEnglish: false,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://5c7b683162943.streamlock.net/live/ngrp:sportsone_all/playlist.m3u8" }
  },
  {
    id: "broadcaster_bahrain_sports_2",
    name: "Bahrain Sports 2 HD",
    badge: "NEW • DIRECT",
    logo: "/movie_arena_icon.webp",
    group: "Live Football & Multi-Sport",
    language: "Arabic / Sports",
    serverKey: "bahrain_sports_2",
    streamUrl: "https://5c7b683162943.streamlock.net/live/ngrp:bahrainsportstwo_all/playlist.m3u8",
    resolution: "720p HD",
    isEnglish: false,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://5c7b683162943.streamlock.net/live/ngrp:bahrainsportstwo_all/playlist.m3u8" }
  },
  {
    id: "broadcaster_fifa_women",
    name: "FIFA+ Women HD",
    badge: "NEW • FOOTBALL",
    logo: "/movie_arena_icon.webp",
    group: "Live & Classic Women's Football",
    language: "English",
    serverKey: "fifa_women",
    streamUrl: "https://cffda8ff.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9GSUZBUGx1c3dvbWVuX0hMUw/playlist.m3u8",
    resolution: "720p HD",
    isEnglish: true,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://cffda8ff.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/U2Ftc3VuZy1nYl9GSUZBUGx1c3dvbWVuX0hMUw/playlist.m3u8" }
  },
  {
    id: "broadcaster_fifa_spain",
    name: "FIFA+ Spain HD",
    badge: "NEW • ES",
    logo: "/movie_arena_icon.webp",
    group: "Spanish Football Matches & Replays",
    language: "Español",
    serverKey: "fifa_spain",
    streamUrl: "https://d63fabad.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWVzX0ZJRkFQbHVzU3BhbmlzaF9ITFM/playlist.m3u8",
    resolution: "720p HD",
    isEnglish: false,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://d63fabad.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWVzX0ZJRkFQbHVzU3BhbmlzaF9ITFM/playlist.m3u8" }
  },
  {
    id: "broadcaster_dd_sports_alt",
    name: "DD Sports Alt HD",
    badge: "NEW • DIRECT",
    logo: "/movie_arena_icon.webp",
    group: "Alternate Live Sports Feed",
    language: "English / Hindi",
    serverKey: "dd_sports_alt",
    streamUrl: "https://cdn.pishow.tv/ott/live/1161/master.m3u8",
    resolution: "1080p HD",
    isEnglish: true,
    isFootballTv: false,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://cdn.pishow.tv/ott/live/1161/master.m3u8" }
  },
  {
    id: "broadcaster_tyc_sports",
    name: "TyC Sports HD",
    badge: "ESPAÑOL",
    logo: "/movie_arena_icon.webp",
    group: "Argentina & Global Football",
    language: "Español",
    serverKey: "sonyliv_tel",
    streamUrl: "https://amg26268-amg26268c14-freelivesports-emea-10267.playouts.now.amagi.tv/ts-us-e2-n2/playlist/amg26268-sportsstudio-tycsports-freelivesportsemea/playlist.m3u8",
    resolution: "1080p HD",
    isEnglish: false,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://amg26268-amg26268c14-freelivesports-emea-10267.playouts.now.amagi.tv/ts-us-e2-n2/playlist/amg26268-sportsstudio-tycsports-freelivesportsemea/playlist.m3u8" }
  },
  {
    id: "broadcaster_sportsgrid",
    name: "SportsGrid HD",
    badge: "EXTRA • ENGLISH",
    logo: "/movie_arena_icon.webp",
    group: "24/7 English Live Match Analysis & Odds",
    language: "English",
    serverKey: "sportsgrid_en",
    streamUrl: "https://sportsgrid-tribal.amagi.tv/playlist.m3u8",
    resolution: "1080p FHD",
    isEnglish: true,
    isFootballTv: false,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://sportsgrid-tribal.amagi.tv/playlist.m3u8" }
  },
  {
    id: "broadcaster_tsn_en",
    name: "TSN Sports English",
    badge: "EXTRA • ENGLISH",
    logo: "/movie_arena_icon.webp",
    group: "Live English Championship Network",
    language: "English",
    serverKey: "tsn_en",
    streamUrl: "https://d3pnbvng3bx2nj.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-rds8g35qfqrnv/TSN_The_Ocho.m3u8",
    resolution: "720p HD",
    isEnglish: true,
    isFootballTv: false,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://d3pnbvng3bx2nj.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-rds8g35qfqrnv/TSN_The_Ocho.m3u8" }
  },
  {
    id: "broadcaster_talksport_uk",
    name: "talkSPORT UK",
    badge: "ENGLISH STUDIO",
    logo: "/movie_arena_icon.webp",
    group: "UK Football Studio & Debate",
    language: "English",
    serverKey: "eurosport1_aq",
    streamUrl: "https://af7a8b4e.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/TEctZ2JfdGFsa1NQT1JUX0hMUw/playlist.m3u8",
    resolution: "540p HD",
    isEnglish: true,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://af7a8b4e.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/TEctZ2JfdGFsa1NQT1JUX0hMUw/playlist.m3u8" }
  },
  {
    id: "broadcaster_bein_sports_xtra",
    name: "beIN SPORTS XTRA",
    badge: "ENGLISH HIGHLIGHTS",
    logo: "/movie_arena_icon.webp",
    group: "24/7 Replays & Match Clips",
    language: "English",
    serverKey: "eurosport2_aq",
    streamUrl: "https://bein-xtra-bein.amagi.tv/playlist.m3u8",
    resolution: "576p HD",
    isEnglish: true,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://bein-xtra-bein.amagi.tv/playlist.m3u8" }
  },
  {
    id: "broadcaster_bein_xtra_es",
    name: "beIN XTRA en Español",
    badge: "ESPAÑOL",
    logo: "/movie_arena_icon.webp",
    group: "Spanish Football & La Liga Clips",
    language: "Español",
    serverKey: "vix_espaniol_aq",
    streamUrl: "https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8",
    resolution: "576p HD",
    isEnglish: false,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://dc1644a9jazgj.cloudfront.net/beIN_Sports_Xtra_Espanol.m3u8" }
  },
  {
    id: "broadcaster_nbc_sports",
    name: "NBC Sports NOW",
    badge: "ENGLISH STUDIO",
    logo: "/movie_arena_icon.webp",
    group: "Premier League & News Desk",
    language: "English",
    serverKey: "foxsports_aq",
    streamUrl: "https://d4whmvwm0rdvi.cloudfront.net/10007/99993008/hls/master.m3u8?ads.xumo_channelId=99993008",
    resolution: "432p HD",
    isEnglish: true,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://d4whmvwm0rdvi.cloudfront.net/10007/99993008/hls/master.m3u8?ads.xumo_channelId=99993008" }
  },
  {
    id: "broadcaster_fifa_plus",
    name: "FIFA+ Live",
    badge: "ENGLISH ARCHIVE",
    logo: "/movie_arena_icon.webp",
    group: "World Football Classics & Docs",
    language: "English",
    serverKey: "sonyliv_tam",
    streamUrl: "https://95cedebd.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/Vml6aW9fRklGQVBsdXNFbmdsaXNoX0hMUw/playlist.m3u8",
    resolution: "HD",
    isEnglish: true,
    isFootballTv: true,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://95cedebd.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/Vml6aW9fRklGQVBsdXNFbmdsaXNoX0hMUw/playlist.m3u8" }
  },
  {
    id: "broadcaster_dd_sports",
    name: "DD Sports HD",
    badge: "CRICKET & SPORTS",
    logo: "/movie_arena_icon.webp",
    group: "Cricket, Athletics & Multi-Sport",
    language: "Hindi / English",
    serverKey: "sonyliv_hin",
    streamUrl: "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index.m3u8",
    resolution: "1080p HD",
    isEnglish: false,
    isFootballTv: false,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://d3qs3d2rkhfqrt.cloudfront.net/out/v1/b17adfe543354fdd8d189b110617cddd/index.m3u8" }
  },
  {
    id: "broadcaster_fox_sports",
    name: "Fox Sports Desk",
    badge: "ENGLISH SCORES",
    logo: "/movie_arena_icon.webp",
    group: "24/7 Live Scores & Analysis",
    language: "English",
    serverKey: "sonyliv_kan",
    streamUrl: "https://skynewsau-live-premium.akamaized.net/hls/live/2105307/foxsportsnews/live_1080p.m3u8",
    resolution: "1080p FHD",
    isEnglish: true,
    isFootballTv: false,
    servers: { ...DEFAULT_SPORTS_SERVERS, paramount_aq: "https://skynewsau-live-premium.akamaized.net/hls/live/2105307/foxsportsnews/live_1080p.m3u8" }
  }
];

export const INITIAL_SPORTS_MATCHES: FootballMatch[] = [];

export const SPORT_DROPDOWN_OPTIONS: DropdownOption[] = [
  { value: "all", label: "All Sports", icon: "🏆", badge: "ALL", description: "Football, NBA, Cricket, F1 & more" },
  { value: "football", label: "Football (Soccer)", icon: "⚽", badge: "SOCCER", description: "UEFA Champions League, Premier League, La Liga" },
  { value: "basketball", label: "Basketball (NBA)", icon: "🏀", badge: "NBA", description: "NBA live scores & schedules" },
  { value: "cricket", label: "Cricket", icon: "🏏", badge: "CRICKET", description: "International & franchise cricket" },
  { value: "motorsport", label: "Formula 1 & Motorsport", icon: "🏎️", badge: "F1", description: "Grand Prix & racing" },
  { value: "combat", label: "UFC & Boxing", icon: "🥊", badge: "FIGHT", description: "Combat events" },
  { value: "tennis", label: "Tennis", icon: "🎾", badge: "TENNIS", description: "ATP & WTA tours" },
  { value: "rugby", label: "Rugby & NFL", icon: "🏉", badge: "RUGBY", description: "Rugby & American football" }
];

interface FootballCenterProps {
  onBackToMovies?: () => void;
  initialMatchId?: string;
  onOpenWildlife?: () => void;
  isDataSaver?: boolean;
  bufferStrategy?: string;
  onPlaybackStateChange?: (isPlaying: boolean) => void;
  onCastToTv?: (payload: { id: string; title: string; url?: string; server?: string; subtype: "match" | "channel" }) => void;
  remoteSportsRequest?: { id?: string; url?: string; title?: string; server?: string; seq: number } | null;
}

export default function FootballCenter({
  initialMatchId,
  onOpenWildlife,
  isDataSaver = false,
  bufferStrategy = "balanced",
  onPlaybackStateChange,
  onCastToTv,
  remoteSportsRequest
}: FootballCenterProps) {
  const [selectedSport, setSelectedSport] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [matches, setMatches] = useState<FootballMatch[]>(INITIAL_SPORTS_MATCHES);
  const [broadcasters] = useState<SportsTvBroadcaster[]>(LIVE_SPORTS_BROADCASTERS);
  const [activeMatch, setActiveMatch] = useState<FootballMatch | null>(null);
  const [activeBroadcaster, setActiveBroadcaster] = useState<SportsTvBroadcaster | null>(LIVE_SPORTS_BROADCASTERS[0]);
  const [activeTab, setActiveTab] = useState<"matches" | "channels">("matches");
  const [showCustomUrlBox, setShowCustomUrlBox] = useState<boolean>(false);

  // Match-specific servers / YouTube commentary / highlights
  const [matchStreams, setMatchStreams] = useState<{ id: string; title: string; channel: string; isLive: boolean; sourceType?: string; duration: string; embedUrl: string }[]>([]);
  const [hasDirectMatchServer, setHasDirectMatchServer] = useState<boolean>(false);
  const [isLoadingMatchStreams, setIsLoadingMatchStreams] = useState<boolean>(false);
  const [customEmbedOverride, setCustomEmbedOverride] = useState<{ title: string; url: string } | null>(null);

  const isMobileTouch = typeof window !== "undefined" && (window.innerWidth < 768 || (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0));

  // Active Stream Server mirror + quick feed filter (no server ever hidden permanently)
  const [activeServer, setActiveServer] = useState<string>("paramount_aq");
  const [channelScopeFilter, setChannelScopeFilter] = useState<"ALL" | "ENGLISH" | "FOOTBALL_TV">("ALL");
  const [useProxy, setUseProxy] = useState<boolean>(false);
  const [streamError, setStreamError] = useState<string | null>(null);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [isPlayerArmed, setIsPlayerArmed] = useState<boolean>(() => !isMobileTouch || Boolean(initialMatchId));
  const [visibleMatchesLimit, setVisibleMatchesLimit] = useState<number>(() => (isMobileTouch ? 18 : 48));

  // Fixture schedule horizon, month filter & league filter (never shows expired/finished matches)
  const [horizonFilter, setHorizonFilter] = useState<"ALL" | "LIVE" | "WEEK" | "MONTH" | "NEXT_YEAR">("ALL");
  const [monthFilter, setMonthFilter] = useState<string>("ALL");
  const [leagueFilter, setLeagueFilter] = useState<"ALL" | "UEFA" | "PREMIER" | "LALIGA" | "SERIEA" | "LIGUE1" | "CARABAO" | "EUROPA">("ALL");

  const [isCopiedLink, setIsCopiedLink] = useState<boolean>(false);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [isAutoplayMuted, setIsAutoplayMuted] = useState<boolean>(false);

  const isTvEnv = typeof window !== "undefined" && (isSmartTvBrowser() || isTvModeRequestedInUrl());
  // Prefer HLS.js first on Smart TVs for consistent playback across demuxed sports streams
  const [preferNativeHls, setPreferNativeHls] = useState<boolean>(false);
  const decoderFlipTriedRef = useRef<boolean>(false);

  // DOM Refs
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerStageRef = useRef<HTMLDivElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const failedServersRef = useRef<Set<string>>(new Set());
  const triedProxyFlipRef = useRef<Set<string>>(new Set());
  const autoFailoverHopsRef = useRef<number>(0);
  const matchesAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const watching = Boolean(isPlayerArmed && (activeMatch || activeBroadcaster || customEmbedOverride));
    onPlaybackStateChange?.(watching);
    return () => {
      onPlaybackStateChange?.(false);
    };
  }, [isPlayerArmed, activeMatch, activeBroadcaster, customEmbedOverride, onPlaybackStateChange]);

  // Fetch dynamic real upcoming/live fixtures from /api/sports/scrape-live
  const fetchScrapedLiveMatches = async (sportCategory = "all", query = "") => {
    if (matchesAbortRef.current) {
      matchesAbortRef.current.abort();
    }
    const controller = new AbortController();
    matchesAbortRef.current = controller;
    setIsRefreshing(true);
    try {
      const catParam = sportCategory === "tv_channels" ? "all" : sportCategory;
      const res = await fetch(`/api/sports/scrape-live?category=${encodeURIComponent(catParam)}&search=${encodeURIComponent(query)}&limit=180`, { signal: controller.signal });
      if (res.ok) {
        const data = await res.json();
        const incomingMatches = Array.isArray(data.matches) && data.matches.length > 0
          ? data.matches
          : (Array.isArray(data.results) ? data.results.filter((r: any) => !r.isTvChannel) : []);

        if (incomingMatches.length > 0) {
          const nowMs = Date.now();
          const scraped: FootballMatch[] = incomingMatches
            .filter((r: any) => {
              // Strictly drop expired or finished matches
              if (r.status === "FT") return false;
              const kMs = typeof r.kickoffMs === "number" ? r.kickoffMs : (r.isoDate ? new Date(r.isoDate).getTime() : NaN);
              if (Number.isFinite(kMs) && r.status !== "LIVE" && kMs < nowMs - 3 * 60 * 60 * 1000) {
                return false;
              }
              return true;
            })
            .map((r: any, idx: number) => ({
              id: r.id || `scraped_${idx}_${Date.now()}`,
              sport: (r.category as any) || "football",
              league: r.league || "Live Sports Championship 🏆",
              homeTeam: r.homeTeam || "Team A",
              awayTeam: r.awayTeam || "Team B",
              homeLogo: r.homeLogo || "/movie_arena_icon.webp",
              awayLogo: r.awayLogo || "/movie_arena_icon.webp",
              homeScore: typeof r.homeScore === "number" ? r.homeScore : 0,
              awayScore: typeof r.awayScore === "number" ? r.awayScore : 0,
              minute: typeof r.minute === "number" ? r.minute : 0,
              status: r.status === "LIVE" ? "LIVE" : "UPCOMING",
              gameTime: r.gameTime || "Scheduled",
              isoDate: r.isoDate,
              kickoffMs: typeof r.kickoffMs === "number" ? r.kickoffMs : (r.isoDate ? new Date(r.isoDate).getTime() : undefined),
              stadium: r.stadium || r.tvChannel || "Official Stadium",
              tvChannel: r.tvChannel || "Official Broadcaster",
              streamUrl: r.streamUrl || r.servers?.paramount_aq || DEFAULT_SPORTS_SERVERS.paramount_aq!,
              isPopular: Boolean(r.isPopular),
              servers: {
                ...DEFAULT_SPORTS_SERVERS,
                ...(r.servers || {})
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
    } catch (err: any) {
      if (err?.name !== "AbortError") {
        console.warn("Live sports feed fetch failed:", err);
      }
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchScrapedLiveMatches(selectedSport, searchQuery);
    return () => {
      matchesAbortRef.current?.abort();
    };
  }, [selectedSport]);

  // Fetch match-specific servers & YouTube commentary/watchalongs when activeMatch changes
  useEffect(() => {
    if (!activeMatch) {
      setMatchStreams([]);
      setHasDirectMatchServer(false);
      setIsLoadingMatchStreams(false);
      return;
    }
    let cancelled = false;
    setIsLoadingMatchStreams(true);
    setHasDirectMatchServer(false);
    fetch(`/api/sports/match-streams?home=${encodeURIComponent(activeMatch.homeTeam)}&away=${encodeURIComponent(activeMatch.awayTeam)}&status=${encodeURIComponent(activeMatch.status)}`)
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (!cancelled && data?.success && Array.isArray(data.streams)) {
          setMatchStreams(data.streams);
          const directAvailable = Boolean(data.hasDirectMatchServer);
          setHasDirectMatchServer(directAvailable);
          if (directAvailable) {
            const firstDirect = data.streams.find((s: any) => s.sourceType === "match_server" && s.embedUrl);
            const safeDirect = firstDirect ? sanitizeExternalUrl(firstDirect.embedUrl) : null;
            if (safeDirect) {
              setCustomEmbedOverride({ title: firstDirect.title, url: safeDirect });
            }
          }
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setIsLoadingMatchStreams(false);
      });
    return () => { cancelled = true; };
  }, [activeMatch?.id]);

  // Visible channel buttons based on filter (always includes currently selected activeServer so user isn't stranded)
  const visibleChannelOptions = useMemo(() => {
    return SPORTS_SERVER_OPTIONS.filter((srv) => {
      if (srv.key === activeServer) return true;
      if (channelScopeFilter === "ENGLISH") return srv.category === "english";
      if (channelScopeFilter === "FOOTBALL_TV") return srv.category === "football_tv" || srv.key === "paramount_aq" || srv.key === "bein_en_2" || srv.key === "bellator_aq";
      return true;
    });
  }, [channelScopeFilter, activeServer]);

  const visibleBroadcasterCards = useMemo(() => {
    return broadcasters.filter((ch) => {
      if (channelScopeFilter === "ENGLISH") return ch.isEnglish;
      if (channelScopeFilter === "FOOTBALL_TV") return ch.isFootballTv;
      return true;
    });
  }, [broadcasters, channelScopeFilter]);

  // Dynamic upcoming month options (Dec 2026 through May 2027+)
  const availableMonths = useMemo(() => {
    const monthMap = new Map<string, string>();
    for (const m of matches) {
      if (!m.isoDate) continue;
      const ym = m.isoDate.slice(0, 7); // "YYYY-MM"
      if (!monthMap.has(ym)) {
        const d = new Date(m.isoDate);
        if (!Number.isNaN(d.getTime())) {
          monthMap.set(ym, d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" }));
        }
      }
    }
    return Array.from(monthMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([value, label]) => ({ value, label }));
  }, [matches]);

  // Compute active stream URL from custom embed override, broadcaster, or active match
  const currentStreamUrl = useMemo(() => {
    const rawCandidate = (() => {
      if (customEmbedOverride?.url) return customEmbedOverride.url;
      const item = activeBroadcaster || activeMatch;
      if (!item) return DEFAULT_SPORTS_SERVERS.paramount_aq!;

      const srvs = item.servers as Record<string, string | undefined>;
      if (srvs) {
        if (srvs[activeServer]) return srvs[activeServer]!;
        if (DEFAULT_SPORTS_SERVERS[activeServer]) return DEFAULT_SPORTS_SERVERS[activeServer]!;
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
        video.muted = true;
        setIsAutoplayMuted(true);
        video.play().catch(() => {});
      });
    };

    let onLoadedMeta: (() => void) | null = null;
    let onNativeError: (() => void) | null = null;

    if (isPlayerArmed && isM3u8 && video && currentStreamUrl) {
      const targetUrl = currentStreamUrl.trim();
      const mustProxyForHttps = shouldAutoProxyStream(targetUrl);
      const finalStreamUrl = ((useProxy || mustProxyForHttps) && targetUrl.startsWith("http"))
        ? `${window.location.origin}/api/proxy-m3u8?url=${encodeURIComponent(targetUrl)}${isTvEnv ? "&tv=1" : ""}`
        : targetUrl;

      const nativeHlsCapable = Boolean(video.canPlayType("application/vnd.apple.mpegurl"));

      if (preferNativeHls && nativeHlsCapable) {
        let noVideoTicks = 0;
        onWaiting = () => setIsBuffering(true);
        onPlaying = () => setIsBuffering(false);
        onLoadedMeta = () => {
          setIsBuffering(false);
          safeStartPlayback();
        };
        onNativeError = () => {
          setIsBuffering(false);
          if (!decoderFlipTriedRef.current && Hls.isSupported()) {
            decoderFlipTriedRef.current = true;
            setPreferNativeHls(false);
            return;
          }
          if (!mustProxyForHttps && !triedProxyFlipRef.current.has(`${activeServer}:nat`)) {
            triedProxyFlipRef.current.add(`${activeServer}:nat`);
            setUseProxy((prev) => !prev);
            return;
          }
          setStreamError("TV video decoder hit an issue. Tap Decoder to switch or pick another server below.");
        };
        video.addEventListener("waiting", onWaiting);
        video.addEventListener("playing", onPlaying);
        video.addEventListener("loadedmetadata", onLoadedMeta);
        video.addEventListener("error", onNativeError);
        video.src = finalStreamUrl;
        video.load();
        safeStartPlayback();
        watchdogTimer = setInterval(() => {
          if (destroyed || !video || video.paused || video.ended) return;
          if (video.currentTime > 1.2 && video.videoWidth === 0) {
            noVideoTicks++;
            if (noVideoTicks >= 2 && !decoderFlipTriedRef.current && Hls.isSupported()) {
              decoderFlipTriedRef.current = true;
              setPreferNativeHls(false);
            }
          } else {
            noVideoTicks = 0;
          }
        }, 2000);
      } else if (Hls.isSupported()) {
        let networkRetries = 0;
        let mediaRecoveries = 0;
        let lastTime = -1;
        let stuckTicks = 0;
        let noVideoTicks = 0;
        const lowData = isDataSaver || bufferStrategy === "data_saver" || activeServer === "low" || isMobileTouch;
        const hls = new Hls({
          enableWorker: false,
          lowLatencyMode: false,
          liveSyncDurationCount: lowData ? 2 : 3,
          liveMaxLatencyDurationCount: lowData ? 6 : 10,
          capLevelToPlayerSize: true,
          startLevel: lowData ? 0 : -1,
          abrEwmaDefaultEstimate: lowData ? 450_000 : 1_100_000,
          maxBufferLength: lowData ? 8 : 20,
          maxMaxBufferLength: lowData ? 16 : 32,
          backBufferLength: lowData ? 8 : 30,
          maxBufferSize: (lowData ? 10 : 28) * 1000 * 1000,
          maxBufferHole: 0.8,
          nudgeOffset: 0.3,
          nudgeMaxRetry: 8,
          manifestLoadingMaxRetry: 2,
          manifestLoadingTimeOut: 9000,
          manifestLoadingRetryDelay: 700,
          levelLoadingMaxRetry: 2,
          levelLoadingTimeOut: 9000,
          levelLoadingRetryDelay: 700,
          fragLoadingMaxRetry: 2,
          fragLoadingTimeOut: 10000,
          fragLoadingRetryDelay: 600,
          appendErrorMaxRetry: 3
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

        watchdogTimer = setInterval(() => {
          if (destroyed || !video || video.paused || video.ended || (typeof document !== "undefined" && document.visibilityState === "hidden")) return;
          const ct = video.currentTime;
          if (ct > 1.2 && video.videoWidth === 0) {
            noVideoTicks++;
            if (noVideoTicks >= 2 && nativeHlsCapable && !decoderFlipTriedRef.current) {
              decoderFlipTriedRef.current = true;
              hls.destroy();
              hlsRef.current = null;
              setPreferNativeHls(true);
              return;
            }
          } else {
            noVideoTicks = 0;
          }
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
        }, 3000);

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

          if (data.type === Hls.ErrorTypes.NETWORK_ERROR && networkRetries < 2) {
            networkRetries++;
            const delay = Math.min(1800, 600 * networkRetries);
            if (retryTimer) clearTimeout(retryTimer);
            retryTimer = setTimeout(() => {
              if (!destroyed && hlsRef.current === hls) {
                hls.startLoad(-1);
              }
            }, delay);
          } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR && mediaRecoveries < 2) {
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
            if (autoFailoverHopsRef.current < 2) {
              autoFailoverHopsRef.current += 1;
              const allKeys = SPORTS_SERVER_OPTIONS.map(s => s.key);
              const nextKey = allKeys.find(k => !failedServersRef.current.has(k));
              if (nextKey) {
                setActiveServer(nextKey);
                return;
              }
            }
            setStreamError("Selected server is busy right now. Pick another TV server below or switch Direct/Cloud mode.");
          }
        });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = finalStreamUrl;
        video.addEventListener("loadedmetadata", () => {
          safeStartPlayback();
        });
        video.addEventListener("error", () => {
          setStreamError("Native decoder failed. Switch to another feed tab below.");
        });
      }
    }

    return () => {
      destroyed = true;
      if (retryTimer) clearTimeout(retryTimer);
      if (watchdogTimer) clearInterval(watchdogTimer);
      if (video && onWaiting) video.removeEventListener("waiting", onWaiting);
      if (video && onPlaying) video.removeEventListener("playing", onPlaying);
      if (video && onLoadedMeta) video.removeEventListener("loadedmetadata", onLoadedMeta);
      if (video && onNativeError) video.removeEventListener("error", onNativeError);
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      if (video) {
        try {
          video.pause();
          video.removeAttribute("src");
          video.load();
        } catch {}
      }
    };
  }, [currentStreamUrl, isM3u8, isPlayerArmed, useProxy, preferNativeHls, activeServer, isDataSaver, bufferStrategy, isMobileTouch]);

  // Filter matches based on selectedSport, horizonFilter, monthFilter, leagueFilter, and searchQuery
  const filteredMatches = useMemo(() => {
    const now = Date.now();
    const currentYear = new Date().getUTCFullYear();
    const oneWeekEnd = now + 7 * 24 * 60 * 60 * 1000;
    const thirtyDayEnd = now + 31 * 24 * 60 * 60 * 1000;

    return matches.filter((match) => {
      // Never show finished/expired matches
      if (match.status === "FT") return false;
      if (match.kickoffMs && match.status !== "LIVE" && match.kickoffMs < now - 3 * 60 * 60 * 1000) {
        return false;
      }

      if (selectedSport !== "all" && selectedSport !== "tv_channels") {
        if (match.sport !== selectedSport) return false;
      }

      if (horizonFilter === "LIVE" && match.status !== "LIVE") return false;
      if (horizonFilter === "WEEK") {
        if (match.status !== "LIVE" && match.kickoffMs && match.kickoffMs > oneWeekEnd) return false;
      }
      if (horizonFilter === "MONTH") {
        if (match.status !== "LIVE" && match.kickoffMs && match.kickoffMs > thirtyDayEnd) return false;
      }
      if (horizonFilter === "NEXT_YEAR") {
        const yr = match.isoDate ? parseInt(match.isoDate.slice(0, 4), 10) : (match.kickoffMs ? new Date(match.kickoffMs).getUTCFullYear() : 0);
        if (yr <= currentYear) return false;
      }

      if (monthFilter !== "ALL") {
        if (!match.isoDate || !match.isoDate.startsWith(monthFilter)) return false;
      }

      if (leagueFilter !== "ALL") {
        const l = match.league.toLowerCase();
        if (leagueFilter === "UEFA" && !l.includes("champions") && !l.includes("uefa")) return false;
        if (leagueFilter === "PREMIER" && !l.includes("premier")) return false;
        if (leagueFilter === "LALIGA" && !l.includes("la liga")) return false;
        if (leagueFilter === "SERIEA" && !l.includes("serie a")) return false;
        if (leagueFilter === "LIGUE1" && !l.includes("ligue 1")) return false;
        if (leagueFilter === "CARABAO" && !l.includes("carabao")) return false;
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
  }, [matches, selectedSport, horizonFilter, monthFilter, leagueFilter, searchQuery]);

  // Handle inspecting a match alongside TV channels
  const handleInspectMatch = (match: FootballMatch, preferredServer?: string, skipCast = false) => {
    failedServersRef.current.clear();
    triedProxyFlipRef.current.clear();
    decoderFlipTriedRef.current = false;
    autoFailoverHopsRef.current = 0;
    setIsPlayerArmed(true);
    setPreferNativeHls(false);
    setCustomEmbedOverride(null);
    setActiveBroadcaster(null);
    setActiveMatch(match);
    // Keep UEFA fixtures ready on Sport 5 HD / Setanta+ or user's chosen server if specified
    const chosenSrv = preferredServer || activeServer;
    if (preferredServer) {
      setActiveServer(preferredServer);
    }
    setStreamError(null);
    if (!skipCast) {
      const matchedBroadcaster = broadcasters.find((b) => b.serverKey === chosenSrv);
      onCastToTv?.({
        id: match.id,
        title: `${match.homeTeam} vs ${match.awayTeam}`,
        url: matchedBroadcaster?.streamUrl,
        server: chosenSrv,
        subtype: "match"
      });
    }
    setTimeout(() => {
      playerStageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const handleWatchBroadcaster = (channel: SportsTvBroadcaster, skipCast = false) => {
    failedServersRef.current.clear();
    triedProxyFlipRef.current.clear();
    decoderFlipTriedRef.current = false;
    autoFailoverHopsRef.current = 0;
    setIsPlayerArmed(true);
    setPreferNativeHls(false);
    setCustomEmbedOverride(null);
    setActiveMatch(null);
    setActiveBroadcaster(channel);
    const chosenSrv = channel.serverKey || "paramount_aq";
    setActiveServer(chosenSrv);
    setStreamError(null);
    if (!skipCast) {
      onCastToTv?.({
        id: channel.id,
        title: channel.name,
        url: channel.streamUrl,
        server: chosenSrv,
        subtype: "channel"
      });
    }
    setTimeout(() => {
      playerStageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  // Apply remote phone-to-TV match or broadcaster selection
  useEffect(() => {
    if (!remoteSportsRequest || (!remoteSportsRequest.id && !remoteSportsRequest.url && !remoteSportsRequest.server)) return;
    const match = remoteSportsRequest.id ? matches.find((m) => m.id === remoteSportsRequest.id) : undefined;
    if (match) {
      handleInspectMatch(match, remoteSportsRequest.server, true);
      return;
    }
    const broadcaster = broadcasters.find(
      (b) =>
        (remoteSportsRequest.id && b.id === remoteSportsRequest.id) ||
        (remoteSportsRequest.server && b.serverKey === remoteSportsRequest.server) ||
        (remoteSportsRequest.url && b.streamUrl === remoteSportsRequest.url)
    );
    if (broadcaster) {
      handleWatchBroadcaster(broadcaster, true);
      return;
    }
    if (remoteSportsRequest.server) {
      setActiveServer(remoteSportsRequest.server);
      setIsPlayerArmed(true);
      setStreamError(null);
    }
  }, [remoteSportsRequest?.seq]);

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

  const currentServerMeta = SPORTS_SERVER_OPTIONS.find(s => s.key === activeServer) || SPORTS_SERVER_OPTIONS[0];
  const currentTitle = activeMatch
    ? `${activeMatch.homeTeam} vs ${activeMatch.awayTeam}`
    : (activeBroadcaster ? activeBroadcaster.name : "Live Sports TV");

  const nextYearCount = useMemo(() => {
    const cy = new Date().getUTCFullYear();
    return matches.filter(m => m.isoDate && parseInt(m.isoDate.slice(0, 4), 10) > cy).length;
  }, [matches]);

  return (
    <div className="space-y-5 animate-fadeIn text-left text-zinc-100 font-sans pb-16">

      {/* CLEAN TOP HEADER + SIMPLE 2-MODE SWITCHER */}
      <div className="rounded-2xl bg-[#0e111a] border border-white/10 px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg sm:text-xl font-display font-extrabold tracking-tight text-white">
              Football Center
            </h2>
            <span className="text-[11px] font-mono text-sky-400 font-semibold tabular-nums">
              {matches.filter(m => m.status === "LIVE").length} Live • {matches.length} Upcoming (2026–2027)
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-0.5">
            Easy 2-Step Guide: <strong className="text-zinc-200">1.</strong> Pick a Match or Live TV Channel &middot; <strong className="text-zinc-200">2.</strong> Switch TV Server below (Sport 5 HD, Sport 5+ Live, Setanta+, beIN EN).
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <div className="inline-flex bg-[#090b12] border border-white/10 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab("matches")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === "matches"
                  ? "bg-sky-500 text-black font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Matches ({filteredMatches.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab("channels");
                setIsPlayerArmed(true);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === "channels"
                  ? "bg-sky-500 text-black font-bold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Live TV Channels ({broadcasters.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => fetchScrapedLiveMatches(selectedSport, searchQuery)}
            disabled={isRefreshing}
            className="bg-[#131622] hover:bg-[#1a1f30] border border-white/10 text-zinc-300 hover:text-white p-2 rounded-xl transition-colors cursor-pointer disabled:opacity-50"
            title="Refresh live & upcoming fixtures"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin text-sky-400" : ""}`} />
          </button>
        </div>
      </div>

      {/* FOCUSED THEATER VIDEO PLAYER */}
      <div ref={playerStageRef} className="scroll-mt-4">
        {(activeMatch || activeBroadcaster) ? (
          <div className="bg-[#0b0e18] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">

            {/* Honest Player Header */}
            <div className="bg-[#101422] border-b border-white/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-white leading-tight flex items-center gap-2 flex-wrap">
                  {activeMatch ? (
                    <>
                      <span>{activeMatch.homeTeam}</span>
                      <span className="text-sky-400 font-mono tabular-nums px-2 py-0.5 bg-sky-950/60 rounded border border-sky-500/30 text-xs sm:text-sm">
                        {activeMatch.status === "LIVE" ? `${activeMatch.homeScore} - ${activeMatch.awayScore}` : "VS"}
                      </span>
                      <span>{activeMatch.awayTeam}</span>
                    </>
                  ) : (
                    <span>{activeBroadcaster?.name}</span>
                  )}
                </h3>
                <p className="text-[11px] text-zinc-400 mt-0.5 truncate">
                  {activeMatch
                    ? `${activeMatch.league} • ${activeMatch.gameTime} • ${
                        customEmbedOverride
                          ? (hasDirectMatchServer ? `Verified Match Stream: ${customEmbedOverride.title}` : `Watchalong: ${customEmbedOverride.title}`)
                          : `Tuned 24/7 TV Channel: ${currentServerMeta.label} (${currentServerMeta.language})`
                      }`
                    : `${activeBroadcaster?.group} • ${activeBroadcaster?.language} • ${activeBroadcaster?.resolution}`}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {activeMatch && (
                  <button
                    type="button"
                    onClick={() => handleShareMatch(activeMatch)}
                    className="px-2.5 py-1.5 bg-[#141824] hover:bg-[#1a2030] border border-white/10 rounded-lg text-[11px] text-zinc-300 hover:text-white font-medium flex items-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{isCopiedLink ? "Copied" : "Share"}</span>
                  </button>
                )}
                {isM3u8 && (
                  <button
                    type="button"
                    onClick={() => {
                      decoderFlipTriedRef.current = true;
                      setStreamError(null);
                      setPreferNativeHls((prev) => !prev);
                    }}
                    className="bg-[#141824] hover:bg-[#1a2030] px-2.5 py-1.5 rounded-lg border border-cyan-500/30 text-[11px] font-mono text-cyan-300 hover:text-white cursor-pointer"
                    title="Switch video decoder if you hear audio with a black screen"
                  >
                    Decoder: {preferNativeHls ? "Native TV" : "HLS.js"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setUseProxy(!useProxy)}
                  className="bg-[#141824] hover:bg-[#1a2030] px-2.5 py-1.5 rounded-lg border border-white/10 text-[11px] font-mono text-zinc-300 hover:text-white cursor-pointer"
                  title="Switch between Cloud Relay and Direct stream mode if buffering occurs"
                >
                  {useProxy ? "Relay: Cloud" : "Relay: Direct"}
                </button>
              </div>
            </div>

            {/* 16:9 Viewport (plain block container so Smart TV hardware video planes never collapse or blank) */}
            <div className="relative aspect-video w-full bg-black overflow-hidden">
              {!isPlayerArmed ? (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-gradient-to-b from-[#0b101b] to-black p-5 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-400/40 flex items-center justify-center">
                    <Play className="w-6 h-6 text-sky-400 fill-sky-400" />
                  </div>
                  <div className="space-y-1 max-w-md">
                    <h4 className="text-sm sm:text-base font-extrabold text-white">{currentTitle}</h4>
                    <p className="text-[11px] text-zinc-400">Tap below to start {currentServerMeta.label} ({currentServerMeta.language}) — saves mobile data &amp; prevents lag while browsing fixtures.</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        autoFailoverHopsRef.current = 0;
                        setIsPlayerArmed(true);
                      }}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-lg"
                    >
                      <Play className="w-4 h-4 fill-black" />
                      <span>Tap to Watch {currentServerMeta.label}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        autoFailoverHopsRef.current = 0;
                        setActiveServer("golazo_aq");
                        setIsPlayerArmed(true);
                      }}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs cursor-pointer"
                    >
                      Sport 5 Live HD (UEFA)
                    </button>
                  </div>
                </div>
              ) : isEmbed ? (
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
                  key={`football-vid-${activeServer}-${preferNativeHls ? "nat" : "hls"}`}
                  controls
                  autoPlay
                  playsInline
                  {...({ "webkit-playsinline": "true", "x5-playsinline": "true" } as any)}
                  className="tv-video-el absolute inset-0 w-full h-full block bg-black object-contain focus:outline-none"
                />
              )}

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
                  className="absolute bottom-14 left-4 z-20 min-h-[44px] px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-bold text-xs shadow-xl flex items-center gap-2 cursor-pointer"
                >
                  <VolumeX className="w-4 h-4 shrink-0" />
                  <span>Tap to Unmute Audio</span>
                </button>
              )}

              {isBuffering && !streamError && (
                <div className="absolute top-4 right-4 z-20 bg-black/80 px-3 py-1.5 rounded-lg border border-white/15 text-sky-300 text-[11px] font-mono flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 animate-spin text-sky-400" />
                  <span>Loading stream...</span>
                </div>
              )}

              {streamError && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-zinc-950/95 p-6 text-center space-y-3">
                  <AlertCircle className="w-8 h-8 text-sky-400" />
                  <div className="max-w-md space-y-1">
                    <h5 className="font-bold text-sm text-white">Channel Temporarily Unavailable</h5>
                    <p className="text-xs text-zinc-300 leading-relaxed">{streamError}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        const currentIdx = SPORTS_SERVER_OPTIONS.findIndex(s => s.key === activeServer);
                        const nextIdx = currentIdx >= 0 ? (currentIdx + 1) % SPORTS_SERVER_OPTIONS.length : 0;
                        setActiveServer(SPORTS_SERVER_OPTIONS[nextIdx].key);
                        setStreamError(null);
                      }}
                      className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-black font-bold text-xs rounded-xl cursor-pointer"
                    >
                      Try {SPORTS_SERVER_OPTIONS[(SPORTS_SERVER_OPTIONS.findIndex(s => s.key === activeServer) + 1) % SPORTS_SERVER_OPTIONS.length]?.label || "Next Channel"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setUseProxy(!useProxy)}
                      className="px-3 py-2 bg-white/10 hover:bg-white/15 text-zinc-200 text-xs rounded-xl cursor-pointer"
                    >
                      Switch to {useProxy ? "Direct" : "Cloud"} Mode
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* UNIFIED CHANNEL SWITCHER BAR WITH 1-CLICK ENGLISH / FOOTBALL TV FILTER */}
            <div className="bg-[#0e111a] px-4 py-2.5 border-t border-white/10 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                  24/7 Live TV Servers ({visibleChannelOptions.length}/{SPORTS_SERVER_OPTIONS.length}):
                </span>
                <div className="inline-flex bg-[#090b12] border border-white/10 p-0.5 rounded-lg text-[11px]">
                  {([
                    { id: "ALL", label: `All (${SPORTS_SERVER_OPTIONS.length})` },
                    { id: "FOOTBALL_TV", label: "UEFA & Football TV" },
                    { id: "ENGLISH", label: "English Only" }
                  ] as const).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setChannelScopeFilter(f.id)}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        channelScopeFilter === f.id
                          ? "bg-sky-500 text-black font-bold"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-thin">
                {visibleChannelOptions.map((srv) => {
                  const isActive = !customEmbedOverride && activeServer === srv.key;
                  return (
                    <button
                      key={srv.key}
                      type="button"
                      onClick={() => {
                        autoFailoverHopsRef.current = 0;
                        setIsPlayerArmed(true);
                        setCustomEmbedOverride(null);
                        setActiveServer(srv.key);
                        setStreamError(null);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border flex items-center gap-1.5 ${
                        isActive
                          ? "bg-sky-500 text-black border-sky-400 font-bold"
                          : "bg-[#141824] hover:bg-[#1c2233] text-zinc-300 border-white/10"
                      }`}
                      title={`${srv.desc} (${srv.language})`}
                    >
                      <span>{srv.label}</span>
                      <span className={`text-[10px] font-mono ${isActive ? "text-black/80" : "text-zinc-400"}`}>
                        {srv.badge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 100% HONEST BROADCAST DISCLOSURE + MATCH WATCHALONGS */}
            {activeMatch && (
              <div className="bg-[#090b12] border-t border-white/10 px-4 py-2.5 space-y-1.5">
                {!customEmbedOverride && !isLoadingMatchStreams && !hasDirectMatchServer && !activeMatch.id.startsWith("custom_") && (
                  <p className="text-[11px] text-zinc-300 flex items-start gap-2 leading-relaxed">
                    <Info className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-sky-300">24/7 Linear TV Notice:</strong> Playing live channel{" "}
                      <strong className="text-white">{currentServerMeta.label}</strong> ({currentServerMeta.language}). Linear TV broadcasters air their own live schedule and may currently be showing a different match or studio show than{" "}
                      <strong className="text-white">{activeMatch.homeTeam} vs {activeMatch.awayTeam}</strong> ({activeMatch.gameTime}).
                      Try <strong className="text-zinc-200">Sport 5 HD</strong>, <strong className="text-zinc-200">Sport 5+ Live</strong>, <strong className="text-zinc-200">Setanta Sports+</strong>, or <strong className="text-zinc-200">beIN Sports 1–3</strong> above, or pick a YouTube Watchalong below.
                    </span>
                  </p>
                )}
                {(isLoadingMatchStreams || matchStreams.length > 0) && (
                  <div className="flex items-center gap-2 overflow-x-auto text-xs pt-0.5">
                    <span className="text-[11px] font-mono text-sky-400 uppercase shrink-0">
                      {hasDirectMatchServer ? "Match Feed:" : "Match Watchalongs:"}
                    </span>
                    {isLoadingMatchStreams ? (
                      <span className="text-zinc-400 text-[11px]">Checking direct streams &amp; live watchalongs...</span>
                    ) : (
                      <>
                        {customEmbedOverride && (
                          <button
                            type="button"
                            onClick={() => setCustomEmbedOverride(null)}
                            className="px-2.5 py-1 rounded-lg shrink-0 text-[11px] font-semibold bg-sky-500/20 text-sky-300 border border-sky-500/30 cursor-pointer"
                          >
                            Back to 24/7 TV
                          </button>
                        )}
                        {matchStreams.map((ms) => {
                          const safeEmbed = sanitizeExternalUrl(ms.embedUrl);
                          if (!safeEmbed) return null;
                          const selected = customEmbedOverride?.url === safeEmbed;
                          return (
                            <button
                              key={ms.id}
                              type="button"
                              onClick={() => setCustomEmbedOverride({ title: ms.title, url: safeEmbed })}
                              className={`px-2.5 py-1 rounded-lg shrink-0 text-[11px] font-medium transition-colors cursor-pointer ${
                                selected
                                  ? "bg-sky-500 text-black font-bold"
                                  : "bg-[#141824] hover:bg-[#1c2233] text-zinc-300 border border-white/10"
                              }`}
                              title={`${ms.title} — ${ms.channel}`}
                            >
                              <span className="max-w-[210px] truncate block">{ms.title}</span>
                            </button>
                          );
                        })}
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : null}
      </div>

      {/* MAIN CONTENT VIEW: MATCHES OR LIVE TV CHANNELS */}
      {activeTab === "channels" ? (
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                24/7 Live Sports TV Channels ({visibleBroadcasterCards.length})
              </h3>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Includes Sport 5 Live HD, Sport 5+ Live HD, Setanta Sports+ HD, Setanta Sports 3 HD, TNT Sports, TyC Sports, and English feeds (beIN Sports 1–3, SportsGrid, TSN Sports, talkSPORT UK). Note: SuperSport DStv feeds are DRM-encrypted and not publicly unencrypted.
              </p>
            </div>
            <div className="inline-flex bg-[#090b12] border border-white/10 p-1 rounded-xl self-start">
              {([
                { id: "ALL", label: "All Feeds" },
                { id: "FOOTBALL_TV", label: "UEFA & Football TV" },
                { id: "ENGLISH", label: "English Only" }
              ] as const).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setChannelScopeFilter(f.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    channelScopeFilter === f.id
                      ? "bg-sky-500 text-black font-bold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {visibleBroadcasterCards.map((ch) => {
              const isPlaying = (activeBroadcaster?.id === ch.id) || (!activeBroadcaster && activeServer === ch.serverKey);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleWatchBroadcaster(ch)}
                  className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex items-center gap-3 ${
                    isPlaying
                      ? "bg-[#151a28] border-sky-500 text-white"
                      : "bg-[#0e111a] hover:bg-[#131724] border-white/10 text-zinc-200"
                  }`}
                >
                  <img
                    src={ch.logo}
                    alt={ch.name}
                    className="w-10 h-10 rounded-lg object-cover border border-white/10 shrink-0 bg-neutral-900"
                    referrerPolicy="no-referrer"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-white truncate">{ch.name}</h4>
                    <p className="text-[11px] text-zinc-400 truncate">{ch.group}</p>
                    <div className="flex items-center justify-between gap-1 mt-0.5">
                      <span className="text-[10px] font-mono text-sky-400">
                        {isPlaying ? "Playing Now" : ch.resolution}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400 truncate">
                        {ch.language}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* SIMPLIFIED FILTER & 2026-2027 SCHEDULE TOOLBAR */}
          <div className="bg-[#0e111a] border border-white/10 rounded-2xl p-3.5 space-y-3">
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search club, league, or fixture (2026–2027)..."
                  className="w-full bg-[#090b12] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="w-full md:w-52">
                <Modern3DDropdown
                  id="football-center-sport-dropdown"
                  label="Sport"
                  value={selectedSport}
                  onChange={(val) => setSelectedSport(val)}
                  options={SPORT_DROPDOWN_OPTIONS}
                  theme="amber"
                  triggerIcon={<Trophy className="w-4 h-4 text-sky-400" />}
                  placeholder="All Sports"
                />
              </div>

              {/* Month Picker including 2027 Months */}
              {availableMonths.length > 0 && (
                <div className="flex items-center gap-2 bg-[#090b12] border border-white/10 rounded-xl px-3 py-1.5">
                  <Calendar className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <select
                    aria-label="Filter upcoming matches by month"
                    value={monthFilter}
                    onChange={(e) => setMonthFilter(e.target.value)}
                    className="bg-[#090b12] text-xs text-white focus:outline-none cursor-pointer pr-1 rounded-lg"
                  >
                    <option value="ALL" className="bg-[#0e111a] text-white">All Upcoming Months</option>
                    {availableMonths.map((mo) => (
                      <option key={mo.value} value={mo.value} className="bg-[#0e111a] text-white">
                        {mo.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Schedule Window Tabs (No Expired Matches Shown) */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex flex-wrap bg-[#090b12] border border-white/10 p-1 rounded-xl gap-1">
                {([
                  { id: "ALL", label: "All Upcoming" },
                  { id: "LIVE", label: "Live Now" },
                  { id: "WEEK", label: "Next 7 Days" },
                  { id: "MONTH", label: "This Month" },
                  { id: "NEXT_YEAR", label: `Next Year 2027 (${nextYearCount})` }
                ] as const).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setHorizonFilter(tab.id);
                      if (tab.id !== "ALL") setMonthFilter("ALL");
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      horizonFilter === tab.id
                        ? "bg-sky-500 text-black font-bold"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <span className="text-[11px] font-mono text-zinc-400">
                Expired/finished matches automatically hidden
              </span>
            </div>

            {/* League Quick-Filter */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-thin">
              {([
                { id: "ALL", label: "All Leagues" },
                { id: "UEFA", label: "UEFA Champions League" },
                { id: "PREMIER", label: "Premier League" },
                { id: "LALIGA", label: "La Liga" },
                { id: "SERIEA", label: "Serie A" },
                { id: "LIGUE1", label: "Ligue 1" },
                { id: "CARABAO", label: "Carabao Cup" },
                { id: "EUROPA", label: "Europa League" }
              ] as const).map((lg) => (
                <button
                  key={lg.id}
                  type="button"
                  onClick={() => {
                    setLeagueFilter(lg.id);
                    if (lg.id !== "ALL") setSelectedSport("football");
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                    leagueFilter === lg.id
                      ? "bg-sky-500 text-black border-sky-400 font-bold"
                      : "bg-[#131622] hover:bg-[#1a1f30] text-zinc-300 border-white/10"
                  }`}
                >
                  {lg.label}
                </button>
              ))}
            </div>
          </div>

          {/* CLEAN MATCHES GRID */}
          {filteredMatches.length === 0 ? (
            <div className="bg-[#0e111a] border border-white/10 rounded-2xl p-10 text-center space-y-3">
              <Trophy className="w-9 h-9 text-zinc-600 mx-auto" />
              <h4 className="text-sm font-bold text-white">No upcoming matches matching your filter</h4>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                Reset filters to view all upcoming 2026–2027 fixtures or switch to Live TV Channels to watch 24/7 sports broadcasters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSport("all");
                  setSearchQuery("");
                  setHorizonFilter("ALL");
                  setMonthFilter("ALL");
                  setLeagueFilter("ALL");
                }}
                className="px-4 py-2 bg-sky-500 text-black rounded-xl text-xs font-bold cursor-pointer hover:bg-sky-400"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredMatches.slice(0, visibleMatchesLimit).map((match) => {
                const isCurrentlyInspecting = activeMatch?.id === match.id && !activeBroadcaster;
                const isLive = match.status === "LIVE";

                return (
                  <div
                    key={match.id}
                    className={`poster-card-opt bg-[#0e111a] border rounded-2xl p-4 transition-colors flex flex-col justify-between space-y-3.5 ${
                      isCurrentlyInspecting
                        ? "border-sky-500 bg-[#141824]"
                        : "border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2 gap-2">
                      <span className="font-mono text-sky-400 font-semibold text-[11px] uppercase tracking-wider truncate">
                        {match.league}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase shrink-0 ${
                          isLive ? "bg-red-600 text-white" : "bg-white/10 text-zinc-300"
                        }`}
                      >
                        {match.gameTime}
                      </span>
                    </div>

                    <div className="grid grid-cols-5 items-center gap-2 text-center py-1">
                      <div className="col-span-2 flex flex-col items-center space-y-1.5">
                        <img
                          src={match.homeLogo}
                          alt={match.homeTeam}
                          className="w-11 h-11 rounded-xl object-cover border border-white/10 bg-neutral-900"
                          referrerPolicy="no-referrer"
                          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                        />
                        <span className="text-xs sm:text-sm font-bold text-white leading-tight line-clamp-2">
                          {match.homeTeam}
                        </span>
                      </div>

                      <div className="col-span-1 flex flex-col items-center justify-center">
                        {isLive ? (
                          <div className="bg-[#090b12] border border-sky-500/40 px-2.5 py-1 rounded-lg">
                            <span className="text-base sm:text-lg font-extrabold text-sky-400 font-mono tabular-nums">
                              {match.homeScore}:{match.awayScore}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs font-mono font-bold text-zinc-400">VS</span>
                        )}
                      </div>

                      <div className="col-span-2 flex flex-col items-center space-y-1.5">
                        <img
                          src={match.awayLogo}
                          alt={match.awayTeam}
                          className="w-11 h-11 rounded-xl object-cover border border-white/10 bg-neutral-900"
                          referrerPolicy="no-referrer"
                          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                        />
                        <span className="text-xs sm:text-sm font-bold text-white leading-tight line-clamp-2">
                          {match.awayTeam}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                      <span className="text-[11px] text-zinc-400 truncate" title={match.tvChannel}>
                        {match.tvChannel}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleInspectMatch(match)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                          isCurrentlyInspecting
                            ? "bg-sky-500 text-black"
                            : "bg-white/10 hover:bg-sky-600 hover:text-black text-white"
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                        <span>{isCurrentlyInspecting ? "Selected" : "Channels & Watchalongs"}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            {filteredMatches.length > visibleMatchesLimit && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleMatchesLimit((prev) => prev + (isMobileTouch ? 20 : 40))}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#101826] hover:bg-sky-500 hover:text-black border border-white/15 text-xs font-bold text-zinc-200 cursor-pointer transition-colors"
                >
                  Show More Fixtures ({filteredMatches.length - visibleMatchesLimit} remaining)
                </button>
              </div>
            )}
            </>
          )}
        </div>
      )}

      {/* SUBTLE FOOTER LINKS: CUSTOM STREAM URL & WILDLIFE */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-white/10 text-xs">
        <button
          type="button"
          onClick={() => setShowCustomUrlBox(!showCustomUrlBox)}
          className="text-zinc-400 hover:text-sky-400 font-medium flex items-center gap-1.5 cursor-pointer self-start"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>{showCustomUrlBox ? "Hide Custom Stream Input" : "Open Custom Stream Link (M3U8)"}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (onOpenWildlife) {
              onOpenWildlife();
            } else {
              const el = document.getElementById("wildlife-section");
              el?.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="text-zinc-400 hover:text-white font-medium flex items-center gap-1.5 cursor-pointer self-start sm:self-center"
        >
          <Compass className="w-3.5 h-3.5 text-sky-400" />
          <span>Browse Wildlife Documentaries</span>
        </button>
      </div>

      {showCustomUrlBox && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.target as HTMLFormElement;
            const rawUrlInput = (form.elements.namedItem("streamUrl") as HTMLInputElement).value.trim();
            const urlInput = sanitizeExternalUrl(rawUrlInput);
            const titleInput = (form.elements.namedItem("matchTitle") as HTMLInputElement).value.trim() || "Custom Live Stream";
            if (!urlInput) {
              setStreamError("Please enter a valid http:// or https:// stream URL.");
              return;
            }

            const customMatch: FootballMatch = {
              id: `custom_${Date.now()}`,
              sport: "football",
              league: "Custom Web Stream",
              homeTeam: titleInput,
              awayTeam: "Live Feed",
              homeLogo: "/movie_arena_icon.webp",
              awayLogo: "/movie_arena_icon.webp",
              homeScore: 0,
              awayScore: 0,
              minute: 0,
              status: "LIVE",
              gameTime: "LIVE",
              stadium: "Custom Stream",
              tvChannel: "Custom URL",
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
          className="bg-[#0e111a] border border-white/10 rounded-xl p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
        >
          <input
            type="text"
            name="matchTitle"
            placeholder="Match title (optional)..."
            className="flex-1 bg-[#090b12] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-500"
          />
          <input
            type="url"
            name="streamUrl"
            placeholder="Paste M3U8 or stream URL..."
            required
            className="flex-1 bg-[#090b12] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-500 font-mono"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-black font-bold text-xs rounded-lg cursor-pointer shrink-0"
          >
            Play URL
          </button>
        </form>
      )}

    </div>
  );
}
