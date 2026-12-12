import React from "react";
import KidsTvShowCatalog from "./KidsTvShowCatalog";
import { DISNEY_JUNIOR_SHOWS } from "../data/disneyJuniorShowsData";
import { TvShowItem } from "../data/nickelodeonShowsData";

interface JKidsShowsCatalogProps {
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

export default function JKidsShowsCatalog({
  currentEmbedServer,
  updateEmbedServer,
  onDownloadMedia,
  onPlayEpisode
}: JKidsShowsCatalogProps) {
  return (
    <KidsTvShowCatalog
      network="J Kids"
      title="J KIDS UNIVERSE (DISNEY JUNIOR, CARTOON NETWORK, DISNEY XD & BOOMERANG)"
      subtitle="Browse and stream all iconic kids shows from Disney Junior, Cartoon Network, Disney XD, and Boomerang!"
      shows={DISNEY_JUNIOR_SHOWS}
      currentEmbedServer={currentEmbedServer}
      updateEmbedServer={updateEmbedServer}
      onDownloadMedia={onDownloadMedia}
      onPlayEpisode={onPlayEpisode}
    />
  );
}
