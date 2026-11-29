const fs = require("fs");
const key = (process.env.TMDB_API_KEY || "").trim();
if (!key) {
  console.error("TMDB_API_KEY environment variable is required.");
  process.exit(1);
}

const nickShowsToFetch = [
  { id: "pinwheel", query: "Pinwheel", era: "1977-1989 Foundation", genre: "Game Shows & Preschool" },
  { id: "you-cant-do-that-on-television", query: "You Can't Do That on Television", era: "1977-1989 Foundation", genre: "Game Shows & Preschool" },
  { id: "double-dare", query: "Double Dare", era: "1977-1989 Foundation", genre: "Game Shows & Preschool" },
  { id: "hey-dude", query: "Hey Dude", era: "1977-1989 Foundation", genre: "Live-Action Comedy" },
  { id: "doug", query: "Doug", era: "1990s Nicktoons Golden Era", genre: "Animation & Cartoons" },
  { id: "rugrats", query: "Rugrats", era: "1990s Nicktoons Golden Era", genre: "Animation & Cartoons" },
  { id: "the-ren-and-stimpy-show", query: "The Ren & Stimpy Show", era: "1990s Nicktoons Golden Era", genre: "Animation & Cartoons" },
  { id: "are-you-afraid-of-the-dark", query: "Are You Afraid of the Dark?", era: "1990s Nicktoons Golden Era", genre: "Mystery & Adventure" },
  { id: "all-that", query: "All That", era: "1990s Nicktoons Golden Era", genre: "Live-Action Comedy" },
  { id: "kenan-and-kel", query: "Kenan & Kel", era: "1996–2000 Peak Sitcoms", genre: "Live-Action Comedy" },
  { id: "hey-arnold", query: "Hey Arnold!", era: "1990s Nicktoons Golden Era", genre: "Animation & Cartoons" },
  { id: "catdog", query: "CatDog", era: "1990s Nicktoons Golden Era", genre: "Animation & Cartoons" },
  { id: "the-wild-thornberrys", query: "The Wild Thornberrys", era: "1990s Nicktoons Golden Era", genre: "Animation & Cartoons" },
  { id: "rocket-power", query: "Rocket Power", era: "1990s Nicktoons Golden Era", genre: "Animation & Cartoons" },
  { id: "as-told-by-ginger", query: "As Told by Ginger", era: "1990s Nicktoons Golden Era", genre: "Animation & Cartoons" },
  { id: "spongebob-squarepants", query: "SpongeBob SquarePants", era: "2000s Teen Sitcoms & Peaks", genre: "Animation & Cartoons" },
  { id: "the-fairly-oddparents", query: "The Fairly OddParents", era: "2000s Teen Sitcoms & Peaks", genre: "Animation & Cartoons" },
  { id: "invader-zim", query: "Invader ZIM", era: "2000s Teen Sitcoms & Peaks", genre: "Animation & Cartoons" },
  { id: "the-adventures-of-jimmy-neutron-boy-genius", query: "The Adventures of Jimmy Neutron: Boy Genius", era: "2000s Teen Sitcoms & Peaks", genre: "Animation & Cartoons" },
  { id: "chalkzone", query: "ChalkZone", era: "2000s Teen Sitcoms & Peaks", genre: "Animation & Cartoons" },
  { id: "my-life-as-a-teenage-robot", query: "My Life as a Teenage Robot", era: "2000s Teen Sitcoms & Peaks", genre: "Animation & Cartoons" },
  { id: "drake-and-josh", query: "Drake & Josh", era: "2000s Teen Sitcoms & Peaks", genre: "Live-Action Comedy" },
  { id: "danny-phantom", query: "Danny Phantom", era: "2000s Teen Sitcoms & Peaks", genre: "Action & Superhero" },
  { id: "zoey-101", query: "Zoey 101", era: "2000s Teen Sitcoms & Peaks", genre: "Live-Action Comedy" },
  { id: "neds-declassified", query: "Ned's Declassified School Survival Guide", era: "2000s Teen Sitcoms & Peaks", genre: "Live-Action Comedy" },
  { id: "unfabulous", query: "Unfabulous", era: "2000s Teen Sitcoms & Peaks", genre: "Live-Action Comedy" },
  { id: "avatar-the-last-airbender", query: "Avatar: The Last Airbender", era: "2000s Teen Sitcoms & Peaks", genre: "Action & Superhero" },
  { id: "el-tigre", query: "El Tigre: The Adventures of Manny Rivera", era: "2000s Teen Sitcoms & Peaks", genre: "Animation & Cartoons" },
  { id: "icarly", query: "iCarly", era: "2009-2014 Golden Era", genre: "Live-Action Comedy" },
  { id: "true-jackson-vp", query: "True Jackson, VP", era: "2009-2014 Golden Era", genre: "Live-Action Comedy" },
  { id: "big-time-rush", query: "Big Time Rush", era: "2009-2014 Golden Era", genre: "Live-Action Comedy" },
  { id: "victorious", query: "Victorious", era: "2009-2014 Golden Era", genre: "Live-Action Comedy" },
  { id: "tuff-puppy", query: "T.U.F.F. Puppy", era: "2009-2014 Golden Era", genre: "Animation & Cartoons" },
  { id: "the-legend-of-korra", query: "The Legend of Korra", era: "2009-2014 Golden Era", genre: "Action & Superhero" },
  { id: "tmnt-2012", query: "Teenage Mutant Ninja Turtles", era: "2009-2014 Golden Era", genre: "Action & Superhero" },
  { id: "sam-and-cat", query: "Sam & Cat", era: "2009-2014 Golden Era", genre: "Live-Action Comedy" },
  { id: "the-haunted-hathaways", query: "The Haunted Hathaways", era: "2009-2014 Golden Era", genre: "Live-Action Comedy" },
  { id: "the-thundermans", query: "The Thundermans", era: "2009-2014 Golden Era", genre: "Live-Action Comedy" },
  { id: "henry-danger", query: "Henry Danger", era: "2009-2014 Golden Era", genre: "Live-Action Comedy" },
  { id: "nicky-ricky-dicky-dawn", query: "Nicky, Ricky, Dicky & Dawn", era: "2009-2014 Golden Era", genre: "Live-Action Comedy" },
  { id: "bella-and-the-bulldogs", query: "Bella and the Bulldogs", era: "2009-2014 Golden Era", genre: "Live-Action Comedy" },
  { id: "breadwinners", query: "Breadwinners", era: "2009-2014 Golden Era", genre: "Animation & Cartoons" },
  { id: "game-shakers", query: "Game Shakers", era: "2015-2019 Modern Hits", genre: "Live-Action Comedy" },
  { id: "harvey-beaks", query: "Harvey Beaks", era: "2015-2019 Modern Hits", genre: "Animation & Cartoons" },
  { id: "pig-goat-banana-cricket", query: "Pig Goat Banana Cricket", era: "2015-2019 Modern Hits", genre: "Animation & Cartoons" },
  { id: "make-it-pop", query: "Make It Pop", era: "2015-2019 Modern Hits", genre: "Live-Action Comedy" },
  { id: "the-loud-house", query: "The Loud House", era: "2015-2019 Modern Hits", genre: "Animation & Cartoons" },
  { id: "school-of-rock", query: "School of Rock", era: "2015-2019 Modern Hits", genre: "Live-Action Comedy" },
  { id: "i-am-frankie", query: "I Am Frankie", era: "2015-2019 Modern Hits", genre: "Live-Action Comedy" },
  { id: "rise-tmnt", query: "Rise of the Teenage Mutant Ninja Turtles", era: "2015-2019 Modern Hits", genre: "Action & Superhero" },
  { id: "danger-force", query: "Danger Force", era: "2020s Next Gen & Spinoffs", genre: "Live-Action Comedy" },
  { id: "glitch-techs", query: "Glitch Techs", era: "2020s Next Gen & Spinoffs", genre: "Action & Superhero" },
  { id: "its-pony", query: "It's Pony", era: "2020s Next Gen & Spinoffs", genre: "Animation & Cartoons" },
  { id: "tyler-perrys-young-dylan", query: "Tyler Perry's Young Dylan", era: "2020s Next Gen & Spinoffs", genre: "Live-Action Comedy" },
  { id: "side-hustle", query: "Side Hustle", era: "2020s Next Gen & Spinoffs", genre: "Live-Action Comedy" },
  { id: "kamp-koral", query: "Kamp Koral: SpongeBob's Under Years", era: "2020s Next Gen & Spinoffs", genre: "Animation & Cartoons" },
  { id: "the-patrick-star-show", query: "The Patrick Star Show", era: "2020s Next Gen & Spinoffs", genre: "Animation & Cartoons" },
  { id: "middlemost-post", query: "Middlemost Post", era: "2020s Next Gen & Spinoffs", genre: "Animation & Cartoons" },
  { id: "that-girl-lay-lay", query: "That Girl Lay Lay", era: "2020s Next Gen & Spinoffs", genre: "Live-Action Comedy" },
  { id: "the-really-loud-house", query: "The Really Loud House", era: "2020s Next Gen & Spinoffs", genre: "Live-Action Comedy" },
  { id: "transformers-earthspark", query: "Transformers: EarthSpark", era: "2020s Next Gen & Spinoffs", genre: "Action & Superhero" },
  { id: "monster-high", query: "Monster High", era: "2020s Next Gen & Spinoffs", genre: "Animation & Cartoons" },
  { id: "rock-paper-scissors", query: "Rock Paper Scissors", era: "2020s Next Gen & Spinoffs", genre: "Animation & Cartoons" },
  { id: "fairly-oddparents-a-new-wish", query: "The Fairly OddParents: A New Wish", era: "2020s Next Gen & Spinoffs", genre: "Animation & Cartoons" }
];

