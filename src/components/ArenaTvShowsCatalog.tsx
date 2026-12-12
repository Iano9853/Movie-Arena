import React from "react";
import KidsTvShowCatalog from "./KidsTvShowCatalog";
import { NICKELODEON_SHOWS, TvShowItem } from "../data/nickelodeonShowsData";

interface ArenaTvShowsCatalogProps {
  currentEmbedServer?: string;
  updateEmbedServer?: (server: string) => void;
  onDownloadMedia?: (media: {
    title: string;
    media_type: "movie" | "tv" | "anime" | "cartoon" | "swahili";
    season?: number;
    episode?: number;
  }) => void;
  onPlayEpisode: (show: TvShowItem, seasonNumber: number, episodeNumber: number, server?: string) => void;
}

export default function ArenaTvShowsCatalog({
  currentEmbedServer,
  updateEmbedServer,
  onDownloadMedia,
  onPlayEpisode
}: ArenaTvShowsCatalogProps) {
  return (
    <KidsTvShowCatalog
      network="Nickelodeon"
      title="ARENA TV & NICKELODEON COMPLETE ARCHIVE"
      subtitle="Browse and stream all legendary Arena TV and Nickelodeon shows, full seasons, and episodes from 2009 to present!"
      shows={NICKELODEON_SHOWS}
      currentEmbedServer={currentEmbedServer}
      updateEmbedServer={updateEmbedServer}
      onDownloadMedia={onDownloadMedia}
      onPlayEpisode={onPlayEpisode}
    />
  );
}
