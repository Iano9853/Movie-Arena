export interface Episode {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  durationSeconds: number;
  thumbnail: string;
  season?: number;
  episodeNumber?: number;
  tmdbId?: number;
}

export interface Show {
  id: string;
  title: string;
  description: string;
  category: "Arena TV" | "Arena Kids";
  thumbnail: string;
  episodes: Episode[];
  tmdbId?: number;
}

export interface PlaylistItem {
  type: "show" | "break";
  title: string;
  description: string;
  videoUrl?: string;
  durationSeconds: number;
  thumbnail: string;
  showTitle: string;
  season?: number;
  episodeNumber?: number;
  tmdbId?: number;
  totalEpisodesInSeason?: number;
}

// Complete 12 Nickelodeon & Teen TV Series for Arena TV Network
export const ARENA_SHOWS: Show[] = [
  {
    id: "henry-danger",
    title: "Henry Danger",
    description: "Henry Hart, a normal 13-year-old boy, lands a part-time job as Kid Danger, the sidekick-in-training to Captain Man, Swellview's resident superhero, keeping his secret safe from family and friends.",
    category: "Arena TV",
    thumbnail: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=400&q=80",
    tmdbId: 61852,
    episodes: [
      {
        id: "hd-e1",
        title: "The Danger Begins (Part 1)",
        description: "Henry Hart gets a part-time job as Kid Danger, the sidekick-in-training to Swellview's super crime-fighter Captain Man.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 1,
        tmdbId: 61852
      },
      {
        id: "hd-e2",
        title: "The Danger Begins (Part 2)",
        description: "Henry learns the ropes of being Kid Danger and faces his first real supervillain threat under Captain Man's wing.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 2,
        tmdbId: 61852
      }
    ]
  },
  {
    id: "game-shakers",
    title: "Game Shakers",
    description: "Babe and Kenzie's 7th-grade science project turns into a multi-million-dollar gaming company, partnering with rap superstar Double G.",
    category: "Arena TV",
    thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80",
    tmdbId: 64264,
    episodes: [
      {
        id: "gs-e1",
        title: "Sky Whale (Part 1)",
        description: "Babe and Kenzie create a mobile game called Sky Whale that becomes a viral mega-hit overnight.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 1,
        tmdbId: 64264
      }
    ]
  },
  {
    id: "nicky-ricky-dicky-dawn",
    title: "Nicky, Ricky, Dicky & Dawn",
    description: "Quadruplets with distinctly different personalities navigate growing up together while trying to get along as a family.",
    category: "Arena TV",
    thumbnail: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=400&q=80",
    tmdbId: 61854,
    episodes: [
      {
        id: "nrdd-e1",
        title: "Pilot: Quad-Ventures",
        description: "The quadruplets get into an epic argument over who gets to pick the family dog and house rules.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 1,
        tmdbId: 61854
      }
    ]
  },
  {
    id: "the-thundermans",
    title: "The Thundermans",
    description: "A family of suburban superheroes must try to keep their superpowers under wraps while living normal lives in Hiddenville.",
    category: "Arena TV",
    thumbnail: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?auto=format&fit=crop&w=400&q=80",
    tmdbId: 58981,
    episodes: [
      {
        id: "tt-e1",
        title: "Adventures in Babysitting",
        description: "Phoebe and Max must babysit their younger siblings, but their superhero antics quickly spiral out of control.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 1,
        tmdbId: 58981
      }
    ]
  },
  {
    id: "sam-and-cat",
    title: "Sam & Cat",
    description: "Feisty Sam Puckett and eccentric Cat Valentine become roommates and start an adventurous babysitting business together.",
    category: "Arena TV",
    thumbnail: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&q=80",
    tmdbId: 45666,
    episodes: [
      {
        id: "sc-e1",
        title: "#Pilot",
        description: "Sam and Cat meet unexpectedly and form a hilarious babysitting agency in Los Angeles.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 1,
        tmdbId: 45666
      }
    ]
  },
  {
    id: "the-loud-house",
    title: "The Loud House",
    description: "Lincoln Loud, the middle child and only boy in a family of eleven children, finds creative ways to survive in a chaotic household.",
    category: "Arena Kids",
    thumbnail: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=400&q=80",
    tmdbId: 68073,
    episodes: [
      {
        id: "lh-e1",
        title: "Left in the Dark",
        description: "Lincoln tries to watch the season finale of his favorite show, but his ten sisters keep getting in the way.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 1,
        tmdbId: 68073
      }
    ]
  },
  {
    id: "knight-squad",
    title: "Knight Squad",
    description: "At a magical school for knights in training, two mismatched students form an alliance to keep each other's secrets while aiming for knighthood.",
    category: "Arena TV",
    thumbnail: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=400&q=80",
    tmdbId: 75419,
    episodes: [
      {
        id: "ks-e1",
        title: "Opening Knight",
        description: "Arc and Ciara join forces at Knight School in Astoria to battle rival squads and protect the kingdom.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 1,
        tmdbId: 75419
      }
    ]
  },
  {
    id: "icarly",
    title: "iCarly",
    description: "Carly Shay hosts a famous web show with her best friends Sam and Freddie, creating viral comedy sketches from her Seattle apartment.",
    category: "Arena TV",
    thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80",
    tmdbId: 5371,
    episodes: [
      {
        id: "ic-e1",
        title: "iPilot",
        description: "Carly and Sam accidentally launch a webcast that instantly goes viral across America.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 1,
        tmdbId: 5371
      }
    ]
  },
  {
    id: "tmnt-2012",
    title: "Teenage Mutant Ninja Turtles (2012)",
    description: "Leo, Raph, Donnie, and Mikey emerge from the sewers of NYC to fight Kraang, Shredder, and dangerous mutant threats.",
    category: "Arena TV",
    thumbnail: "https://images.unsplash.com/photo-1568832359672-e36cf5d74f54?auto=format&fit=crop&w=400&q=80",
    tmdbId: 51817,
    episodes: [
      {
        id: "tmnt-e1",
        title: "Rise of the Turtles (Part 1)",
        description: "The Ninja Turtles venture above ground for the first time on their 15th birthday and encounter Kraang robots.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 1,
        tmdbId: 51817
      }
    ]
  },
  {
    id: "sanjay-and-craig",
    title: "Sanjay and Craig",
    description: "12-year-old Sanjay and his talking pet snake Craig embark on hilarious suburban misadventures in Lundgren.",
    category: "Arena Kids",
    thumbnail: "https://images.unsplash.com/photo-1534361960057-19889db98d18?auto=format&fit=crop&w=400&q=80",
    tmdbId: 61520,
    episodes: [
      {
        id: "sac-e1",
        title: "Brett Venom MD",
        description: "Sanjay and Craig sneak into a hospital to watch the world's first live human heart transplant.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 1,
        tmdbId: 61520
      }
    ]
  },
  {
    id: "school-of-rock",
    title: "School of Rock",
    description: "A quirky substitute teacher turns a class of overachieving prep school students into a secret rock 'n' roll band.",
    category: "Arena TV",
    thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80",
    tmdbId: 65876,
    episodes: [
      {
        id: "sor-e1",
        title: "Come Together",
        description: "Mr. Finn secretly recruits his prep students to form a rock band for the local Battle of the Bands competition.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 1,
        tmdbId: 65876
      }
    ]
  },
  {
    id: "bella-and-the-bulldogs",
    title: "Bella and the Bulldogs",
    description: "Cheerleader Bella Dawson's life takes an unexpected turn when she becomes the new quarterback for her middle school football team.",
    category: "Arena TV",
    thumbnail: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=400&q=80",
    tmdbId: 62725,
    episodes: [
      {
        id: "bb-e1",
        title: "New Quarterback",
        description: "Bella proves her arm strength and earns the starting quarterback spot on the Silverado Bulldogs.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=400&q=80",
        season: 1,
        episodeNumber: 1,
        tmdbId: 62725
      }
    ]
  }
];