async function generateFullNickelodeonData() {
  console.log(`Fetching details for ${nickShowsToFetch.length} Nickelodeon shows from TMDB...`);

  const results = [];

  for (const item of nickShowsToFetch) {
    try {
      const searchRes = await fetch(`https://api.themoviedb.org/3/search/tv?api_key=${key}&query=${encodeURIComponent(item.query)}`);
      const searchData = await searchRes.json();

      let showObj = null;
      if (searchData.results && searchData.results.length > 0) {
        // Find best match if multiple
        let best = searchData.results[0];
        if (item.query === "Avatar: The Last Airbender") {
          // Force cartoon (2261)
          const cartoonMatch = searchData.results.find(r => r.id === 2261);
          if (cartoonMatch) best = cartoonMatch;
        } else if (item.query === "Teenage Mutant Ninja Turtles") {
          const tmnt2012 = searchData.results.find(r => r.id === 51817 || r.first_air_date?.startsWith("2012"));
          if (tmnt2012) best = tmnt2012;
        }

        // Fetch full TV details for seasons
        const detailRes = await fetch(`https://api.themoviedb.org/3/tv/${best.id}?api_key=${key}`);
        const detailData = await detailRes.json();

        const tmdbId = detailData.id || best.id;
        const title = detailData.name || best.name || item.query;
        const startYear = detailData.first_air_date ? parseInt(detailData.first_air_date.substring(0, 4)) : 2000;
        const endYearStr = detailData.in_production ? "Present" : (detailData.last_air_date ? parseInt(detailData.last_air_date.substring(0, 4)) : startYear + 3);
        const yearRange = `${startYear}–${endYearStr}`;
        const rating = detailData.vote_average ? parseFloat(detailData.vote_average.toFixed(1)) : 8.5;
        const totalSeasons = detailData.number_of_seasons || 1;
        const totalEpisodes = detailData.number_of_episodes || 20;
        const poster = detailData.poster_path ? `https://image.tmdb.org/t/p/w500${detailData.poster_path}` : "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80";
        const backdrop = detailData.backdrop_path ? `https://image.tmdb.org/t/p/w1280${detailData.backdrop_path}` : poster;
        const overview = (detailData.overview || "Classic iconic Nickelodeon TV series.").replace(/"/g, '\\"');

        // Build seasons array (limit to max 10 seasons for clean data size)
        const seasons = [];
        const validSeasons = (detailData.seasons || []).filter(s => s.season_number > 0).slice(0, 10);
        
        if (validSeasons.length > 0) {
          for (const s of validSeasons) {
            const epCount = s.episode_count || 12;
            const episodes = Array.from({ length: Math.min(epCount, 30) }, (_, i) => ({
              episodeNumber: i + 1,
              title: `Episode ${i + 1}`,
              duration: "22m"
            }));
            seasons.push({
              seasonNumber: s.season_number,
              title: s.name || `Season ${s.season_number}`,
              episodeCount: epCount,
              episodes
            });
          }
        } else {
          seasons.push({
            seasonNumber: 1,
            title: "Season 1",
            episodeCount: 15,
            episodes: Array.from({ length: 15 }, (_, i) => ({
              episodeNumber: i + 1,
              title: `Episode ${i + 1}`,
              duration: "22m"
            }))
          });
        }

        showObj = {
          id: item.id,
          tmdbId,
          title,
          network: "Nickelodeon",
          startYear,
          endYear: typeof endYearStr === "number" ? endYearStr : `"${endYearStr}"`,
          yearRange,
          era: item.era,
          genre: item.genre,
          rating,
          totalSeasons,
          totalEpisodes,
          poster,
          backdrop,
          overview,
          seasons
        };

        console.log(`[SUCCESS] ${title} (TMDB ID: ${tmdbId}) - ${seasons.length} seasons`);
      } else {
        console.warn(`[NOT FOUND] ${item.query}`);
      }

      if (showObj) results.push(showObj);
    } catch (e) {
      console.error(`Error processing ${item.query}:`, e);
    }
  }

  // Generate TypeScript code
  let tsCode = `export interface KidsEpisode {\n  episodeNumber: number;\n  title: string;\n  duration: string;\n}\n\nexport interface KidsSeason {\n  seasonNumber: number;\n  title: string;\n  episodeCount: number;\n  episodes: KidsEpisode[];\n}\n\nexport interface KidsTvShow {\n  id: string;\n  tmdbId: number;\n  title: string;\n  network: string;\n  startYear: number;\n  endYear: number | string;\n  yearRange: string;\n  era: string;\n  genre: string;\n  rating: number;\n  totalSeasons: number;\n  totalEpisodes: number;\n  poster: string;\n  backdrop: string;\n  overview: string;\n  cast?: string[];\n  featured?: boolean;\n  seasons: KidsSeason[];\n}\n\nexport const NICKELODEON_SHOWS: KidsTvShow[] = [\n`;

  for (const s of results) {
    tsCode += `  {\n`;
    tsCode += `    id: "${s.id}",\n`;
    tsCode += `    tmdbId: ${s.tmdbId},\n`;
    tsCode += `    title: "${s.title.replace(/"/g, '\\"')}",\n`;
    tsCode += `    network: "Nickelodeon",\n`;
    tsCode += `    startYear: ${s.startYear},\n`;
    tsCode += `    endYear: ${s.endYear},\n`;
    tsCode += `    yearRange: "${s.yearRange}",\n`;
    tsCode += `    era: "${s.era}",\n`;
    tsCode += `    genre: "${s.genre}",\n`;
    tsCode += `    rating: ${s.rating},\n`;
    tsCode += `    totalSeasons: ${s.totalSeasons},\n`;
    tsCode += `    totalEpisodes: ${s.totalEpisodes},\n`;
    tsCode += `    poster: "${s.poster}",\n`;
    tsCode += `    backdrop: "${s.backdrop}",\n`;
    tsCode += `    overview: "${s.overview.replace(/\n/g, " ")}",\n`;
    tsCode += `    seasons: ${JSON.stringify(s.seasons, null, 6)}\n`;
    tsCode += `  },\n`;
  }

  tsCode += `];\n`;

  fs.writeFileSync("./src/data/nickelodeonShowsData.ts", tsCode, "utf8");
  console.log("Written complete nickelodeonShowsData.ts with " + results.length + " shows!");
}

generateFullNickelodeonData();
