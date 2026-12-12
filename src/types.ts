export interface Movie {
  id: number;
  title: string;
  name?: string; // For TV shows
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  first_air_date?: string; // For TV shows
  vote_average: number;
  runtime?: number;
  genres?: Array<{ id: number; name: string }>;
  tagline?: string;
  status?: string;
  number_of_seasons?: number;
  imdb_id?: string;
  videoUrl?: string;
}

export interface LocalMovie {
  id: string;
  title: string;
  dj: string;
  thumbnail: string;
  description: string;
  youtubeId: string;
  category: string;
  views: string;
  duration: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: string;
  thumbnail: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface AIMovieRecommendation {
  title: string;
  year: string;
  genre: string;
  reasonToWatch: string;
  tmdbQuerySearch: string;
}

export interface Playlist {
  id: string;
  name: string;
  songs: Song[];
}

export interface MoviePlaylist {
  id: string;
  name: string;
  movies: any[]; // Supports both Movie and LocalMovie
}

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  role: "customer" | "employee" | "admin";
  subscriptionType: "trial" | "premium";
  status: "active" | "pending_approval" | "rejected";
  trialExpiry: string;
  premiumExpiry: string;
  points: number;
  referralCode?: string;
  referredBy?: string;
  assignedStaffUid?: string;
  playlists?: Playlist[];
  moviePlaylists?: MoviePlaylist[];
  favorites?: string[]; // array of ids
  activeDevices?: string[];
  lastActiveAt?: string;
}

export interface CouplingRoom {
  id: string;
  hostUid: string;
  hostName: string;
  mediaId: string;
  mediaType: "movie" | "tv";
  title: string;
  playbackState: "playing" | "paused";
  currentTime: number;
  updatedAt: string;
  members: string[];
  createdAt?: string;
}

export interface PaymentVerification {
  id: string;
  userUid: string;
  userName: string;
  userEmail: string;
  amountPaid: number;
  screenshotUrl: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  userUid: string;
  userEmail: string;
  message: string;
  response?: string;
  assignedToUid?: string;
  status: "open" | "resolved";
  createdAt: string;
}

export interface WatchHistoryItem {
  id: string;
  mediaId: number | string;
  title: string;
  type: "movie" | "tv" | "music" | "animations";
  posterPath?: string | null;
  thumbnail?: string;
  season?: number;
  episode?: number;
  progress?: number;
  updatedAt: string;
  mediaDetails: any;
}

export interface LiveMatch {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
  homeScore: number;
  awayScore: number;
  minute: number;
  status: "LIVE" | "UPCOMING" | "HT" | "FT";
  league: string;
  streamUrl: string;
  isPopular: boolean;
  gameTime?: string;
  tvChannel?: string;
  servers?: Record<string, string>;
  isLiveTVChannel?: boolean;
  sportCategory?: string;
}