// Multi-episode TV Station catalog for Arena TV (cycles shows AND episodes automatically)
export const PLAYLIST_CYCLE: PlaylistItem[] = [
  {
    type: "show",
    title: "Henry Danger",
    description: "Henry Hart lands a part-time job as Kid Danger.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=400&q=80",
    showTitle: "Henry Danger",
    season: 1,
    episodeNumber: 1,
    tmdbId: 61852,
    totalEpisodesInSeason: 26
  },
  {
    type: "show",
    title: "The Thundermans",
    description: "Phoebe and Max balance superpowers and family life in Hiddenville.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=400&q=80",
    showTitle: "The Thundermans",
    season: 1,
    episodeNumber: 1,
    tmdbId: 58981,
    totalEpisodesInSeason: 20
  },
  {
    type: "show",
    title: "Game Shakers",
    description: "Babe and Kenzie build a viral mobile gaming empire.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400&q=80",
    showTitle: "Game Shakers",
    season: 1,
    episodeNumber: 1,
    tmdbId: 64264,
    totalEpisodesInSeason: 25
  },
  {
    type: "show",
    title: "iCarly",
    description: "Carly and Sam launch a viral web show in Seattle.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=80",
    showTitle: "iCarly",
    season: 1,
    episodeNumber: 1,
    tmdbId: 5371,
    totalEpisodesInSeason: 25
  },
  {
    type: "show",
    title: "Nicky, Ricky, Dicky & Dawn",
    description: "The quads face off in an epic house rule showdown.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=400&q=80",
    showTitle: "Nicky, Ricky, Dicky & Dawn",
    season: 1,
    episodeNumber: 1,
    tmdbId: 61854,
    totalEpisodesInSeason: 20
  },
  {
    type: "show",
    title: "Sam & Cat",
    description: "Sam and Cat team up for a wild babysitting business in LA.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
    showTitle: "Sam & Cat",
    season: 1,
    episodeNumber: 1,
    tmdbId: 45666,
    totalEpisodesInSeason: 35
  },
  {
    type: "show",
    title: "The Loud House",
    description: "Lincoln Loud navigates life with his ten sisters.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80",
    showTitle: "The Loud House",
    season: 1,
    episodeNumber: 1,
    tmdbId: 68073,
    totalEpisodesInSeason: 26
  },
  {
    type: "show",
    title: "Knight Squad",
    description: "Arc and Ciara team up at Knight School in Astoria.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=400&q=80",
    showTitle: "Knight Squad",
    season: 1,
    episodeNumber: 1,
    tmdbId: 75419,
    totalEpisodesInSeason: 20
  },
  {
    type: "show",
    title: "Teenage Mutant Ninja Turtles (2012)",
    description: "The Ninja Turtles emerge from the sewers to battle Kraang.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80",
    showTitle: "Teenage Mutant Ninja Turtles (2012)",
    season: 1,
    episodeNumber: 1,
    tmdbId: 51817,
    totalEpisodesInSeason: 26
  },
  {
    type: "show",
    title: "School of Rock",
    description: "Mr. Finn secretly turns prep school students into a rock band.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&q=80",
    showTitle: "School of Rock",
    season: 1,
    episodeNumber: 1,
    tmdbId: 65876,
    totalEpisodesInSeason: 12
  },
  {
    type: "show",
    title: "Bella and the Bulldogs",
    description: "Cheerleader Bella Dawson becomes the starting quarterback.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=400&q=80",
    showTitle: "Bella and the Bulldogs",
    season: 1,
    episodeNumber: 1,
    tmdbId: 62725,
    totalEpisodesInSeason: 20
  },
  {
    type: "show",
    title: "SpongeBob SquarePants",
    description: "SpongeBob lands his dream fry cook job at the Krusty Krab.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80",
    showTitle: "SpongeBob SquarePants",
    season: 1,
    episodeNumber: 1,
    tmdbId: 387,
    totalEpisodesInSeason: 20
  }
];

