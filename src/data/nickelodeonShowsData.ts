export interface KidsEpisode {
  episodeNumber: number;
  title: string;
  duration: string;
}

export type TvEpisode = KidsEpisode;

export interface KidsSeason {
  seasonNumber: number;
  title: string;
  episodeCount: number;
  episodes: KidsEpisode[];
}

export interface KidsTvShow {
  id: string;
  tmdbId: number;
  title: string;
  network: string;
  startYear: number;
  endYear: number | string;
  yearRange: string;
  era: string;
  genre: string;
  rating: number;
  totalSeasons: number;
  totalEpisodes: number;
  poster: string;
  backdrop: string;
  overview: string;
  cast?: string[];
  featured?: boolean;
  seasons: KidsSeason[];
}

export type TvShowItem = KidsTvShow;

export const NICKELODEON_SHOWS: KidsTvShow[] = [
  {
    id: "pinwheel",
    tmdbId: 10583,
    title: "Pinwheel",
    network: "Nickelodeon",
    startYear: 1977,
    endYear: 1977,
    yearRange: "1977–1977",
    era: "1977-1989 Foundation",
    genre: "Game Shows & Preschool",
    rating: 6,
    totalSeasons: 1,
    totalEpisodes: 1,
    poster: "https://image.tmdb.org/t/p/w500/mQcwiJBo7OALSBV9cLOVTZgsfkU.jpg",
    backdrop: "https://image.tmdb.org/t/p/w500/mQcwiJBo7OALSBV9cLOVTZgsfkU.jpg",
    overview: "Pinwheel is a children's television show that aired on the Nickelodeon cable network from 1977 to 1989. The show was the original program featured on the Nickelodeon network.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 1,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "you-cant-do-that-on-television",
    tmdbId: 3607,
    title: "You Can't Do That on Television",
    network: "Nickelodeon",
    startYear: 1979,
    endYear: 2004,
    yearRange: "1979–2004",
    era: "1977-1989 Foundation",
    genre: "Game Shows & Preschool",
    rating: 7.4,
    totalSeasons: 11,
    totalEpisodes: 145,
    poster: "https://image.tmdb.org/t/p/w500/3cREUY4aVGTbpCBY3mxNCluq2aJ.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/oAQuVIZxuDIRi1c05s9eyCpFlqb.jpg",
    overview: "You Can't Do That on Television is a Canadian television program that first aired locally in 1979 before airing internationally in 1981. It featured pre-teen and teenaged actors in a sketch comedy format. Each episode had a theme. The show was notable for launching the careers of many performers, including Alanis Morissette, and writer Bill Prady, who would write and produce shows like The Big Bang Theory, Gilmore Girls and Dharma and Greg.  The show was produced by and aired on Ottawa's CTV station CJOH-TV. After production ended in 1990, the show continued in reruns on Nickelodeon through 1994, when it was replaced with the similar All That. The show is synonymous with Nick, and was at that time extremely popular, with the highest ratings overall on the channel. The show is also well known for introducing the network's iconic slime.  The program is the subject of the 2004 feature-length documentary, You Can't Do That on Film, directed by David Dillehunt.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 14,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 6,
            "title": "Season 6",
            "episodeCount": 10,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 7,
            "title": "Season 7",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 8,
            "title": "Season 8",
            "episodeCount": 5,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 9,
            "title": "Season 9",
            "episodeCount": 25,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 10,
            "title": "Season 10",
            "episodeCount": 5,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "double-dare",
    tmdbId: 80490,
    title: "Double Dare",
    network: "Nickelodeon",
    startYear: 2018,
    endYear: 2019,
    yearRange: "2018–2019",
    era: "1977-1989 Foundation",
    genre: "Game Shows & Preschool",
    rating: 7.6,
    totalSeasons: 2,
    totalEpisodes: 60,
    poster: "https://image.tmdb.org/t/p/w500/ac2mlG9B9Fq0jcBeVooo4u1qkKn.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/97k1knE3xRBY2jHMHio7ilkqa0u.jpg",
    overview: "The all-new Double Dare with Liza Koshy has all the trivia, physical challenges, and obstacles for the messiest game show on TV!",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 40,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "hey-dude",
    tmdbId: 2020,
    title: "Hey Dude",
    network: "Nickelodeon",
    startYear: 1989,
    endYear: 1991,
    yearRange: "1989–1991",
    era: "1977-1989 Foundation",
    genre: "Live-Action Comedy",
    rating: 6.9,
    totalSeasons: 5,
    totalEpisodes: 65,
    poster: "https://image.tmdb.org/t/p/w500/99jgKf9X82jbSVMVVuhKKr187VL.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/aaxWJ6oI348DqgAJpwYEGqgYB2M.jpg",
    overview: "Hey Dude is an American Western comedy series that aired from 1989 to 1991. The show was broadcast on the Nickelodeon network, and aired reruns on Nickelodeon until early 1999, and now on TeenNick ever since late 2011. Hey Dude was Nickelodeon's second original live action television series, following the 1984 series Out of Control.  The series was set on the fictional \"Bar None Dude Ranch\" near the city of Tucson, Arizona. It portrayed the lives of the ranch's owner, his son, a female ranch hand, and four teenage summer employees. Hey Dude was a comedy geared towards a teenage audience.  The complete series have been released on DVD. Only the first four seasons are on iTunes.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "doug",
    tmdbId: 384,
    title: "Doug",
    network: "Nickelodeon",
    startYear: 1991,
    endYear: 1999,
    yearRange: "1991–1999",
    era: "1990s Nicktoons Golden Era",
    genre: "Animation & Cartoons",
    rating: 7.2,
    totalSeasons: 7,
    totalEpisodes: 166,
    poster: "https://image.tmdb.org/t/p/w500/fEzGDVHsUlOhU59EKSePobldyIf.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/9coN2jb3hdDZzN6vxI26cMhElwS.jpg",
    overview: "Doug Funnie experiences common predicaments while attending school in his new hometown of Bluffington, Virginia.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 25,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 24,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 6,
            "title": "Season 6",
            "episodeCount": 8,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 7,
            "title": "Season 7",
            "episodeCount": 31,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "rugrats",
    tmdbId: 3022,
    title: "Rugrats",
    network: "Nickelodeon",
    startYear: 1991,
    endYear: 2004,
    yearRange: "1991–2004",
    era: "1990s Nicktoons Golden Era",
    genre: "Animation & Cartoons",
    rating: 7.6,
    totalSeasons: 9,
    totalEpisodes: 322,
    poster: "https://image.tmdb.org/t/p/w500/wmsINbZuEBLNP2Z26Xffx5NHJpW.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/fKpfCR3l0WukHTkI6Z2ySX1if4P.jpg",
    overview: "Focuses on a group of toddlers, most prominently Tommy, Chuckie, Phil, Lil, and Angelica, and their day-to-day lives, usually involving common life experiences that become adventures in the babies' imaginations. Adults in the series are almost always unaware of what the children are up to; however, this only provides more room for the babies to explore and discover their surroundings.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 25,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 51,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 50,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 27,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 25,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 6,
            "title": "Season 6",
            "episodeCount": 32,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 7,
            "title": "Season 7",
            "episodeCount": 18,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 8,
            "title": "Season 8",
            "episodeCount": 63,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 9,
            "title": "Season 9",
            "episodeCount": 31,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "the-ren-and-stimpy-show",
    tmdbId: 504,
    title: "The Ren & Stimpy Show",
    network: "Nickelodeon",
    startYear: 1991,
    endYear: 1995,
    yearRange: "1991–1995",
    era: "1990s Nicktoons Golden Era",
    genre: "Animation & Cartoons",
    rating: 7.6,
    totalSeasons: 5,
    totalEpisodes: 91,
    poster: "https://image.tmdb.org/t/p/w500/u4YZhMms48mgP756hniUcw6PQPU.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/c8m4NAE774Vsn5AZvn2bFarUtDX.jpg",
    overview: "Ren and Stimpy are a mismatch made in animation heaven with nothing in common but a life-long friendship and an incredible knack for getting into trouble. Join them in their bizarre and gross world for some outlandish situations coupled with hilarious jokes.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 17,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 17,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 27,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 17,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "are-you-afraid-of-the-dark",
    tmdbId: 2913,
    title: "Are You Afraid of the Dark?",
    network: "Nickelodeon",
    startYear: 1992,
    endYear: 2000,
    yearRange: "1992–2000",
    era: "1990s Nicktoons Golden Era",
    genre: "Mystery & Adventure",
    rating: 8.2,
    totalSeasons: 7,
    totalEpisodes: 91,
    poster: "https://image.tmdb.org/t/p/w500/2HA7bHYyWgQ0CeEq2mVepY30I7j.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/nXmuzHiT3ODY9v50x8ipfSAFaNs.jpg",
    overview: "This spooky anthology series for kids recounts ghost stories told by the young members of the Midnight Society as they gather around a campfire. Each episode opens with members of the Midnight Society at their secret spot in the woods, where they prepare their fire and the night's storyteller announces the title of the his or her offering. However, the cameras soon leave the storyteller and switch to the tale being told.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 6,
            "title": "Season 6",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 7,
            "title": "Season 7",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "all-that",
    tmdbId: 3814,
    title: "All That",
    network: "Nickelodeon",
    startYear: 1994,
    endYear: 2005,
    yearRange: "1994–2005",
    era: "1990s Nicktoons Golden Era",
    genre: "Live-Action Comedy",
    rating: 7.7,
    totalSeasons: 10,
    totalEpisodes: 179,
    poster: "https://image.tmdb.org/t/p/w500/x0yb77hjP0W5bRPJFL0FNMsd5uK.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/ouYCVksfFXZgI1D0G9A5izh3YMg.jpg",
    overview: "A zany sketch comedy featuring many wacky characters hosted for kids and by kids.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 15,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 21,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 21,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 19,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 6,
            "title": "Season 6",
            "episodeCount": 19,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 7,
            "title": "Season 7",
            "episodeCount": 19,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 8,
            "title": "Season 8",
            "episodeCount": 19,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 9,
            "title": "Season 9",
            "episodeCount": 16,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 10,
            "title": "Season 10",
            "episodeCount": 10,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "kenan-and-kel",
    tmdbId: 1835,
    title: "Kenan & Kel",
    network: "Nickelodeon",
    startYear: 1996,
    endYear: 2000,
    yearRange: "1996–2000",
    era: "1996–2000 Peak Sitcoms",
    genre: "Live-Action Comedy",
    rating: 8.1,
    totalSeasons: 4,
    totalEpisodes: 63,
    poster: "https://image.tmdb.org/t/p/w500/ftRkgMhF1CofVSLMeonh9Hjz7a4.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/aAHC2D9XaLcFtJ5cWPf1BYARuJn.jpg",
    overview: "Set in Chicago, the show follows the kid-friendly misadventures of two high-school friends who are always scheming and dreaming. Kenan, who works at a grocery store, constantly devises crazy plans to strike it rich, while orange-soda-loving buddy Kel is always dragged along for the ride despite his track record for messing things up.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 14,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 22,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 14,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "hey-arnold",
    tmdbId: 537,
    title: "Hey Arnold!",
    network: "Nickelodeon",
    startYear: 1996,
    endYear: 2004,
    yearRange: "1996–2004",
    era: "1990s Nicktoons Golden Era",
    genre: "Animation & Cartoons",
    rating: 8,
    totalSeasons: 5,
    totalEpisodes: 186,
    poster: "https://image.tmdb.org/t/p/w500/c1Yv042okfvMdT1Ulwlat9Tj70B.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/6neiLkVRYIVbbRTLhlSLtt8o5di.jpg",
    overview: "The daily life of Arnold--a fourth-grader with a wild imagination, street smarts and a head shaped like a football.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 38,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 37,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 38,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 31,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 42,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "catdog",
    tmdbId: 1567,
    title: "CatDog",
    network: "Nickelodeon",
    startYear: 1998,
    endYear: 2005,
    yearRange: "1998–2005",
    era: "1990s Nicktoons Golden Era",
    genre: "Animation & Cartoons",
    rating: 7.1,
    totalSeasons: 3,
    totalEpisodes: 132,
    poster: "https://image.tmdb.org/t/p/w500/fkSCg9negcHAVO3gXohqEidqrsX.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/ujmeZPV9A5AdwfTEuRWR1eqOMDR.jpg",
    overview: "The life and times of a cat and a dog with a unique twist: they're connected, literally. They share one body with a Dog's head at one end and Cat's head on the other. Adding to their dilemma is Cat's annoyance with Dog, mainly caused by Dog's stupidity and Cat's up-tight personality. Characters: Cat - Cat is the smarter one of the two brothers, and is always hatching some kind of plot to get his brother to calm down, so that Cat doesn't get beat around and hurt. Even though most of these plots involve messing with Dog's feeble mind, they often backfire on Cat, much to his dismay. It may not show all the time but, he deeply loves, and cares for his brother Dog. Dog - Dog is the more lovable of the two brothers, Dog loves to play and party and play some more, he loves baseball and playing fetch with frisbees, balls, sticks, etc, He is very friendly, and happy, but does have a breaking point. He's very sensitive, and if he fails at something he feels horrible, and worthless",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 41,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 69,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 22,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "the-wild-thornberrys",
    tmdbId: 2408,
    title: "The Wild Thornberrys",
    network: "Nickelodeon",
    startYear: 1998,
    endYear: 2004,
    yearRange: "1998–2004",
    era: "1990s Nicktoons Golden Era",
    genre: "Animation & Cartoons",
    rating: 7,
    totalSeasons: 5,
    totalEpisodes: 91,
    poster: "https://image.tmdb.org/t/p/w500/6SHAvvwmOFJwFhbkAqa6MjsiO7P.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/nVj1LYX8uOsdGVb9LcLN4YUTkDs.jpg",
    overview: "Travel the world with the Thornberrys and come face-to-face with blue sheep in Nepal, emus in Australia, marmots in Pakistan, flash floods in Siberia, Egyptian burial chambers, a runaway hot air balloon, a rock slide on the Karakoram Highway and more!",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 37,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 6,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 8,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "rocket-power",
    tmdbId: 2009,
    title: "Rocket Power",
    network: "Nickelodeon",
    startYear: 1999,
    endYear: 2004,
    yearRange: "1999–2004",
    era: "1990s Nicktoons Golden Era",
    genre: "Animation & Cartoons",
    rating: 7.7,
    totalSeasons: 3,
    totalEpisodes: 119,
    poster: "https://image.tmdb.org/t/p/w500/2As5aMc84mtTurD2DfDLytNLhkh.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/oBGchglw5lgrW7jc5UYK7IHsi4X.jpg",
    overview: "The daily lives of four friends who enjoy extreme sports, surfing, and getting into some crazy situations.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 44,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 34,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 41,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "as-told-by-ginger",
    tmdbId: 1760,
    title: "As Told by Ginger",
    network: "Nickelodeon",
    startYear: 2000,
    endYear: 2006,
    yearRange: "2000–2006",
    era: "1990s Nicktoons Golden Era",
    genre: "Animation & Cartoons",
    rating: 6.9,
    totalSeasons: 3,
    totalEpisodes: 44,
    poster: "https://image.tmdb.org/t/p/w500/l8BkBllw4hKOpbHxWRQSOC0lF4o.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/lXQpWlN24cxwBjNvqOUju2WouDg.jpg",
    overview: "As Told by Ginger focuses on middle schooler Ginger Foutley who, with her friends, tries to become more than a social geek.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 24,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 7,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "spongebob-squarepants",
    tmdbId: 387,
    title: "SpongeBob SquarePants",
    network: "Nickelodeon",
    startYear: 1999,
    endYear: "Present",
    yearRange: "1999–Present",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Animation & Cartoons",
    rating: 7.7,
    totalSeasons: 17,
    totalEpisodes: 656,
    poster: "https://image.tmdb.org/t/p/w500/5h0EU2lqBb03dp5vtRuUHJwqzem.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/aasp5EmwclAQbwfGABWLTNLhjwB.jpg",
    overview: "Deep down in the Pacific Ocean in the subterranean city of Bikini Bottom lives a square yellow sponge named SpongeBob SquarePants. SpongeBob lives in a pineapple with his pet snail, Gary, loves his job as a fry cook at the Krusty Krab, and has a knack for getting into all kinds of trouble without really trying. When he's not getting on the nerves of his cranky next door neighbor Squidward, SpongeBob can usually be found smack in the middle of all sorts of strange situations with his best buddy, the simple yet lovable starfish, Patrick, or his thrill-seeking surfer-girl squirrel pal, Sandy Cheeks.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 41,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 36,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 40,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 40,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 36,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 6,
            "title": "Season 6",
            "episodeCount": 47,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 7,
            "title": "Season 7",
            "episodeCount": 52,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 8,
            "title": "Season 8",
            "episodeCount": 52,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 9,
            "title": "Season 9",
            "episodeCount": 47,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 10,
            "title": "Season 10",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "the-fairly-oddparents",
    tmdbId: 4630,
    title: "The Fairly OddParents",
    network: "Nickelodeon",
    startYear: 2001,
    endYear: 2017,
    yearRange: "2001–2017",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Animation & Cartoons",
    rating: 7.6,
    totalSeasons: 10,
    totalEpisodes: 268,
    poster: "https://image.tmdb.org/t/p/w500/3ryMj7tIvVtiXyI2tLvHYTjOjq4.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/rMKFsYeK3LPJGk9xqUHhGdqA4aB.jpg",
    overview: "The zany, fast-paced adventures of a 10-year-old boy and his fairy godparents, who inadvertently create havoc as they grant wishes for their pint-sized charge.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 12,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 29,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 29,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 21,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 34,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 6,
            "title": "Season 6",
            "episodeCount": 18,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 7,
            "title": "Season 7",
            "episodeCount": 27,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 8,
            "title": "Season 8",
            "episodeCount": 18,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 9,
            "title": "Season 9",
            "episodeCount": 43,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 10,
            "title": "Season 10",
            "episodeCount": 37,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "invader-zim",
    tmdbId: 3793,
    title: "Invader ZIM",
    network: "Nickelodeon",
    startYear: 2001,
    endYear: 2006,
    yearRange: "2001–2006",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Animation & Cartoons",
    rating: 8.5,
    totalSeasons: 2,
    totalEpisodes: 46,
    poster: "https://image.tmdb.org/t/p/w500/nbphRMU1yjDjcMC5RCPyCxc4Yff.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/eCefaxvMxisEJHahp8Az2eBpwud.jpg",
    overview: "Zim dreams of greatness. Unfortunately, though, he's hopelessly inept as a space invader. Desperate to be rid of the annoying Zim, his planet's leaders send him on a mission to infiltrate Earth, providing him with leftover, cobbled-together equipment. To their consternation, Zim succeeds in setting up a base on Earth and infiltrating human culture, posing as a human child as he plots the planet's downfall. Only Zim's archnemesis, Dib, recognizes that Zim is an alien, and of course, nobody believes Dib's claims.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 36,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 10,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "the-adventures-of-jimmy-neutron-boy-genius",
    tmdbId: 2129,
    title: "The Adventures of Jimmy Neutron: Boy Genius",
    network: "Nickelodeon",
    startYear: 2002,
    endYear: 2006,
    yearRange: "2002–2006",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Animation & Cartoons",
    rating: 7.4,
    totalSeasons: 3,
    totalEpisodes: 76,
    poster: "https://image.tmdb.org/t/p/w500/dxUNSVBU03LuVSZ3rriui6a7Xvk.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/1BQqYdAAwTo1HBnXJrCNj6DQ9B3.jpg",
    overview: "Jimmy Neutron is the smartest kid in town. As a genius, Jimmy thinks most things can be solved with the invention of a new gizmo. But Jimmy usually takes the easy way out, and his backfiring gadgets result in comedic adventures.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 32,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 21,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 23,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "chalkzone",
    tmdbId: 4413,
    title: "ChalkZone",
    network: "Nickelodeon",
    startYear: 2002,
    endYear: 2008,
    yearRange: "2002–2008",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Animation & Cartoons",
    rating: 7.3,
    totalSeasons: 4,
    totalEpisodes: 110,
    poster: "https://image.tmdb.org/t/p/w500/MuylmYxxXnTBCmASj9586Ug1mk.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/hguRih18aMSiGi0Nxik0VNVvgjv.jpg",
    overview: "When anything is erased from a chalkboard, it’s not really gone – it just enters a realm called the Chalkzone. And fifth grader Rudy Tabootie found a way to go there! With a piece of “White Lightning” chalk, he can enter the Chalkzone any time he likes. In the Chalkzone, Rudy befriends Snap, a bold superhero Rudy drew years ago. But Rudy soon discovers not every doodle is friendly.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 16,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 23,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 37,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 34,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "my-life-as-a-teenage-robot",
    tmdbId: 178,
    title: "My Life as a Teenage Robot",
    network: "Nickelodeon",
    startYear: 2002,
    endYear: 2006,
    yearRange: "2002–2006",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Animation & Cartoons",
    rating: 7.4,
    totalSeasons: 3,
    totalEpisodes: 76,
    poster: "https://image.tmdb.org/t/p/w500/xHucEYE9gZDCqQA1tZeCJe9x0JN.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/cCy8zz9QcI3bzzfMtbvixk7hYmq.jpg",
    overview: "Jenny, aka XJ-9, is a super-powered robot with a super-sensitive teenage heart. Her primary function is protecting the planet from disaster, but – like all teenagers – she has her own ideas about how she would like to live her life. Bored with being a superhero, Jenny wants to do something really exciting – like go to high school!",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 24,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "drake-and-josh",
    tmdbId: 2038,
    title: "Drake & Josh",
    network: "Nickelodeon",
    startYear: 2004,
    endYear: 2007,
    yearRange: "2004–2007",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Live-Action Comedy",
    rating: 8.4,
    totalSeasons: 4,
    totalEpisodes: 57,
    poster: "https://image.tmdb.org/t/p/w500/udCvGctktHvvf8w51XyTPfcmzDa.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/kxo1T84BTJESTtIw80N984EbmWu.jpg",
    overview: "Fifteen-year-old Drake and Josh are schoolmates, but not close friends. Drake views Josh as weird and a bit of a goof. So, imagine Drake's shock when he finds out that this \"goof\" is about to become his new step-brother and roommate when his mother marries Josh's father. A spin off of The Amanda Show.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 6,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 14,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 17,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "danny-phantom",
    tmdbId: 2309,
    title: "Danny Phantom",
    network: "Nickelodeon",
    startYear: 2004,
    endYear: 2007,
    yearRange: "2004–2007",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Action & Superhero",
    rating: 8.3,
    totalSeasons: 3,
    totalEpisodes: 49,
    poster: "https://image.tmdb.org/t/p/w500/pBUOFBmZLaIxzjDjQP7d3QZrd4w.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/lnHFty7PsAnizaNjb509Kps6qeP.jpg",
    overview: "Danny Fenton was once your typical kid until he accidentally blew up his parents' laboratory and became ghost-hunting superhero Danny Phantom. Now half-ghost, Danny's picked up paranormal powers, but only his sister, Jazz, and best friends, Samantha and Tucker, know his secret. Danny's busy fighting ghosts, saving Casper High and hiding his new identity all while trying to graduate.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 17,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 12,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "zoey-101",
    tmdbId: 1778,
    title: "Zoey 101",
    network: "Nickelodeon",
    startYear: 2005,
    endYear: 2008,
    yearRange: "2005–2008",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Live-Action Comedy",
    rating: 8.1,
    totalSeasons: 4,
    totalEpisodes: 65,
    poster: "https://image.tmdb.org/t/p/w500/3eOM57RTccTSvqcYFhWwm9DAba8.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/92adEq7w76pC5Lry50N0PTsjJ1.jpg",
    overview: "Zoey 101 is an American television series which originally aired on Nickelodeon from January 9, 2005 until May 2, 2008. It focuses on the lives of teenager Zoey Brooks and her friends as they attend Pacific Coast Academy, a fictional boarding school in Southern California. It was created by Dan Schneider. It was initially filmed at Pepperdine University in Malibu, California, then at stages in Valencia, California beginning in season 3. It was nominated for an \"Outstanding Children's Program\" Emmy in 2005. Zoey 101 was the most expensive production ever for Nickelodeon series, as it was shot completely on location in Malibu. It was also Nickelodeon's best performance for a series premiere in almost eight years. Despite this, many critics have made negative comments about the show, its setting, and its characters.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 25,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 14,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "neds-declassified",
    tmdbId: 1600,
    title: "Ned's Declassified School Survival Guide",
    network: "Nickelodeon",
    startYear: 2004,
    endYear: 2007,
    yearRange: "2004–2007",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Live-Action Comedy",
    rating: 8.5,
    totalSeasons: 3,
    totalEpisodes: 55,
    poster: "https://image.tmdb.org/t/p/w500/3kUXoJFmj6vOdmqMMoiYZj0eY2F.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/uxpYsuTkfSMdTzR2LIkkjMiaybv.jpg",
    overview: "The whacky adventures of Ned Bigby and his best pals Moze and Cookie at James K. Polk Middle School, as \"every-kid\" Ned shatters the fourth wall to share tips and tricks on navigating middle school or junior high hurdles. Ned's not super cool, and he has no superpowers. He is, however, witty, well-groomed, upbeat and self-aware. Moreover, with more than a little help from his two best friends, he's equipped to conquer middle school minefields. From crushing bullies to crushes, from off- the-wall, mean and cool teachers to pop quizzes, elections and detentions, Ned knows that nothing, including the seventh grade, is as bad as it seems, and friendship matters most.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 22,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "unfabulous",
    tmdbId: 2967,
    title: "Unfabulous",
    network: "Nickelodeon",
    startYear: 2004,
    endYear: 2007,
    yearRange: "2004–2007",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Live-Action Comedy",
    rating: 7,
    totalSeasons: 3,
    totalEpisodes: 41,
    poster: "https://image.tmdb.org/t/p/w500/oOqzMXvwAwIHGELwGP0HZB56AQy.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/3TvJico2kyNq64MQlWjqx3jWDnJ.jpg",
    overview: "Unfabulous is an American children's television series that aired on Nickelodeon. The series is about an \"unfabulous\" 7th Grade middle school student named Addie Singer, played by Emma Roberts. The show, which debuted in late summer 2004, was one of the most-watched programs in the United States among children between the age of 10 and 16 and was created by Sue Rose, who previously created the animated series Pepper Ann and Angela Anaconda.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 15,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "avatar-the-last-airbender",
    tmdbId: 82452,
    title: "Avatar: The Last Airbender",
    network: "Nickelodeon",
    startYear: 2024,
    endYear: "Present",
    yearRange: "2024–Present",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Action & Superhero",
    rating: 7.8,
    totalSeasons: 2,
    totalEpisodes: 15,
    poster: "https://image.tmdb.org/t/p/w500/lzZpWEaqzP0qVA5nkCc5ASbNcSy.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/aVvRQJ2Ckhlym4uh0YGc166CUoP.jpg",
    overview: "A young boy known as the Avatar must master the four elemental powers to save a world at war — and fight a ruthless enemy bent on stopping him.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 8,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 7,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "el-tigre",
    tmdbId: 6046,
    title: "El Tigre: The Adventures of Manny Rivera",
    network: "Nickelodeon",
    startYear: 2007,
    endYear: 2008,
    yearRange: "2007–2008",
    era: "2000s Teen Sitcoms & Peaks",
    genre: "Animation & Cartoons",
    rating: 7.8,
    totalSeasons: 1,
    totalEpisodes: 50,
    poster: "https://image.tmdb.org/t/p/w500/vHnqmtAoEN8vaA6O8fd0n95Qcru.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/oFfGcKP9kbPjTtbgVDNvklT49vk.jpg",
    overview: "The daily adventures of a 12 year old Mexican superhero dealing with bizarre enemies, as well as his own superhero father and villain grandfather.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 50,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "icarly",
    tmdbId: 5371,
    title: "iCarly",
    network: "Nickelodeon",
    startYear: 2007,
    endYear: 2012,
    yearRange: "2007–2012",
    era: "2009-2014 Golden Era",
    genre: "Live-Action Comedy",
    rating: 8,
    totalSeasons: 6,
    totalEpisodes: 107,
    poster: "https://image.tmdb.org/t/p/w500/zswxst53aM8g2LysdVbtQNJAiKM.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/u3rph1KVUOKbOtrPIgCb27H08Fy.jpg",
    overview: "Watch Carly, Sam, and Freddie, as they try to balance their everyday 8th grade lives with their newfound fame managing and starring in the most awesome show on the web.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 25,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 25,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 11,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 6,
            "title": "Season 6",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "true-jackson-vp",
    tmdbId: 7714,
    title: "True Jackson, VP",
    network: "Nickelodeon",
    startYear: 2008,
    endYear: 2011,
    yearRange: "2008–2011",
    era: "2009-2014 Golden Era",
    genre: "Live-Action Comedy",
    rating: 7.9,
    totalSeasons: 3,
    totalEpisodes: 60,
    poster: "https://image.tmdb.org/t/p/w500/xZ9UnBNZGIiYaVtgSJmtPclQFNm.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/tkQlqnRIXk2VfCZILITIAaJ87xN.jpg",
    overview: "A 15-year-old fashionista lands the opportunity of a lifetime when the CEO of Mad Style hires her as the vice president of its youth apparel division.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 14,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "big-time-rush",
    tmdbId: 31356,
    title: "Big Time Rush",
    network: "Nickelodeon",
    startYear: 2009,
    endYear: 2013,
    yearRange: "2009–2013",
    era: "2009-2014 Golden Era",
    genre: "Live-Action Comedy",
    rating: 8.6,
    totalSeasons: 4,
    totalEpisodes: 70,
    poster: "https://image.tmdb.org/t/p/w500/34y5JjZYj2paoxA0RXEppU5LRpb.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/v8NIhg212wWoW4wb3Psqvjzbwfr.jpg",
    overview: "Four teenage friends move from Minneapolis to Los Angeles to form a potential chart-topping boy band after Kendall is inadvertently discovered by an eccentric record executive, Gustavo Rocque. As they seize this opportunity of a lifetime, these friends embark on an exciting comedy and music-filled journey to prove to themselves and their record label that they are serious about their new career choice.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 18,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 27,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 12,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "victorious",
    tmdbId: 31251,
    title: "Victorious",
    network: "Nickelodeon",
    startYear: 2010,
    endYear: 2013,
    yearRange: "2010–2013",
    era: "2009-2014 Golden Era",
    genre: "Live-Action Comedy",
    rating: 8.2,
    totalSeasons: 4,
    totalEpisodes: 57,
    poster: "https://image.tmdb.org/t/p/w500/2Jc4L48qEwN9HyzqsdaSX1BCGMJ.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/jpR7mT5nFAzWSGPseLpfFisoUtN.jpg",
    overview: "Aspiring singer Tori Vega navigates life while attending a performing arts high school called Hollywood Arts.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 19,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 12,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "tuff-puppy",
    tmdbId: 18828,
    title: "T.U.F.F. Puppy",
    network: "Nickelodeon",
    startYear: 2010,
    endYear: 2015,
    yearRange: "2010–2015",
    era: "2009-2014 Golden Era",
    genre: "Animation & Cartoons",
    rating: 7.2,
    totalSeasons: 3,
    totalEpisodes: 115,
    poster: "https://image.tmdb.org/t/p/w500/mzJSwX75Gjty8hZIEbqblPbEvkl.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/d0uzkTgU8YHrz1vw9MN5bYKhiYx.jpg",
    overview: "In the fictional city of Petropolis dog Dudley Puppy works as a spy for the organization T.U.F.F. (Turbo Undercover Fighting Force). Together with his partner, a cat named Kitty Katswell, Dudley works to protect Petropolis.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 50,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 50,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 15,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "the-legend-of-korra",
    tmdbId: 33880,
    title: "The Legend of Korra",
    network: "Nickelodeon",
    startYear: 2012,
    endYear: 2014,
    yearRange: "2012–2014",
    era: "2009-2014 Golden Era",
    genre: "Action & Superhero",
    rating: 8.2,
    totalSeasons: 4,
    totalEpisodes: 52,
    poster: "https://image.tmdb.org/t/p/w500/dZgYvSfuh1YHDrJuILlVQ5oA2hF.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/hmrNfrUl3FFaymDj6Iw5oKQjIs2.jpg",
    overview: "Avatar Korra, a headstrong, rebellious, feisty young woman who continually challenges and breaks with tradition, is on her quest to become a fully realized Avatar. In this story, the Avatar struggles to find balance within herself.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Book One: Air",
            "episodeCount": 12,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Book Two: Spirits",
            "episodeCount": 14,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Book Three: Change",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Book Four: Balance",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "tmnt-2012",
    tmdbId: 51817,
    title: "Teenage Mutant Ninja Turtles",
    network: "Nickelodeon",
    startYear: 2012,
    endYear: 2017,
    yearRange: "2012–2017",
    era: "2009-2014 Golden Era",
    genre: "Action & Superhero",
    rating: 8.3,
    totalSeasons: 5,
    totalEpisodes: 124,
    poster: "https://image.tmdb.org/t/p/w500/n0DN6kJf0kGeuNFUYLT6eZe5ERR.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/7NWAe3Bc7s3hYDKdarkwGuxT1GM.jpg",
    overview: "The Teenage Mutant Ninja Turtles are back in an all-new animated series on Nickelodeon! Surfacing topside for the first time on their fifteenth birthday, the titular turtles, Leonardo, Michelangelo, Raphael and Donatello, find that life out of the sewers isn't exactly what they thought it would be. Now the turtles must work together as a team to take on new enemies that arise to take over New York City.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Tales of the Teenage Mutant Ninja Turtles",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "sam-and-cat",
    tmdbId: 45666,
    title: "Sam & Cat",
    network: "Nickelodeon",
    startYear: 2013,
    endYear: 2014,
    yearRange: "2013–2014",
    era: "2009-2014 Golden Era",
    genre: "Live-Action Comedy",
    rating: 7.6,
    totalSeasons: 1,
    totalEpisodes: 35,
    poster: "https://image.tmdb.org/t/p/w500/8zL3NVH0owqVDxKvlnG3Df5aWuT.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/dilTZGypINQKfXB5ZFs2nSfcN94.jpg",
    overview: "Sam Puckett is loud, independent, and tough as nails, while Cat Valentine is sweet as pie and super flighty. But that doesn't stop this unlikely pair from becoming best buds and roomies!  Together, they're a power duo with a love for fun and adventure -- it's just too bad that it doesn't come cheap. Burgers at their favorite robot restaurant Bots don't grow on trees, after all. A booming out-of-home babysitting business quickly becomes the answer to their empty-pocket problems, but also an extra reason for countless wacky adventures to come!",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 35,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "the-haunted-hathaways",
    tmdbId: 59268,
    title: "The Haunted Hathaways",
    network: "Nickelodeon",
    startYear: 2013,
    endYear: 2015,
    yearRange: "2013–2015",
    era: "2009-2014 Golden Era",
    genre: "Live-Action Comedy",
    rating: 7.2,
    totalSeasons: 2,
    totalEpisodes: 47,
    poster: "https://image.tmdb.org/t/p/w500/dUhGlPZVWf8KCt4xMZtG1cymHRZ.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/feRjWFGB5uNcQXAVe68L3tDhzpU.jpg",
    overview: "When Michelle Hathaway relocates to New Orleans to open a bakery with her daughters Taylor and Frankie, they quickly learn that life in the “Big Easy” is very different. Unbeknownst to them, their new home is already occupied by a ghost family comprised of jazz musician father Ray Preston and his sons Miles and Louie. After agreeing to live under one roof, they come to care about and rely on one another while driving each other crazy – just like any normal family would. Though leery at first, the Hathaways soon discover how much fun life can be when living with ghosts.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 21,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "the-thundermans",
    tmdbId: 58981,
    title: "The Thundermans",
    network: "Nickelodeon",
    startYear: 2013,
    endYear: 2018,
    yearRange: "2013–2018",
    era: "2009-2014 Golden Era",
    genre: "Live-Action Comedy",
    rating: 8,
    totalSeasons: 4,
    totalEpisodes: 98,
    poster: "https://image.tmdb.org/t/p/w500/1tIYEyjK1LLcX0jYK3ZouT7601o.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/7Z4mwfQGoARtNxxQEPp5hKNclJi.jpg",
    overview: "Meet The Thundermans, a typical suburban family that happens to have astounding superpowers. At the center of the action are the 14-year-old Thunderman twins, who share the same bathroom, the same school, and the same annoying little siblings. Their only difference? The sister is a super student with a super sunny disposition who super looks forward to being a superhero someday, and her twin brother is a super villain.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 24,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 25,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 29,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "henry-danger",
    tmdbId: 61852,
    title: "Henry Danger",
    network: "Nickelodeon",
    startYear: 2014,
    endYear: 2020,
    yearRange: "2014–2020",
    era: "2009-2014 Golden Era",
    genre: "Live-Action Comedy",
    rating: 8.3,
    totalSeasons: 5,
    totalEpisodes: 121,
    poster: "https://image.tmdb.org/t/p/w500/f3TEP5SROTpL6e520ohhSNbUv1E.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/1pnaMzcTXU6LmBd9rf4ZvNGBnce.jpg",
    overview: "When 13-year-old Henry Hart lands a job as Danger, the sidekick-in-training to superhero Captain Man, he must learn to navigate a double life balancing the challenges of 8th grade with the crazy adventures of a real-life crime fighter!",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 25,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 18,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 19,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 39,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "nicky-ricky-dicky-dawn",
    tmdbId: 61854,
    title: "Nicky, Ricky, Dicky & Dawn",
    network: "Nickelodeon",
    startYear: 2014,
    endYear: 2018,
    yearRange: "2014–2018",
    era: "2009-2014 Golden Era",
    genre: "Live-Action Comedy",
    rating: 7.1,
    totalSeasons: 4,
    totalEpisodes: 84,
    poster: "https://image.tmdb.org/t/p/w500/nBkA2uXAaySBmlrinn5KroFZn94.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/rewalTto9U3qOysTv54HAwpcSIv.jpg",
    overview: "The story of a 10-year-old girl Dawn Haley whose sibling rivalry with her three brothers is heightened by the fact that they are quadruplets.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 24,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 14,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "bella-and-the-bulldogs",
    tmdbId: 62725,
    title: "Bella and the Bulldogs",
    network: "Nickelodeon",
    startYear: 2015,
    endYear: 2016,
    yearRange: "2015–2016",
    era: "2009-2014 Golden Era",
    genre: "Live-Action Comedy",
    rating: 7.7,
    totalSeasons: 2,
    totalEpisodes: 40,
    poster: "https://image.tmdb.org/t/p/w500/5jTmX79QjbuBuVnH9xVoA8jFAMT.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/gxbkD5VT4wUf9ModAwAQWt3wVun.jpg",
    overview: "A head cheerleader's life takes an unexpected twist when her rifle-like throwing arm takes her from the sidelines to becoming her middle school’s starting quarterback. Bella Dawson is a confident, caring and talented teenager, who suddenly finds herself fulfilling a lifelong dream but also having to navigate the world of her teammates Troy, Sawyer and Newt, without losing her two best friends, Pepper and Sophie from the cheer squad.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "breadwinners",
    tmdbId: 27318,
    title: "Breadwinners",
    network: "Nickelodeon",
    startYear: 2014,
    endYear: 2016,
    yearRange: "2014–2016",
    era: "2009-2014 Golden Era",
    genre: "Animation & Cartoons",
    rating: 4.5,
    totalSeasons: 2,
    totalEpisodes: 77,
    poster: "https://image.tmdb.org/t/p/w500/eOWAf4jeNPQX2JLMdJ3T1ad1kqR.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/gIXG4e2T8LmQckDlWnNjaBIt7GL.jpg",
    overview: "Two ducks fly around in a rocket-powered van, delivering bread to other ducks in Pondgea.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 38,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 39,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "game-shakers",
    tmdbId: 64264,
    title: "Game Shakers",
    network: "Nickelodeon",
    startYear: 2015,
    endYear: 2019,
    yearRange: "2015–2019",
    era: "2015-2019 Modern Hits",
    genre: "Live-Action Comedy",
    rating: 7.3,
    totalSeasons: 3,
    totalEpisodes: 63,
    poster: "https://image.tmdb.org/t/p/w500/7TMp3RMf9DCZaaR9XeAQ1N6tby4.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/7XQopautHwQzRqbIpQWu3paiAeW.jpg",
    overview: "A live-action sitcom about two 12-year-old girls who start a multi-million-dollar gaming company and take on rap superstar Double G as a business partner.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 21,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 24,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 18,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "harvey-beaks",
    tmdbId: 62487,
    title: "Harvey Beaks",
    network: "Nickelodeon",
    startYear: 2015,
    endYear: 2017,
    yearRange: "2015–2017",
    era: "2015-2019 Modern Hits",
    genre: "Animation & Cartoons",
    rating: 6.4,
    totalSeasons: 2,
    totalEpisodes: 98,
    poster: "https://image.tmdb.org/t/p/w500/8ZyogSmk6UFKz6Cz3VOo93QRuB4.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/1MgkWA4WNSZcfYeumJ3KdxZa3Gy.jpg",
    overview: "A mild-mannered young bird and his best friends, a pair of rambunctious siblings called Fee and Foo, seek adventure and mischief in the magical forest that they call home.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 52,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 46,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "pig-goat-banana-cricket",
    tmdbId: 64931,
    title: "Pig Goat Banana Cricket",
    network: "Nickelodeon",
    startYear: 2015,
    endYear: 2018,
    yearRange: "2015–2018",
    era: "2015-2019 Modern Hits",
    genre: "Animation & Cartoons",
    rating: 4.3,
    totalSeasons: 2,
    totalEpisodes: 40,
    poster: "https://image.tmdb.org/t/p/w500/7mnFD6gdUVwFzLGsNc11xdtezD5.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/61nE6neRXx5AvVcn4hDNnoAuWFy.jpg",
    overview: "Classic iconic Nickelodeon TV series.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 14,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "make-it-pop",
    tmdbId: 62375,
    title: "Make It Pop",
    network: "Nickelodeon",
    startYear: 2015,
    endYear: 2016,
    yearRange: "2015–2016",
    era: "2015-2019 Modern Hits",
    genre: "Live-Action Comedy",
    rating: 7.8,
    totalSeasons: 2,
    totalEpisodes: 41,
    poster: "https://image.tmdb.org/t/p/w500/ymQYPPk9MJcFyE2FFsSRNXVMWZq.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/2OACIZOu8XJfRks8cE4z3VOg6Q9.jpg",
    overview: "What do an aspiring pop diva, a fashionista and a book worm have in common? Music! After being randomly selected to room together at Mackendrick Prep, Sun Hi, Jodi and Corki must learn to live together in harmony... literally. Can they achieve pop stardom in a school where academics come first and the arts come last? How will these rising stars balance music, grades, relationships and crushes? There's only one way to find out! Get ready for fun, drama, and musical comedy with a K-pop twist and an EDM beat!",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 21,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "the-loud-house",
    tmdbId: 68073,
    title: "The Loud House",
    network: "Nickelodeon",
    startYear: 2016,
    endYear: "Present",
    yearRange: "2016–Present",
    era: "2015-2019 Modern Hits",
    genre: "Animation & Cartoons",
    rating: 7.8,
    totalSeasons: 10,
    totalEpisodes: 413,
    poster: "https://image.tmdb.org/t/p/w500/v0xMCeZIkgBUQtiije0IDc8ReHr.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/jQmYRTt29hTNFGdNdwFVazOrDpO.jpg",
    overview: "Welcome to the Loud House, where life can get pretty crazy. One boy, TEN girls?! Lincoln Loud wouldn’t change it for the world!",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 52,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 49,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 48,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 50,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 47,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 6,
            "title": "Season 6",
            "episodeCount": 49,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 7,
            "title": "Season 7",
            "episodeCount": 38,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 8,
            "title": "Season 8",
            "episodeCount": 22,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 9,
            "title": "Season 9",
            "episodeCount": 38,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 10,
            "title": "Season 10",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "school-of-rock",
    tmdbId: 65876,
    title: "School of Rock",
    network: "Nickelodeon",
    startYear: 2016,
    endYear: 2018,
    yearRange: "2016–2018",
    era: "2015-2019 Modern Hits",
    genre: "Live-Action Comedy",
    rating: 7.3,
    totalSeasons: 3,
    totalEpisodes: 45,
    poster: "https://image.tmdb.org/t/p/w500/2bgBpNELVO3FsE7iXwdJYeRDzyR.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/dnvomwn6vEAmkpDtHU2A8tmCI1D.jpg",
    overview: "A group of rule-abiding prep school students – Zack, Lawrence, Freddy, Summer and Tomika – learn to take risks and reach new heights thanks to substitute teacher Dewey Finn, a down-on-his-luck musician who uses the language of rock ‘n’ roll to inspire his class to form a secret band. Throughout the school year, these middle-school classmates find themselves navigating relationships, discovering their unknown talents and learning lessons on loyalty and friendships.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 12,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "i-am-frankie",
    tmdbId: 73698,
    title: "I Am Frankie",
    network: "Nickelodeon",
    startYear: 2017,
    endYear: 2018,
    yearRange: "2017–2018",
    era: "2015-2019 Modern Hits",
    genre: "Live-Action Comedy",
    rating: 7.2,
    totalSeasons: 2,
    totalEpisodes: 42,
    poster: "https://image.tmdb.org/t/p/w500/71zzfzIzepAQxkn1fpKEFJKZlGU.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/6CHdCyOt1fHcWJ1KQyvowhTfn1x.jpg",
    overview: "Frankie Gaines looks like a typical teenager, but she's actually a cutting edge, experimental android who must hide her true identity to avoid being tracked down by the evil tech company EGG Labs.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 22,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "rise-tmnt",
    tmdbId: 81026,
    title: "Rise of the Teenage Mutant Ninja Turtles",
    network: "Nickelodeon",
    startYear: 2018,
    endYear: 2020,
    yearRange: "2018–2020",
    era: "2015-2019 Modern Hits",
    genre: "Action & Superhero",
    rating: 7.4,
    totalSeasons: 2,
    totalEpisodes: 70,
    poster: "https://image.tmdb.org/t/p/w500/4LZxcn6nWG1yWBKG0RD98HY13b4.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/tyMkJH0YvK6uBydUbN1nkW4Ad3f.jpg",
    overview: "Rise up! The Teenage Mutant Ninja Turtles get an all-new look, new weapons, and awesome new powers! Join the legendary heroes, Raph, Leo, Donnie and Mikey as these brothers discover a Hidden City beneath New York, learn amazing mystic ninja skills, battle absurd mutants… and always find time for a slice of their favorite pizza! Cowabunga!",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 46,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 24,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "danger-force",
    tmdbId: 99583,
    title: "Danger Force",
    network: "Nickelodeon",
    startYear: 2020,
    endYear: 2024,
    yearRange: "2020–2024",
    era: "2020s Next Gen & Spinoffs",
    genre: "Live-Action Comedy",
    rating: 7.9,
    totalSeasons: 3,
    totalEpisodes: 65,
    poster: "https://image.tmdb.org/t/p/w500/gsvZYRnpcYJoefRlFWFKx9o0P4H.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/s1pIx94IaokrvqTC5p4rGuECKbW.jpg",
    overview: "Captain Man has a new crew of superhero sidekicks - Danger Force. Captain Man and Schwoz create a fake school to train the kids to harness their uncontrollable superpowers to fight crime.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "glitch-techs",
    tmdbId: 98494,
    title: "Glitch Techs",
    network: "Nickelodeon",
    startYear: 2020,
    endYear: 2020,
    yearRange: "2020–2020",
    era: "2020s Next Gen & Spinoffs",
    genre: "Action & Superhero",
    rating: 8.2,
    totalSeasons: 2,
    totalEpisodes: 19,
    poster: "https://image.tmdb.org/t/p/w500/hQMgyyCihjbzgLy7WwtQ3dAvRzm.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/ojyovqp6R40pSVUL0Ct17Jf0b6a.jpg",
    overview: "Game-world monsters are wreaking real-world havoc. Here comes tech support!",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 9,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 10,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "its-pony",
    tmdbId: 98240,
    title: "It's Pony",
    network: "Nickelodeon",
    startYear: 2020,
    endYear: 2022,
    yearRange: "2020–2022",
    era: "2020s Next Gen & Spinoffs",
    genre: "Animation & Cartoons",
    rating: 6.3,
    totalSeasons: 2,
    totalEpisodes: 78,
    poster: "https://image.tmdb.org/t/p/w500/fKbrywNuKgobP7pMDzjhvsTLfJU.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/9HdOAnMSfXxzqKT8GyelesuofVf.jpg",
    overview: "A normal girl’s life is made extraordinary by her best friend – an unpredictable, outrageous, and hilarious talking pony. No matter the complications he causes, Annie knows that everything is better when Pony is around.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 39,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 39,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "tyler-perrys-young-dylan",
    tmdbId: 99486,
    title: "Tyler Perry's Young Dylan",
    network: "Nickelodeon",
    startYear: 2020,
    endYear: 2025,
    yearRange: "2020–2025",
    era: "2020s Next Gen & Spinoffs",
    genre: "Live-Action Comedy",
    rating: 7.7,
    totalSeasons: 5,
    totalEpisodes: 85,
    poster: "https://image.tmdb.org/t/p/w500/gch0Y3uJTsHhbEgMdmpDx9Wippc.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/vhQffuCmvj9LGl5ZaEdt90VjfcM.jpg",
    overview: "Young Dylan’s grandmother decides to send him to live indefinitely with her affluent son’s family. The Wilson family household is soon turned upside down as lifestyles clash between aspiring hip hop star and his straight-laced cousins.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 14,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 19,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 19,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "side-hustle",
    tmdbId: 112489,
    title: "Side Hustle",
    network: "Nickelodeon",
    startYear: 2020,
    endYear: 2022,
    yearRange: "2020–2022",
    era: "2020s Next Gen & Spinoffs",
    genre: "Live-Action Comedy",
    rating: 7.3,
    totalSeasons: 2,
    totalEpisodes: 46,
    poster: "https://image.tmdb.org/t/p/w500/sTDn4xp6KcnjDLCpOarymUoSlAz.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/1umlfhQAWuRR6iyo8gD90vrN0wC.jpg",
    overview: "After accidentally setting their principal's boat on fire, best friends Lex, Presley, & Munchy create an app to get jobs to pay off their debt. They'll do whatever it takes, no matter how embarrassing.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 25,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 21,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "kamp-koral",
    tmdbId: 99588,
    title: "Kamp Koral: SpongeBob's Under Years",
    network: "Nickelodeon",
    startYear: 2021,
    endYear: 2024,
    yearRange: "2021–2024",
    era: "2020s Next Gen & Spinoffs",
    genre: "Animation & Cartoons",
    rating: 7.2,
    totalSeasons: 2,
    totalEpisodes: 75,
    poster: "https://image.tmdb.org/t/p/w500/7XkNkYXiqW8sS8SHzToVo5vmzbQ.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/1qCGrhbbBLZpPY1NhyDjGymwq0X.jpg",
    overview: "SpongeBob and friends spend the summer catching jellyfish, building camp-fires, and swimming in Lake Yuckymuck at Camp Coral, located in the Kelp Forest.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 50,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 25,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "the-patrick-star-show",
    tmdbId: 126824,
    title: "The Patrick Star Show",
    network: "Nickelodeon",
    startYear: 2021,
    endYear: "Present",
    yearRange: "2021–Present",
    era: "2020s Next Gen & Spinoffs",
    genre: "Animation & Cartoons",
    rating: 6,
    totalSeasons: 6,
    totalEpisodes: 151,
    poster: "https://image.tmdb.org/t/p/w500/44zbV1t35gxgcSN7sTlkUY85GC9.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/kP7pCxfml6erWC9aB72ALtNawJq.jpg",
    overview: "Follow a younger Patrick Star living at home with his family, where he hosts his own variety show for the neighborhood from his television-turned-bedroom.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 50,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 23,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 25,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Season 5",
            "episodeCount": 26,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 6,
            "title": "Season 6",
            "episodeCount": 1,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "middlemost-post",
    tmdbId: 127727,
    title: "Middlemost Post",
    network: "Nickelodeon",
    startYear: 2021,
    endYear: 2022,
    yearRange: "2021–2022",
    era: "2020s Next Gen & Spinoffs",
    genre: "Animation & Cartoons",
    rating: 7.8,
    totalSeasons: 2,
    totalEpisodes: 62,
    poster: "https://image.tmdb.org/t/p/w500/4YYG6xn24XwEAvgQVgg6K1Gmhpy.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/1cKmoepeC6iUAGERULgOyyzhlhd.jpg",
    overview: "When a reformed raincloud teams up with a shipwrecked sea-postman and a magic walrus, the three form the Middlemost Post — the wackiest and most loveable postal service on Mt. Middlemost.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 38,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 24,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "that-girl-lay-lay",
    tmdbId: 135037,
    title: "That Girl Lay Lay",
    network: "Nickelodeon",
    startYear: 2021,
    endYear: 2024,
    yearRange: "2021–2024",
    era: "2020s Next Gen & Spinoffs",
    genre: "Live-Action Comedy",
    rating: 6.6,
    totalSeasons: 2,
    totalEpisodes: 46,
    poster: "https://image.tmdb.org/t/p/w500/zqHF8bo8YjqMKZoHqXCAZRDiwoS.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/Gd30FPDPqoasShuFusTJveXbyS.jpg",
    overview: "That Girl Lay Lay follows Lay Lay, the perfect hype girl and best friend that anyone could ever want from their personal affirmation app. Struggling to make her mark at school and needing a best friend to talk to, Sadie wishes upon a star that Lay Lay was real and could help teach her how to stand out. When her wish comes true and Lay Lay is magically brought to life, the two friends learn that when they are together, they can accomplish anything, and navigate life as teenagers and discover who they truly are.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 13,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 33,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "the-really-loud-house",
    tmdbId: 211779,
    title: "The Really Loud House",
    network: "Nickelodeon",
    startYear: 2022,
    endYear: 2024,
    yearRange: "2022–2024",
    era: "2020s Next Gen & Spinoffs",
    genre: "Live-Action Comedy",
    rating: 7.5,
    totalSeasons: 2,
    totalEpisodes: 40,
    poster: "https://image.tmdb.org/t/p/w500/sMQiGeozy1xUWjhlbcp2QArtnPV.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/drq6G92EyHIZ29RU8jGDw9gMhJF.jpg",
    overview: "12-year-old Lincoln Loud goes on new adventures in the town of Royal Woods with his best friend Clyde McBride, while also navigating the chaos of living in a family with 10 sisters.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "transformers-earthspark",
    tmdbId: 157747,
    title: "Transformers: EarthSpark",
    network: "Nickelodeon",
    startYear: 2022,
    endYear: 2025,
    yearRange: "2022–2025",
    era: "2020s Next Gen & Spinoffs",
    genre: "Action & Superhero",
    rating: 7.1,
    totalSeasons: 4,
    totalEpisodes: 40,
    poster: "https://image.tmdb.org/t/p/w500/jLwU37QusZDkkOuFNb1TA6NQZNT.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/gzVkLZOM0er10OwEUJyhl9G7oE7.jpg",
    overview: "The Malto Family’s world turns upside down when the Terrans, the first Earthborn Transformers robots, spark to life. The Terrans will forge an alliance between the human Malto family and the legendary Autobots, uniting them in a shared mission.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 22,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 9,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 7,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Season 4",
            "episodeCount": 2,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "monster-high",
    tmdbId: 41974,
    title: "Monster High",
    network: "Nickelodeon",
    startYear: 2010,
    endYear: 2015,
    yearRange: "2010–2015",
    era: "2020s Next Gen & Spinoffs",
    genre: "Animation & Cartoons",
    rating: 7.7,
    totalSeasons: 6,
    totalEpisodes: 178,
    poster: "https://image.tmdb.org/t/p/w500/qq9jwjFk8QYz55uy9MiTC1FcfEf.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/A3911g7dHJkmU5cPzHe00unALlz.jpg",
    overview: "In the town of New Salem, the teenage children of famous monsters, such as Frankie Stein, Clawdeen Wolf, Draculaura, Lagoona Blue, Cleo de Nile, Ghoulia Yelps, and Abbey Bominable, attend a school for monsters called Monster High.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Volume 1",
            "episodeCount": 27,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Volume 2",
            "episodeCount": 36,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Volume 3",
            "episodeCount": 69,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 4,
            "title": "Volume 4",
            "episodeCount": 30,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 5,
            "title": "Volume 5",
            "episodeCount": 10,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 6,
            "title": "Volume 6",
            "episodeCount": 6,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "rock-paper-scissors",
    tmdbId: 204024,
    title: "Rock, Paper, Scissors",
    network: "Nickelodeon",
    startYear: 2024,
    endYear: "Present",
    yearRange: "2024–Present",
    era: "2020s Next Gen & Spinoffs",
    genre: "Animation & Cartoons",
    rating: 6.3,
    totalSeasons: 3,
    totalEpisodes: 77,
    poster: "https://image.tmdb.org/t/p/w500/2DZI8fK4eFlKqAsroe3YlPCaXEo.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/mJX8hrrtzp05VtO0JSXLkljUTI2.jpg",
    overview: "Rock, Paper, and Scissors are best friends and roommates who compete over everything, but it’s (mostly) all love. They each bring something different to the friendship - Rock is the moral compass, Paper is the practical one, and Scissors is the right amount of chaos. Together, they get into the wildest adventures.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 38,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 2,
            "title": "Season 2",
            "episodeCount": 19,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  }
            ]
      },
      {
            "seasonNumber": 3,
            "title": "Season 3",
            "episodeCount": 20,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  }
            ]
      }
]
  },
  {
    id: "fairly-oddparents-a-new-wish",
    tmdbId: 247246,
    title: "The Fairly OddParents: A New Wish",
    network: "Nickelodeon",
    startYear: 2024,
    endYear: 2024,
    yearRange: "2024–2024",
    era: "2020s Next Gen & Spinoffs",
    genre: "Animation & Cartoons",
    rating: 8.2,
    totalSeasons: 1,
    totalEpisodes: 36,
    poster: "https://image.tmdb.org/t/p/w500/ePgVXUAo1z8Bs2iLewcZ5ZH2wBR.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/voeuYrKelMCQBqR2xWxyHgB0fS5.jpg",
    overview: "Ten-year-old Hazel Wells has just moved to the big city of Dimmadelphia because of her dad’s new job. On top of being in an unfamiliar environment, it’s the first time she’s been without her brother, Antony, who’s just left for college, leaving her lonely and unsure of herself. All that changes when the pink-and-green-haired neighbors next door reveal that they are no ordinary neighbors…they’re Cosmo and Wanda, fairy godparents! And they’re coming out of retirement to make all of Hazel’s wishes come true.",
    seasons: [
      {
            "seasonNumber": 1,
            "title": "Season 1",
            "episodeCount": 36,
            "episodes": [
                  {
                        "episodeNumber": 1,
                        "title": "Episode 1",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 2,
                        "title": "Episode 2",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 3,
                        "title": "Episode 3",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 4,
                        "title": "Episode 4",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 5,
                        "title": "Episode 5",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 6,
                        "title": "Episode 6",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 7,
                        "title": "Episode 7",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 8,
                        "title": "Episode 8",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 9,
                        "title": "Episode 9",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 10,
                        "title": "Episode 10",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 11,
                        "title": "Episode 11",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 12,
                        "title": "Episode 12",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 13,
                        "title": "Episode 13",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 14,
                        "title": "Episode 14",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 15,
                        "title": "Episode 15",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 16,
                        "title": "Episode 16",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 17,
                        "title": "Episode 17",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 18,
                        "title": "Episode 18",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 19,
                        "title": "Episode 19",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 20,
                        "title": "Episode 20",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 21,
                        "title": "Episode 21",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 22,
                        "title": "Episode 22",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 23,
                        "title": "Episode 23",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 24,
                        "title": "Episode 24",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 25,
                        "title": "Episode 25",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 26,
                        "title": "Episode 26",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 27,
                        "title": "Episode 27",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 28,
                        "title": "Episode 28",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 29,
                        "title": "Episode 29",
                        "duration": "22m"
                  },
                  {
                        "episodeNumber": 30,
                        "title": "Episode 30",
                        "duration": "22m"
                  }
            ]
      }
]
  },
];
