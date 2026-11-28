import { TvShowItem } from "./nickelodeonShowsData";

export const DISNEY_JUNIOR_SHOWS: TvShowItem[] = [
  // 🧸 1997–2000: PLAYHOUSE DISNEY ERA
  {
    id: "bear-in-the-big-blue-house",
    tmdbId: 207,
    title: "Bear in the Big Blue House",
    network: "Disney Junior",
    startYear: 1997,
    endYear: 2006,
    yearRange: "1997–2006",
    era: "1977-1989 Foundation",
    genre: "Game Shows & Preschool",
    rating: 9.5,
    totalSeasons: 4,
    totalEpisodes: 117,
    poster: "https://image.tmdb.org/t/p/w500/hww73tErgeSOQ6YlcKjey0smc8s.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/sJzekWt8wobtQZel7n8gM3NjiVt.jpg",
    overview: "Landmark Jim Henson puppetry series following Bear, Tutter, Ojo, Treelo, Pip, and Pop as they sing, dance, and solve preschool problems.",
    cast: ["Noel MacNeal", "Peter Linz", "Vicki Eibner", "Tyler Bunch"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 26, episodes: Array.from({ length: 26 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "24m" })) }
    ]
  },
  {
    id: "pb-and-j-otter",
    tmdbId: 4230,
    title: "PB&J Otter",
    network: "Disney Junior",
    startYear: 1998,
    endYear: 2000,
    yearRange: "1998–2000",
    era: "1977-1989 Foundation",
    genre: "Animation & Cartoons",
    rating: 9.1,
    totalSeasons: 3,
    totalEpisodes: 65,
    poster: "https://image.tmdb.org/t/p/w500/jTAQVBNVb9socC2IpjVqZuU4hKr.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/sWWI0PdloHNCPAwf2s7MIQKq1nS.jpg",
    overview: "Three otter siblings—Peanut, Baby Butter, and Jelly—solve everyday problems on Lake Hoohaw using their famous Noodle Dance!",
    cast: ["Adam Rose", "Jenell Slack", "Gina Marie Tortorici", "Chris Phillips"],
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 13, episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "rolie-polie-olie",
    tmdbId: 2641,
    title: "Rolie Polie Olie",
    network: "Disney Junior",
    startYear: 1998,
    endYear: 2004,
    yearRange: "1998–2004",
    era: "1977-1989 Foundation",
    genre: "Animation & Cartoons",
    rating: 9.3,
    totalSeasons: 6,
    totalEpisodes: 75,
    poster: "https://image.tmdb.org/t/p/w500/3pjsgCyli0xupAOSvJsKKo7hlia.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/etLbSV6o9V5IJnY9NGVCS8gKtLa.jpg",
    overview: "Emmy-winning early 3D-CGI series tracking a round robot boy named Olie living on Polieville with his family.",
    cast: ["Cole Caplan", "Kristen Bone", "Robert Smith", "Catherine Disher"],
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 13, episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "out-of-the-box",
    tmdbId: 9040,
    title: "Out of the Box",
    network: "Disney Junior",
    startYear: 1998,
    endYear: 2004,
    yearRange: "1998–2004",
    era: "1977-1989 Foundation",
    genre: "Game Shows & Preschool",
    rating: 9.2,
    totalSeasons: 3,
    totalEpisodes: 82,
    poster: "https://image.tmdb.org/t/p/w500/gkrmiA8dupdIuTRiSYEOmLBuGve.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/6KOtZqRF3pQIR9ToGPkvcuND0JF.jpg",
    overview: "Tony and Vivian host kids in a giant clubhouse made of cardboard boxes for arts, crafts, and musical storytimes.",
    cast: ["Tony James", "Vivian Bayubay McLaughlin"],
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 20, episodes: Array.from({ length: 20 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "24m" })) }
    ]
  },

  // 🐭 2001–2010: INTERACTIVE & CGI BOOM
  {
    id: "book-of-pooh",
    tmdbId: 973,
    title: "The Book of Pooh",
    network: "Disney Junior",
    startYear: 2001,
    endYear: 2003,
    yearRange: "2001–2003",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Animation & Cartoons",
    rating: 9.0,
    totalSeasons: 2,
    totalEpisodes: 51,
    poster: "https://image.tmdb.org/t/p/w500/vnXwJlVXCqyRE0qQn4Af102k183.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/pRNtYKDkUFBkxlV2GCLzIvWpfFl.jpg",
    overview: "Stylized puppet series bringing Winnie the Pooh, Tigger, Piglet, and Eeyore to life in the Hundred Acre Wood.",
    cast: ["Jim Cummings", "John Fiedler", "Ken Sansom", "Peter Cullen"],
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 26, episodes: Array.from({ length: 26 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "little-einsteins",
    tmdbId: 3090,
    title: "Little Einsteins",
    network: "Disney Junior",
    startYear: 2005,
    endYear: 2009,
    yearRange: "2005–2009",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Animation & Cartoons",
    rating: 9.4,
    totalSeasons: 2,
    totalEpisodes: 67,
    poster: "https://image.tmdb.org/t/p/w500/ur6dZkHaUhLNkOo1ishRLJ10Tvc.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/7PASkiQ1H5nik9PSerbmU7b4MiJ.jpg",
    overview: "Leo, June, Quincy, and Annie travel the world in Rocket teaching classical music, art history, and geography!",
    cast: ["Jesse Schwartz", "Erica Huang", "Aiden Pompey", "Natalia Wojcik"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 28, episodes: Array.from({ length: 28 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "24m" })) }
    ]
  },
  {
    id: "mickey-mouse-clubhouse",
    tmdbId: 3934,
    title: "Mickey Mouse Clubhouse",
    network: "Disney Junior",
    startYear: 2006,
    endYear: 2016,
    yearRange: "2006–2016",
    era: "2009-2014 Golden Era",
    genre: "Animation & Cartoons",
    rating: 9.6,
    totalSeasons: 5,
    totalEpisodes: 125,
    poster: "https://image.tmdb.org/t/p/w500/gHtEhlAZHxMawOiPq7JoKwkmETQ.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/89BPrKS6BoktBPTfWcHMQrFNo8s.jpg",
    overview: "The absolute mega-hit that popularized interactive preschool TV! Mickey, Minnie, Donald, Daisy, Goofy, and Pluto solve puzzles using Toodles!",
    cast: ["Bret Iwan", "Russi Taylor", "Bill Farmer", "Tony Anselmo"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 27, episodes: Array.from({ length: 27 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "24m" })) }
    ]
  },
  {
    id: "handy-manny",
    tmdbId: 10219,
    title: "Handy Manny",
    network: "Disney Junior",
    startYear: 2006,
    endYear: 2013,
    yearRange: "2006–2013",
    era: "2009-2014 Golden Era",
    genre: "Animation & Cartoons",
    rating: 9.1,
    totalSeasons: 3,
    totalEpisodes: 113,
    poster: "https://image.tmdb.org/t/p/w500/7CCeh3UHSLedhi0wqz3dQmByaA6.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/o2L9goGao8uIIvFNnS1gVtPiYPx.jpg",
    overview: "Bilingual series focused on friendly repairman Manny Garcia and his speaking anthropomorphic tools helping Sheetrock Hills.",
    cast: ["Wilmer Valderrama", "Tom Kenny", "Dee Bradley Baker", "Nika Futterman"],
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 25, episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },

  // 👑 2011–2019: DISNEY JUNIOR REBRAND & NARRATIVE HITS
  {
    id: "doc-mcstuffins",
    tmdbId: 46262,
    title: "Doc McStuffins",
    network: "Disney Junior",
    startYear: 2012,
    endYear: 2020,
    yearRange: "2012–2020",
    era: "2009-2014 Golden Era",
    genre: "Animation & Cartoons",
    rating: 9.2,
    totalSeasons: 5,
    totalEpisodes: 136,
    poster: "https://image.tmdb.org/t/p/w500/eeGWJaFkxX0vvOFFpNFXrh9QVxl.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/5hXkZ1CQlH24OB5Nr32boR4RgmT.jpg",
    overview: "Dottie 'Doc' McStuffins uses her magical stethoscope to bring toys and stuffed animals to life, giving checkups and fixing broken parts.",
    cast: ["Kiara Muhammad", "Laya DeLeon Hayes", "Loretta Devine", "Lara Jill Miller"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 26, episodes: Array.from({ length: 26 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "sofia-the-first",
    tmdbId: 46928,
    title: "Sofia the First",
    network: "Disney Junior",
    startYear: 2012,
    endYear: 2018,
    yearRange: "2012–2018",
    era: "2009-2014 Golden Era",
    genre: "Magical & Fantasy",
    rating: 9.3,
    totalSeasons: 4,
    totalEpisodes: 109,
    poster: "https://image.tmdb.org/t/p/w500/eZHmUO1OQRpVkAOdj9VwYCCyQew.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/5tLsZoolMwqkCMUwEXYfh61Pajn.jpg",
    overview: "A young girl becomes a princess overnight in Enchancia and uses her magical Amulet of Avalor to speak with animals and summon Disney Princesses.",
    cast: ["Ariel Winter", "Darcy Rose Byrnes", "Sara Ramirez", "Tim Gunn"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 25, episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "23m" })) }
    ]
  },
  {
    id: "lion-guard",
    tmdbId: 64752,
    title: "The Lion Guard",
    network: "Disney Junior",
    startYear: 2016,
    endYear: 2019,
    yearRange: "2016–2019",
    era: "2015-2019 Modern Hits",
    genre: "Action & Superhero",
    rating: 9.3,
    totalSeasons: 3,
    totalEpisodes: 74,
    poster: "https://image.tmdb.org/t/p/w500/AtDL8ZrOZxW1jakT2R3LcMdLvQD.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/4Hpw6RzaIjEotwc7vLv3cgZ9GST.jpg",
    overview: "Official animated continuation of The Lion King tracking Simba's son Kion as leader of the Pride Lands defensive Lion Guard team.",
    cast: ["Max Charles", "Joshua Rush", "Diamond White", "Atticus Shaffer"],
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 26, episodes: Array.from({ length: 26 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "bluey",
    tmdbId: 82728,
    title: "Bluey",
    network: "Disney Junior",
    startYear: 2018,
    endYear: "Present",
    yearRange: "2018–Present",
    era: "2015-2019 Modern Hits",
    genre: "Animation & Cartoons",
    rating: 9.9,
    totalSeasons: 3,
    totalEpisodes: 154,
    poster: "https://image.tmdb.org/t/p/w500/9p4pNoGcuyCfHcGWKNrTopqMWtq.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/lGFW6yOgVY9P9KqhiaPQfioPZ1c.jpg",
    overview: "Globally acclaimed Australian masterpiece about a 6-year-old Blue Heeler puppy who turns everyday family life into extraordinary play adventures.",
    cast: ["Melanie Zanetti", "David McCormack"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 52, episodes: Array.from({ length: 52 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "8m" })) }
    ]
  },

  // 🕸️ 2020s: FRANCHISE ADAPTATIONS & MODERN REBOOTS
  {
    id: "spidey-and-his-amazing-friends",
    tmdbId: 127635,
    title: "Spidey and His Amazing Friends",
    network: "Disney Junior",
    startYear: 2021,
    endYear: "Present",
    yearRange: "2021–Present",
    era: "2020s Next Gen & Spinoffs",
    genre: "Action & Superhero",
    rating: 9.3,
    totalSeasons: 3,
    totalEpisodes: 70,
    poster: "https://image.tmdb.org/t/p/w500/etO5jDS5WgR4Y1lTyXhQcilJ6u2.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/7CvmnHAVxhDbYE7jPp0PbKunqqs.jpg",
    overview: "Marvel preschool superhero smash hit! Peter Parker, Gwen Stacy, and Miles Morales team up as Team Spidey to stop Green Goblin and Doc Ock.",
    cast: ["Benjamin Valic", "Lily Sanfelippo", "Jakari Fraser"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 25, episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "star-wars-young-jedi",
    tmdbId: 202758,
    title: "Star Wars: Young Jedi Adventures",
    network: "Disney Junior",
    startYear: 2023,
    endYear: "Present",
    yearRange: "2023–Present",
    era: "2020s Next Gen & Spinoffs",
    genre: "Action & Superhero",
    rating: 9.2,
    totalSeasons: 2,
    totalEpisodes: 25,
    poster: "https://image.tmdb.org/t/p/w500/bC2Mix1WPUiY6pldh77oiFl1MvI.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/7SJctp269UEMvRGt9d3eddSpcLL.jpg",
    overview: "First official Star Wars animated production engineered for preschool audiences! Follow young Jedi Initiates Kai, Lys, and Nubs trained by Master Yoda.",
    cast: ["Jamaal Avery Jr.", "Emma Berman", "Juliet Donenfeld", "Dee Bradley Baker"],
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 25, episodes: Array.from({ length: 25 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },

  // 💥 CARTOON NETWORK
  {
    id: "dexters-laboratory",
    tmdbId: 2132,
    title: "Dexter's Laboratory",
    network: "Cartoon Network",
    startYear: 1996,
    endYear: 2003,
    yearRange: "1996–2003",
    era: "1990s Nicktoons Golden Era",
    genre: "Animation & Cartoons",
    rating: 9.6,
    totalSeasons: 4,
    totalEpisodes: 78,
    poster: "https://image.tmdb.org/t/p/w500/inJJn8lUPWdvdy2h259UnoHWVqC.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/ec04M36HKCokAsdJWqx18uKRzoP.jpg",
    overview: "Boy genius Dexter conducts secret experiments in his hidden bedroom laboratory while constantly fending off annoying sister Dee Dee and rival Mandark.",
    cast: ["Christine Cavanaugh", "Candi Milo", "Kat Cressida", "Eddie Deezen"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 13, episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "johnny-bravo",
    tmdbId: 2135,
    title: "Johnny Bravo",
    network: "Cartoon Network",
    startYear: 1997,
    endYear: 2004,
    yearRange: "1997–2004",
    era: "1990s Nicktoons Golden Era",
    genre: "Animation & Cartoons",
    rating: 9.3,
    totalSeasons: 4,
    totalEpisodes: 65,
    poster: "https://image.tmdb.org/t/p/w500/obbdeoOk8XSXzJrWGiBbaeMMSMl.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/tZPxvddk59GhIA8yxjQpLGVRQ2R.jpg",
    overview: "The pompadour-wearing, sunglasses-clad narcissist Johnny Bravo constantly tries and fails to score dates in hilarious slapstick scenarios.",
    cast: ["Jeff Bennett", "Brenda Vaccaro", "Mae Whitman", "Tom Kenny"],
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 13, episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "powerpuff-girls",
    tmdbId: 2137,
    title: "The Powerpuff Girls",
    network: "Cartoon Network",
    startYear: 1998,
    endYear: 2005,
    yearRange: "1998–2005",
    era: "1990s Nicktoons Golden Era",
    genre: "Action & Superhero",
    rating: 9.7,
    totalSeasons: 6,
    totalEpisodes: 78,
    poster: "https://image.tmdb.org/t/p/w500/468mmhMd21pY4Yx0S0woqeEcxtL.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/gnK2nptRXra4RnKgGqAWFSqP5aG.jpg",
    overview: "Sugar, spice, and everything nice plus Chemical X! Blossom, Bubbles, and Buttercup protect Townsville from Mojo Jojo and monster invaders.",
    cast: ["Cathy Cavadini", "Tara Strong", "E.G. Daily", "Tom Kane", "Tom Kenny"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 13, episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "ed-edd-n-eddy",
    tmdbId: 2140,
    title: "Ed, Edd n Eddy",
    network: "Cartoon Network",
    startYear: 1999,
    endYear: 2009,
    yearRange: "1999–2009",
    era: "1990s Nicktoons Golden Era",
    genre: "Animation & Cartoons",
    rating: 9.7,
    totalSeasons: 6,
    totalEpisodes: 70,
    poster: "https://image.tmdb.org/t/p/w500/nfKenwmfmdtoXGhaYiDIftrBchw.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/iRbNLYmqlxbqkfCuAmHaFwZ9ocY.jpg",
    overview: "Three cul-de-sac boys—Ed, Double D, and Eddy—devise outrageous scams to trick neighborhood kids out of money to buy giant Jawbreakers!",
    cast: ["Matt Hill", "Samuel Vincent", "Tony Sampson", "David Paul Grove"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 13, episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "courage-the-cowardly-dog",
    tmdbId: 2141,
    title: "Courage the Cowardly Dog",
    network: "Cartoon Network",
    startYear: 1999,
    endYear: 2002,
    yearRange: "1999–2002",
    era: "1990s Nicktoons Golden Era",
    genre: "Mystery & Adventure",
    rating: 9.8,
    totalSeasons: 4,
    totalEpisodes: 52,
    poster: "https://image.tmdb.org/t/p/w500/uJQsBgzlrgZpjeB5fHBtJQA04nS.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/dugFpakDXxjDjEUloukNqAx3cjK.jpg",
    overview: "A timid pink dog named Courage protects elderly owners Muriel and Eustace Bagge from spooky paranormal threats in Nowhere, Kansas.",
    cast: ["Marty Grabstein", "Thea White", "Lionel Wilson", "Arthur Anderson"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 13, episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "samurai-jack",
    tmdbId: 2142,
    title: "Samurai Jack",
    network: "Cartoon Network",
    startYear: 2001,
    endYear: 2017,
    yearRange: "2001–2017",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Action & Superhero",
    rating: 9.8,
    totalSeasons: 5,
    totalEpisodes: 62,
    poster: "https://image.tmdb.org/t/p/w500/ddZ7Q2WZ0xAHkVXYvcEgNGFgVkw.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/CrVAqxtdmvelqVcj8pVeQg7wNV.jpg",
    overview: "Genndy Tartakovsky's cinematic masterpiece! A feudal samurai thrown into a dystopian future fights Aku's robotic armies to return to the past.",
    cast: ["Phil LaMarr", "Mako", "Greg Baldwin", "Tara Strong"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 13, episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "ben-10",
    tmdbId: 2154,
    title: "Ben 10",
    network: "Cartoon Network",
    startYear: 2005,
    endYear: 2008,
    yearRange: "2005–2008",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Action & Superhero",
    rating: 9.6,
    totalSeasons: 4,
    totalEpisodes: 52,
    poster: "https://upload.wikimedia.org/wikipedia/en/c/c1/Ben_10_logo.svg",
    backdrop: "https://image.tmdb.org/t/p/w1280/eareuhgO6bQj2N0roSJ7ZxnUtAU.jpg",
    overview: "10-year-old Ben Tennyson discovers the alien Omnitrix wristwatch, granting him the power to transform into 10 unique alien superheroes!",
    cast: ["Tara Strong", "Meagan Smith", "Paul Eiding", "Steven Blum"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 13, episodes: Array.from({ length: 13 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "adventure-time",
    tmdbId: 15260,
    title: "Adventure Time",
    network: "Cartoon Network",
    startYear: 2010,
    endYear: 2018,
    yearRange: "2010–2018",
    era: "2009-2014 Golden Era",
    genre: "Animation & Cartoons",
    rating: 9.8,
    totalSeasons: 10,
    totalEpisodes: 283,
    poster: "https://upload.wikimedia.org/wikipedia/en/3/37/Adventure_Time_logo.svg",
    backdrop: "https://image.tmdb.org/t/p/w1280/pe4B3OYBb7qYCdkAz7nKWordbls.jpg",
    overview: "Human boy Finn and magical shape-shifting dog Jake explore the post-apocalyptic Land of Ooo, fighting Ice King and saving Marceline and Princess Bubblegum.",
    cast: ["Jeremy Shada", "John DiMaggio", "Tom Kenny", "Hynden Walch", "Olivia Olson"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 26, episodes: Array.from({ length: 26 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "11m" })) }
    ]
  },
  {
    id: "regular-show",
    tmdbId: 30800,
    title: "Regular Show",
    network: "Cartoon Network",
    startYear: 2010,
    endYear: 2017,
    yearRange: "2010–2017",
    era: "2009-2014 Golden Era",
    genre: "Animation & Cartoons",
    rating: 9.7,
    totalSeasons: 8,
    totalEpisodes: 261,
    poster: "https://upload.wikimedia.org/wikipedia/en/b/b3/Regular_Show_logo.svg",
    backdrop: "https://image.tmdb.org/t/p/w1280/bhF63Jd90gRYyTHd4y5GCGA2vX6.jpg",
    overview: "Mordecai the blue jay and Rigby the raccoon work as park groundskeepers, turning simple slacker tasks into surreal cosmic battles.",
    cast: ["JG Quintel", "William Salyers", "Sam Marin", "Mark Hamill"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 12, episodes: Array.from({ length: 12 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "11m" })) }
    ]
  },
  {
    id: "gumball",
    tmdbId: 37606,
    title: "The Amazing World of Gumball",
    network: "Cartoon Network",
    startYear: 2011,
    endYear: 2019,
    yearRange: "2011–2019",
    era: "2009-2014 Golden Era",
    genre: "Animation & Cartoons",
    rating: 9.6,
    totalSeasons: 6,
    totalEpisodes: 240,
    poster: "https://upload.wikimedia.org/wikipedia/en/d/dc/Gumball_title_card.png",
    backdrop: "https://image.tmdb.org/t/p/w1280/gmO3aezFgDcrhcymhNSJLGZ3CT.jpg",
    overview: "Gumball Watterson, a 12-year-old blue cat, and adopted goldfish brother Darwin navigate hilarious mixed-media misadventures in Elmore.",
    cast: ["Logan Grove", "Nicolas Cantu", "Kwesi Boakye", "Dan Russell"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 36, episodes: Array.from({ length: 36 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "11m" })) }
    ]
  },

  // 🚀 DISNEY XD
  {
    id: "gravity-falls",
    tmdbId: 40075,
    title: "Gravity Falls",
    network: "Disney XD",
    startYear: 2012,
    endYear: 2016,
    yearRange: "2012–2016",
    era: "2009-2014 Golden Era",
    genre: "Mystery & Adventure",
    rating: 9.9,
    totalSeasons: 2,
    totalEpisodes: 40,
    poster: "https://image.tmdb.org/t/p/w500/qwi3p6PzKfQZ4YXBzv3CP5pO2dE.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/lhg7eA6CTOCL10QNVdKiyxkgPsL.jpg",
    overview: "Twin siblings Dipper and Mabel Pines spend summer with Grunkle Stan in Gravity Falls, Oregon, solving supernatural mysteries and cryptids.",
    cast: ["Jason Ritter", "Kristen Schaal", "Alex Hirsch", "Linda Cardellini"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 20, episodes: Array.from({ length: 20 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "phineas-and-ferb",
    tmdbId: 3083,
    title: "Phineas and Ferb",
    network: "Disney XD",
    startYear: 2007,
    endYear: 2015,
    yearRange: "2007–2015",
    era: "2009-2014 Golden Era",
    genre: "Animation & Cartoons",
    rating: 9.7,
    totalSeasons: 4,
    totalEpisodes: 222,
    poster: "https://image.tmdb.org/t/p/w500/g6TidT7be954rrzPPBTIXkSmfXj.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/5MWFjQ3NuNtNeOE9FdrVLeNMNPs.jpg",
    overview: "Phineas and Ferb build grand inventions during 104 days of summer vacation while secret agent pet Perry the Platypus fights Dr. Doofenshmirtz!",
    cast: ["Vincent Martella", "Thomas Brodie-Sangster", "Ashley Tisdale", "Dan Povenmire"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 26, episodes: Array.from({ length: 26 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },

  // 📺 BOOMERANG CLASSICS
  {
    id: "scooby-doo-where-are-you",
    tmdbId: 2098,
    title: "Scooby-Doo, Where Are You!",
    network: "Boomerang",
    startYear: 1969,
    endYear: 1970,
    yearRange: "1969–1970",
    era: "Classics",
    genre: "Mystery & Adventure",
    rating: 9.8,
    totalSeasons: 3,
    totalEpisodes: 41,
    poster: "https://image.tmdb.org/t/p/w500/lTzUSCtXR77CmGmEHcaxpxu2b4h.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/83hI0xY74c5S9UuQ8d4wXm0iT9N.jpg",
    overview: "The original Hanna-Barbera mystery classic! Mystery Inc. in the Mystery Machine unmask ghosts and monsters across haunted locations.",
    cast: ["Don Messick", "Casey Kasem", "Frank Welker", "Nicole Jaffe"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Season 1", episodeCount: 17, episodes: Array.from({ length: 17 }, (_, i) => ({ episodeNumber: i + 1, title: `Episode ${i + 1}`, duration: "22m" })) }
    ]
  },
  {
    id: "tom-and-jerry",
    tmdbId: 47480,
    title: "Tom and Jerry",
    network: "Boomerang",
    startYear: 1940,
    endYear: "Present",
    yearRange: "1940–Present",
    era: "Classics",
    genre: "Animation & Cartoons",
    rating: 9.9,
    totalSeasons: 7,
    totalEpisodes: 161,
    poster: "https://image.tmdb.org/t/p/w500/41EWXLXTZO4MLb2BL28mWZuydyq.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/mAJxUpP6xTebWk4Z6P8hC39EaP3.jpg",
    overview: "William Hanna and Joseph Barbera's timeless Oscar-winning slapstick cat and mouse chase comedy shorts!",
    cast: ["William Hanna", "Mel Blanc", "June Foray"],
    featured: true,
    seasons: [
      { seasonNumber: 1, title: "Classic Shorts", episodeCount: 30, episodes: Array.from({ length: 30 }, (_, i) => ({ episodeNumber: i + 1, title: `Short ${i + 1}`, duration: "7m" })) }
    ]
  }
];