export interface KidsLiveStreamFeed {
  id: string;
  name: string;
  badge: string;
  streamUrl: string;
}

// Verified 24/7 Live Nickelodeon & Teen Broadcast HLS Feeds for Arena TV
export const ARENA_TV_LIVE_HLS_FEEDS: KidsLiveStreamFeed[] = [
  {
    id: "nickelodeon_live_hd",
    name: "Nickelodeon Live HD",
    badge: "NICK LIVE HLS",
    streamUrl: "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/nickelodeon/live.livx/playlist.m3u8"
  },
  {
    id: "nick_jr_live",
    name: "Nick Jr. Live HD",
    badge: "NICK JR HLS",
    streamUrl: "https://streaming.onnethn.com/NICK_JR/playlist.m3u8"
  },
  {
    id: "nicktoons_1080p",
    name: "Nicktoons Live 1080p",
    badge: "NICKTOONS HD",
    streamUrl: "http://41.205.93.154/NICKTOONS/index.m3u8"
  },
  {
    id: "disney_channel_hd",
    name: "Disney Channel Live HD",
    badge: "DISNEY HD",
    streamUrl: "http://4.30.180.36:8420/disneychannel/index.m3u8?token=test"
  },
  {
    id: "disney_junior_hd",
    name: "Disney Junior Live HD",
    badge: "DISNEY JR HD",
    streamUrl: "http://88.212.15.50/live/test_disney_junior/playlist.m3u8"
  },
  {
    id: "pbs_kids_live",
    name: "PBS Kids Live 720p",
    badge: "PBS KIDS HD",
    streamUrl: "https://livestream.pbskids.org/out/v1/14507d931bbe48a69287e4850e53443c/est.m3u8"
  }
];

