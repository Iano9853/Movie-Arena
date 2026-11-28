export interface LyricLine {
  time: number; // in seconds
  text: string;
  section?: string;
}

export interface CinemaTrack {
  id: string;
  title: string;
  artist: string;
  url: string;
  coverArt: string;
  duration?: string;
  genre?: string;
  tag?: string;
  lyrics?: LyricLine[];
}

export const OFFICIAL_ANTHEM_LYRICS: LyricLine[] = [
  { time: 0.0, text: "Oh-oh…", section: "Intro — soft, intimate" },
  { time: 4.5, text: "Movie Arena…", section: "Intro" },
  { time: 8.5, text: "Lights down, screen on", section: "Intro" },
  { time: 12.5, text: "Tonight, we don't go home", section: "Intro" },
  
  { time: 17.5, text: "Got my phone on silent, got the whole night free", section: "Verse 1" },
  { time: 21.5, text: "Found a little story, come and watch it with me", section: "Verse 1" },
  { time: 25.5, text: "You bring your popcorn, I'll bring the vibe", section: "Verse 1" },
  { time: 29.5, text: "Pick a movie, press play, let the world outside", section: "Verse 1" },
  
  { time: 33.5, text: "Your friends are calling, tell them maybe tomorrow", section: "Verse 1" },
  { time: 37.5, text: "We've got a little escape from the stress and the sorrow", section: "Verse 1" },
  { time: 41.5, text: "One screen, two hearts, everybody online", section: "Verse 1" },
  { time: 45.5, text: "If you're looking for a moment, baby, this is our time", section: "Verse 1" },
  
  { time: 49.5, text: "And when the lights go down", section: "Pre-Chorus" },
  { time: 53.0, text: "We don't need a reason", section: "Pre-Chorus" },
  { time: 56.5, text: "Lose ourselves somehow", section: "Pre-Chorus" },
  { time: 60.5, text: "In another world this evening", section: "Pre-Chorus" },
  
  { time: 64.5, text: "Stay for the movie, stay for the night", section: "Chorus — BIG HOOK" },
  { time: 68.5, text: "Movie Arena, we got your vibe", section: "Chorus" },
  { time: 72.5, text: "Watch it together, laugh till we cry", section: "Chorus" },
  { time: 76.5, text: "Press play, press play, let the whole world slide", section: "Chorus" },
  
  { time: 80.5, text: "Oh-oh-oh, don't wanna leave", section: "Chorus" },
  { time: 84.0, text: "One more story, one more scene", section: "Chorus" },
  { time: 87.5, text: "Oh-oh-oh, come ride with me", section: "Chorus" },
  { time: 91.5, text: "Movie Arena — where you wanna be", section: "Chorus" },
  
  { time: 95.5, text: "Press play, press play", section: "Post-Chorus" },
  { time: 99.0, text: "Don't let the moment fade", section: "Post-Chorus" },
  { time: 102.5, text: "Press play, press play", section: "Post-Chorus" },
  { time: 106.0, text: "Movie Arena all day", section: "Post-Chorus" },
  
  { time: 110.0, text: "Download it, save it, take it wherever you go", section: "Verse 2" },
  { time: 113.5, text: "Music in your headphones, let the whole city know", section: "Verse 2" },
  { time: 117.5, text: "Your favorite stories sitting right in your hand", section: "Verse 2" },
  { time: 121.5, text: "Movies, music, memories — exactly how you planned", section: "Verse 2" },
  
  { time: 125.5, text: "Call up your people, start a party tonight", section: "Verse 2" },
  { time: 129.5, text: "Everybody watching, everybody online", section: "Verse 2" },
  { time: 133.5, text: "Different cities, same screen, same feeling", section: "Verse 2" },
  { time: 137.5, text: "That's the kind of magic that keeps us believing", section: "Verse 2" },
  
  { time: 141.5, text: "And when the lights go down", section: "Pre-Chorus" },
  { time: 145.0, text: "We don't need a reason", section: "Pre-Chorus" },
  { time: 148.5, text: "Lose ourselves somehow", section: "Pre-Chorus" },
  { time: 152.0, text: "In another world this evening", section: "Pre-Chorus" },
  
  { time: 155.5, text: "Maybe it's a comedy", section: "Bridge — emotional drop" },
  { time: 158.5, text: "Maybe it's a tragedy", section: "Bridge" },
  { time: 161.5, text: "Maybe it's the song", section: "Bridge" },
  { time: 164.5, text: "That takes you somewhere you belong", section: "Bridge" },
  
  { time: 167.5, text: "Maybe you're alone tonight", section: "Bridge" },
  { time: 170.0, text: "Maybe your whole crew's online", section: "Bridge" },
  { time: 172.5, text: "Wherever you are", section: "Bridge" },
  { time: 174.5, text: "We're never really that far", section: "Bridge" },
  
  { time: 176.0, text: "Three… Two… One…", section: "Build" },
  { time: 177.0, text: "Press play.", section: "Build" },
  
  { time: 178.0, text: "Stay for the movie, stay for the night", section: "FINAL CHORUS — HUGE" },
  { time: 182.0, text: "Movie Arena, we got your vibe", section: "Final Chorus" },
  { time: 186.0, text: "Watch it together, laugh till we cry", section: "Final Chorus" },
  { time: 190.0, text: "Press play, press play, let the whole world slide", section: "Final Chorus" },
  
  { time: 194.0, text: "Oh-oh-oh, don't wanna leave", section: "Final Chorus" },
  { time: 197.5, text: "One more story, one more scene", section: "Final Chorus" },
  { time: 200.5, text: "Oh-oh-oh, come ride with me", section: "Final Chorus" },
  { time: 203.5, text: "Movie Arena — where you wanna be", section: "Final Chorus" },
  
  { time: 207.0, text: "Lights down…", section: "Outro" },
  { time: 209.5, text: "Screen on…", section: "Outro" },
  { time: 212.0, text: "Movie Arena.", section: "Outro" },
  { time: 214.5, text: "Press play. 🎬", section: "Outro" }
];

