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

function makeShowCover(title: string, subtitle: string, accent: string = "#06b6d4"): string {
  const safeTitle = title.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").slice(0, 28);
  const safeSub = subtitle.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").slice(0, 24);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 240'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#0a0f18'/><stop offset='100%' stop-color='#152033'/></linearGradient></defs><rect width='400' height='240' fill='url(#g)'/><circle cx='340' cy='40' r='80' fill='${accent}' fill-opacity='0.18'/><rect x='24' y='28' width='86' height='22' rx='6' fill='${accent}' fill-opacity='0.22' stroke='${accent}' stroke-opacity='0.55'/><text x='67' y='43' font-family='system-ui,sans-serif' font-size='10' font-weight='700' fill='#f8fafc' text-anchor='middle'>${safeSub}</text><text x='24' y='148' font-family='system-ui,sans-serif' font-size='24' font-weight='800' fill='#ffffff'>${safeTitle}</text><text x='24' y='176' font-family='system-ui,sans-serif' font-size='12' font-weight='600' fill='#94a3b8'>MOVIE ARENA BROADCAST</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// Complete 12 Nickelodeon & Teen TV Series for Arena TV Network
export const ARENA_SHOWS: Show[] = [
  {
    id: "henry-danger",
    title: "Henry Danger",
    description: "Henry Hart, a normal 13-year-old boy, lands a part-time job as Kid Danger, the sidekick-in-training to Captain Man, Swellview's resident superhero, keeping his secret safe from family and friends.",
    category: "Arena TV",
    thumbnail: makeShowCover("Henry Danger", "ARENA TV HD", "#06b6d4"),
    tmdbId: 61852,
    episodes: [
      {
        id: "hd-e1",
        title: "The Danger Begins (Part 1)",
        description: "Henry Hart gets a part-time job as Kid Danger, the sidekick-in-training to Swellview's super crime-fighter Captain Man.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: makeShowCover("Henry Danger · Ep 1", "NICKELODEON", "#06b6d4"),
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
        thumbnail: makeShowCover("Henry Danger · Ep 2", "NICKELODEON", "#06b6d4"),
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
    thumbnail: makeShowCover("Game Shakers", "ARENA TV HD", "#0ea5e9"),
    tmdbId: 64264,
    episodes: [
      {
        id: "gs-e1",
        title: "Sky Whale (Part 1)",
        description: "Babe and Kenzie create a mobile game called Sky Whale that becomes a viral mega-hit overnight.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: makeShowCover("Game Shakers · Ep 1", "NICKELODEON", "#0ea5e9"),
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
    thumbnail: makeShowCover("Nicky Ricky Dicky Dawn", "ARENA TV HD", "#22d3ee"),
    tmdbId: 61854,
    episodes: [
      {
        id: "nrdd-e1",
        title: "Pilot: Quad-Ventures",
        description: "The quadruplets get into an epic argument over who gets to pick the family dog and house rules.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: makeShowCover("Nicky Ricky Dicky Dawn", "EPISODE 1", "#22d3ee"),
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
    thumbnail: makeShowCover("The Thundermans", "ARENA TV HD", "#06b6d4"),
    tmdbId: 58981,
    episodes: [
      {
        id: "tt-e1",
        title: "Adventures in Babysitting",
        description: "Phoebe and Max must babysit their younger siblings, but their superhero antics quickly spiral out of control.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: makeShowCover("The Thundermans · Ep 1", "SUPERHERO", "#06b6d4"),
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
    thumbnail: makeShowCover("Sam & Cat", "ARENA TV HD", "#0ea5e9"),
    tmdbId: 45666,
    episodes: [
      {
        id: "sc-e1",
        title: "#Pilot",
        description: "Sam and Cat meet unexpectedly and form a hilarious babysitting agency in Los Angeles.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: makeShowCover("Sam & Cat · #Pilot", "COMEDY", "#0ea5e9"),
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
    thumbnail: makeShowCover("The Loud House", "ARENA KIDS", "#22d3ee"),
    tmdbId: 68073,
    episodes: [
      {
        id: "lh-e1",
        title: "Left in the Dark",
        description: "Lincoln tries to watch the season finale of his favorite show, but his ten sisters keep getting in the way.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: makeShowCover("The Loud House · Ep 1", "ARENA KIDS", "#22d3ee"),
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
    thumbnail: makeShowCover("Knight Squad", "ARENA TV HD", "#0ea5e9"),
    tmdbId: 75419,
    episodes: [
      {
        id: "ks-e1",
        title: "Opening Knight",
        description: "Arc and Ciara join forces at Knight School in Astoria to battle rival squads and protect the kingdom.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: makeShowCover("Knight Squad · Ep 1", "FANTASY", "#0ea5e9"),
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
    thumbnail: makeShowCover("iCarly", "ARENA TV HD", "#06b6d4"),
    tmdbId: 5371,
    episodes: [
      {
        id: "ic-e1",
        title: "iPilot",
        description: "Carly and Sam accidentally launch a webcast that instantly goes viral across America.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: makeShowCover("iCarly · iPilot", "COMEDY", "#06b6d4"),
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
    thumbnail: makeShowCover("TMNT (2012)", "ARENA TV HD", "#22d3ee"),
    tmdbId: 51817,
    episodes: [
      {
        id: "tmnt-e1",
        title: "Rise of the Turtles (Part 1)",
        description: "The Ninja Turtles venture above ground for the first time on their 15th birthday and encounter Kraang robots.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: makeShowCover("TMNT · Ep 1", "ACTION TOON", "#22d3ee"),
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
    thumbnail: makeShowCover("Sanjay and Craig", "ARENA KIDS", "#0ea5e9"),
    tmdbId: 61520,
    episodes: [
      {
        id: "sac-e1",
        title: "Brett Venom MD",
        description: "Sanjay and Craig sneak into a hospital to watch the world's first live human heart transplant.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: makeShowCover("Sanjay and Craig · Ep 1", "ARENA KIDS", "#0ea5e9"),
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
    thumbnail: makeShowCover("School of Rock", "ARENA TV HD", "#06b6d4"),
    tmdbId: 65876,
    episodes: [
      {
        id: "sor-e1",
        title: "Come Together",
        description: "Mr. Finn secretly recruits his prep students to form a rock band for the local Battle of the Bands competition.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: makeShowCover("School of Rock · Ep 1", "MUSIC COMEDY", "#06b6d4"),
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
    thumbnail: makeShowCover("Bella & the Bulldogs", "ARENA TV HD", "#0ea5e9"),
    tmdbId: 62725,
    episodes: [
      {
        id: "bb-e1",
        title: "New Quarterback",
        description: "Bella proves her arm strength and earns the starting quarterback spot on the Silverado Bulldogs.",
        videoUrl: "",
        durationSeconds: 1380,
        thumbnail: makeShowCover("Bella & the Bulldogs", "SPORTS", "#0ea5e9"),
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
    thumbnail: makeShowCover("Henry Danger", "24/7 BROADCAST", "#06b6d4"),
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
    thumbnail: makeShowCover("The Thundermans", "24/7 BROADCAST", "#22d3ee"),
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
    thumbnail: makeShowCover("Game Shakers", "24/7 BROADCAST", "#0ea5e9"),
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
    thumbnail: makeShowCover("iCarly", "24/7 BROADCAST", "#06b6d4"),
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
    thumbnail: makeShowCover("Nicky Ricky Dicky Dawn", "24/7 BROADCAST", "#22d3ee"),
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
    thumbnail: makeShowCover("Sam & Cat", "24/7 BROADCAST", "#0ea5e9"),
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
    thumbnail: makeShowCover("The Loud House", "24/7 BROADCAST", "#06b6d4"),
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
    thumbnail: makeShowCover("Knight Squad", "24/7 BROADCAST", "#0ea5e9"),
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
    thumbnail: makeShowCover("TMNT (2012)", "24/7 BROADCAST", "#22d3ee"),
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
    thumbnail: makeShowCover("School of Rock", "24/7 BROADCAST", "#06b6d4"),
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
    thumbnail: makeShowCover("Bella & the Bulldogs", "24/7 BROADCAST", "#0ea5e9"),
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
    thumbnail: makeShowCover("SpongeBob SquarePants", "24/7 BROADCAST", "#0ea5e9"),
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

// Verified 24/7 Live ENGLISH Nickelodeon, Kids & Animation Broadcast HLS Feeds for Arena TV & Arena Kids
export const ARENA_TV_LIVE_HLS_FEEDS: KidsLiveStreamFeed[] = [
  {
    id: "nickelodeon_live_hd",
    name: "Nickelodeon USA (English HD)",
    badge: "NICK EN HD",
    streamUrl: "https://jmp2.uk/plu-5ca673e0d0bd6c2689c94ce3.m3u8"
  },
  {
    id: "nick_jr_live",
    name: "Nick Jr. USA (English HD)",
    badge: "NICK JR EN",
    streamUrl: "https://jmp2.uk/plu-5ca6748a37b88b269472dad9.m3u8"
  },
  {
    id: "spongebob_en_live",
    name: "SpongeBob SquarePants (English)",
    badge: "SPONGEBOB EN",
    streamUrl: "https://jmp2.uk/plu-63f87d057533d80008ab9549.m3u8"
  },
  {
    id: "nicktoons_1080p",
    name: "Nicktoons (English 1080p)",
    badge: "NICKTOONS EN",
    streamUrl: "https://jmp2.uk/plu-654ca7f92c1d3300086b608c.m3u8"
  },
  {
    id: "tg_junior_en",
    name: "TG Junior Kids (English HD)",
    badge: "JUNIOR EN",
    streamUrl: "https://d3i6upqaqzosi1.cloudfront.net/tg/jr_us/tg_jr_us.m3u8"
  },
  {
    id: "pop_kids_uk",
    name: "Pop Kids UK (English HD)",
    badge: "POP KIDS UK",
    streamUrl: "https://amg01753-narrativeentert-popkids-lggb-xyy5k.amagi.tv/ts-eu-w1-n2/playlist/amg01753-narrativeentert-popkids-lggb/playlist.m3u8"
  },
  {
    id: "pbs_kids_live",
    name: "PBS Kids Live 720p (English)",
    badge: "PBS KIDS EN",
    streamUrl: "https://livestream.pbskids.org/out/v1/14507d931bbe48a69287e4850e53443c/est.m3u8"
  },
  {
    id: "arena_cartoon_cartoons",
    name: "Cartoon Cartoons 24/7 (English)",
    badge: "RETRO TOONS",
    streamUrl: "https://cartooncartoons.thatsoretro.com/hls/stream.m3u8"
  }
];

export const ARENA_KIDS_LIVE_HLS_FEEDS: KidsLiveStreamFeed[] = [
  {
    id: "nickelodeon_kids",
    name: "Nickelodeon USA (English HD)",
    badge: "NICK EN HD",
    streamUrl: "https://jmp2.uk/plu-5ca673e0d0bd6c2689c94ce3.m3u8"
  },
  {
    id: "nick_jr_kids",
    name: "Nick Jr. USA (English HD)",
    badge: "NICK JR EN",
    streamUrl: "https://jmp2.uk/plu-5ca6748a37b88b269472dad9.m3u8"
  },
  {
    id: "tg_junior_kids",
    name: "TG Junior Kids (English HD)",
    badge: "JUNIOR EN",
    streamUrl: "https://d3i6upqaqzosi1.cloudfront.net/tg/jr_us/tg_jr_us.m3u8"
  },
  {
    id: "spongebob_kids",
    name: "SpongeBob SquarePants (English)",
    badge: "SPONGEBOB EN",
    streamUrl: "https://jmp2.uk/plu-63f87d057533d80008ab9549.m3u8"
  },
  {
    id: "pop_kids_kids",
    name: "Pop Kids UK (English HD)",
    badge: "POP KIDS UK",
    streamUrl: "https://amg01753-narrativeentert-popkids-lggb-xyy5k.amagi.tv/ts-eu-w1-n2/playlist/amg01753-narrativeentert-popkids-lggb/playlist.m3u8"
  },
  {
    id: "tvokids_ca_kids",
    name: "TVOKids Canada (English HD)",
    badge: "TVOKIDS EN",
    streamUrl: "https://fastly.live.brightcove.com/6369851620112/us-east-1/15364602001/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJob3N0IjoicGZncmlmLmVncmVzcy50N2M3emwiLCJhY2NvdW50X2lkIjoiMTUzNjQ2MDIwMDEiLCJlaG4iOiJmYXN0bHkubGl2ZS5icmlnaHRjb3ZlLmNvbSIsImlzcyI6ImJsaXZlLXBsYXliYWNrLXNvdXJjZS1hcGkiLCJzdWIiOiJwYXRobWFwdG9rZW4iLCJhdWQiOlsiMTUzNjQ2MDIwMDEiXSwianRpIjoiNjM2OTg1MTYyMDExMiJ9.zRE6fD9JwdbNLUIK5zgvlTAvXCQ3HeeE5p0yH0Pd3-Q/playlist-hls.m3u8"
  },
  {
    id: "nicktoons_kids",
    name: "Nicktoons (English 1080p)",
    badge: "NICKTOONS EN",
    streamUrl: "https://jmp2.uk/plu-654ca7f92c1d3300086b608c.m3u8"
  },
  {
    id: "kids_pbs_live",
    name: "PBS Kids Live 720p (English)",
    badge: "PBS KIDS EN",
    streamUrl: "https://livestream.pbskids.org/out/v1/14507d931bbe48a69287e4850e53443c/est.m3u8"
  },
  {
    id: "kids_cartoon_cartoons",
    name: "Cartoon Cartoons 24/7 (English)",
    badge: "RETRO TOONS",
    streamUrl: "https://cartooncartoons.thatsoretro.com/hls/stream.m3u8"
  },
  {
    id: "kids_babyfirst_live",
    name: "BabyFirst Kids Live 720p (English)",
    badge: "BABYFIRST EN",
    streamUrl: "https://cdn.fast.jwp.services/v1/channel/1_jB6940Ei_TvhvIHDL/manifest.m3u8"
  }
];

export const ARENA_KIDS_PLAYLIST_CYCLE: PlaylistItem[] = [
  {
    type: "show",
    title: "SpongeBob SquarePants",
    description: "SpongeBob applies for his dream job as a fry cook at the Krusty Krab in Bikini Bottom.",
    durationSeconds: 1380,
    thumbnail: makeShowCover("SpongeBob SquarePants", "ARENA KIDS", "#0ea5e9"),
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
    thumbnail: makeShowCover("The Loud House", "ARENA KIDS", "#22d3ee"),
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
    thumbnail: makeShowCover("Bluey", "ARENA KIDS", "#06b6d4"),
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
    thumbnail: makeShowCover("Sofia the First", "ARENA KIDS", "#0ea5e9"),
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
    thumbnail: makeShowCover("Doc McStuffins", "ARENA KIDS", "#22d3ee"),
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
    thumbnail: makeShowCover("Teen Titans Go!", "ARENA KIDS", "#06b6d4"),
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
    thumbnail: makeShowCover("Ben 10", "ARENA KIDS", "#22d3ee"),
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
    thumbnail: makeShowCover("Mickey Mouse Clubhouse", "ARENA KIDS", "#0ea5e9"),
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