export const ARENA_KIDS_LIVE_HLS_FEEDS: KidsLiveStreamFeed[] = [
  {
    id: "disney_junior_kids",
    name: "Disney Junior Live HD",
    badge: "DISNEY JR HD",
    streamUrl: "http://88.212.15.50/live/test_disney_junior/playlist.m3u8"
  },
  {
    id: "nick_jr_kids",
    name: "Nick Jr. 24/7 Live HD",
    badge: "NICK JR HLS",
    streamUrl: "https://streaming.onnethn.com/NICK_JR/playlist.m3u8"
  },
  {
    id: "nickelodeon_kids",
    name: "Nickelodeon Live HD",
    badge: "NICK LIVE HLS",
    streamUrl: "https://r.eu.cdn-redge.media/livehls/oeu/mt/live/nickelodeon/live.livx/playlist.m3u8"
  },
  {
    id: "disney_channel_kids",
    name: "Disney Channel Live HD",
    badge: "DISNEY HD",
    streamUrl: "https://wer.hopslan.com/disneyX/index.m3u8"
  },
  {
    id: "nicktoons_kids",
    name: "Nicktoons Live 1080p",
    badge: "NICKTOONS HD",
    streamUrl: "http://41.205.93.154/NICKTOONS/index.m3u8"
  },
  {
    id: "kids_pbs_live",
    name: "PBS Kids Live 720p",
    badge: "FAMILY KIDS HD",
    streamUrl: "https://livestream.pbskids.org/out/v1/14507d931bbe48a69287e4850e53443c/est.m3u8"
  },
  {
    id: "kids_cartoon_cartoons",
    name: "Cartoon Cartoons 24/7",
    badge: "RETRO TOONS",
    streamUrl: "https://cartooncartoons.thatsoretro.com/hls/stream.m3u8"
  }
];

export const ARENA_KIDS_PLAYLIST_CYCLE: PlaylistItem[] = [
  {
    type: "show",
    title: "SpongeBob SquarePants",
    description: "SpongeBob applies for his dream job as a fry cook at the Krusty Krab in Bikini Bottom.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80",
    showTitle: "SpongeBob SquarePants",
    season: 1,
    episodeNumber: 1,
    tmdbId: 387,
    totalEpisodesInSeason: 20
  },
  {
    type: "show",
    title: "The Loud House",
    description: "Lincoln Loud tries to watch his favorite show before his ten sisters interrupt the fun.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=400&q=80",
    showTitle: "The Loud House",
    season: 1,
    episodeNumber: 1,
    tmdbId: 68073,
    totalEpisodesInSeason: 26
  },
  {
    type: "show",
    title: "Bluey",
    description: "Bluey and Bingo play hilarious imaginative games with Mum and Dad.",
    durationSeconds: 720,
    thumbnail: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=400&q=80",
    showTitle: "Bluey",
    season: 1,
    episodeNumber: 1,
    tmdbId: 82728,
    totalEpisodesInSeason: 52
  },
  {
    type: "show",
    title: "Sofia the First",
    description: "Young Sofia adjusts to royal life in Enchancia with help from friendly woodland creatures.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=400&q=80",
    showTitle: "Sofia the First",
    season: 1,
    episodeNumber: 1,
    tmdbId: 46928,
    totalEpisodesInSeason: 24
  },
  {
    type: "show",
    title: "Doc McStuffins",
    description: "Dottie opens her backyard clinic to care for stuffed animals and toys.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1545558014-868c57fdeebf?auto=format&fit=crop&w=400&q=80",
    showTitle: "Doc McStuffins",
    season: 1,
    episodeNumber: 1,
    tmdbId: 46262,
    totalEpisodesInSeason: 26
  },
  {
    type: "show",
    title: "Teen Titans Go!",
    description: "Robin sends the Titans on a wild quest across Jump City.",
    durationSeconds: 720,
    thumbnail: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=400&q=80",
    showTitle: "Teen Titans Go!",
    season: 1,
    episodeNumber: 1,
    tmdbId: 45140,
    totalEpisodesInSeason: 52
  },
  {
    type: "show",
    title: "Ben 10",
    description: "Ben Tennyson discovers the Omnitrix watch during summer road trip with Gwen and Grandpa Max.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80",
    showTitle: "Ben 10",
    season: 1,
    episodeNumber: 1,
    tmdbId: 4686,
    totalEpisodesInSeason: 13
  },
  {
    type: "show",
    title: "Mickey Mouse Clubhouse",
    description: "Mickey and friends team up to solve puzzles around the Clubhouse.",
    durationSeconds: 1380,
    thumbnail: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=400&q=80",
    showTitle: "Mickey Mouse Clubhouse",
    season: 1,
    episodeNumber: 1,
    tmdbId: 3934,
    totalEpisodesInSeason: 27
  }
];