export const INITIAL_CINEMA_TRACKS: CinemaTrack[] = [
  {
    id: "track-official-anthem",
    title: "Stay For The Movie (Official Anthem)",
    artist: "Movie Arena Soundstage",
    url: "https://www.image2url.com/r2/default/audio/1787730730814-b84476ca-e087-44c1-b805-7140b4913c71.mp3",
    coverArt: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&auto=format&fit=crop&q=80",
    duration: "3:37",
    genre: "Cinema Pop / Anthem",
    tag: "👑 OFFICIAL ANTHEM",
    lyrics: OFFICIAL_ANTHEM_LYRICS
  },
  {
    id: "track-1",
    title: "Cinema Euphoria (VIP Theme)",
    artist: "Movie Arena Soundstage",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    coverArt: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&auto=format&fit=crop&q=80",
    duration: "6:12",
    genre: "Cinematic Ambient",
    tag: "Signature Intro"
  },
  {
    id: "track-2",
    title: "Midnight Dolby Blockbuster",
    artist: "Hollywood Orchestral Ensemble",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    coverArt: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&auto=format&fit=crop&q=80",
    duration: "7:05",
    genre: "Epic Orchestral",
    tag: "Action & Drama"
  },
  {
    id: "track-3",
    title: "African Horizon & Swahili Beats",
    artist: "Nairobi Cine-Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    coverArt: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&auto=format&fit=crop&q=80",
    duration: "5:44",
    genre: "Afro Ambient",
    tag: "Swahili Lounge"
  },
  {
    id: "track-4",
    title: "Cyberpunk Neon Cinema 3D",
    artist: "Synthwave Pulse",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    coverArt: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&auto=format&fit=crop&q=80",
    duration: "5:02",
    genre: "Synthwave / Sci-Fi",
    tag: "Dolby 4K Pulse"
  },
  {
    id: "track-5",
    title: "Lofi Cinema Chill & Popcorn",
    artist: "Late Night Theater",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    coverArt: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&auto=format&fit=crop&q=80",
    duration: "6:24",
    genre: "Lofi Beats",
    tag: "Late Night Chill"
  }
];