// Generates current 24/7 linear slot cycling BOTH shows AND advancing episode numbers over time
export function getLivePlaylistItem(channel: "Arena TV" | "Arena Kids" = "Arena TV") {
  const activePlaylist = channel === "Arena Kids" ? ARENA_KIDS_PLAYLIST_CYCLE : PLAYLIST_CYCLE;
  const cycleSeconds = activePlaylist.reduce((sum, item) => sum + item.durationSeconds, 0);
  const secondsSinceEpoch = Math.floor(Date.now() / 1000);
  const cycleNumber = Math.floor(secondsSinceEpoch / cycleSeconds);
  const currentOffset = secondsSinceEpoch % cycleSeconds;

  let accumulated = 0;
  let activeIndex = 0;
  for (let i = 0; i < activePlaylist.length; i++) {
    if (currentOffset >= accumulated && currentOffset < accumulated + activePlaylist[i].durationSeconds) {
      activeIndex = i;
      break;
    }
    accumulated += activePlaylist[i].durationSeconds;
  }

  const baseItem = activePlaylist[activeIndex];
  const maxEp = baseItem.totalEpisodesInSeason || 20;
  const activeEpisodeNumber = (cycleNumber % maxEp) + 1;
  const activeItem: PlaylistItem = {
    ...baseItem,
    episodeNumber: activeEpisodeNumber,
    title: `${baseItem.showTitle} - S${baseItem.season || 1} Ep${activeEpisodeNumber}`
  };

  const elapsedSecondsInItem = Math.floor(currentOffset - accumulated);
  const remainingSecondsInItem = Math.max(1, activeItem.durationSeconds - elapsedSecondsInItem);

  const upcoming: Array<{ title: string; showTitle: string; startsInSeconds: number; type: "show" | "break"; season?: number; episodeNumber?: number; tmdbId?: number }> = [];
  let nextAccumulated = remainingSecondsInItem;
  for (let k = 1; k <= 5; k++) {
    const nextIdx = (activeIndex + k) % activePlaylist.length;
    const item = activePlaylist[nextIdx];
    const nextEp = ((cycleNumber + (activeIndex + k >= activePlaylist.length ? 1 : 0)) % (item.totalEpisodesInSeason || 20)) + 1;
    upcoming.push({
      title: `${item.showTitle} - S${item.season || 1} Ep${nextEp}`,
      showTitle: item.showTitle,
      startsInSeconds: nextAccumulated,
      type: item.type,
      season: item.season || 1,
      episodeNumber: nextEp,
      tmdbId: item.tmdbId
    });
    nextAccumulated += item.durationSeconds;
  }

  return {
    activeItem,
    elapsedSecondsInItem,
    remainingSecondsInItem,
    upcoming,
    playlist: activePlaylist,
    activeIndex
  };
}
