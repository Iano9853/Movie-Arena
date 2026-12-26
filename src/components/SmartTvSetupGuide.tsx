import { useState, useEffect, useMemo } from "react";
import {
  Tv,
  Smartphone,
  Search,
  Copy,
  Check,
  X,
  ChevronRight,
  Wifi,
  Cast,
  Globe,
  Compass,
  Gamepad2,
  MonitorPlay,
  RefreshCw,
  Play,
  Pause,
  Download,
  RotateCcw,
  RotateCw,
  Square,
  Server,
  Maximize2,
  Minimize2,
  Mic,
  ChevronLeft
} from "lucide-react";
import { isTvBackKeyEvent } from "../lib/smartTv";

interface TvMethodStep {
  title: string;
  detail: string;
}

interface TvConnectionMethod {
  id: string;
  label: string;
  badge: string;
  summary: string;
  requiresAppOnDevice?: string;
  steps: TvMethodStep[];
  remoteTip: string;
}

interface TvBrandGuide {
  id: string;
  name: string;
  tagline: string;
  category: "browser" | "companion" | "cast" | "box";
  keywords: string[];
  accentClass: string;
  warningNote?: string;
  methods: TvConnectionMethod[];
}

interface SmartTvSetupGuideProps {
  tvUrl: string;
  legacyTvUrl: string;
  onOpenTvMode: () => void;
  onCopyLink: (url: string, notice: string) => void;
  isTvConnected: boolean;
  connectedTvRole: "remote" | "tv" | null;
  connectedTvName: string;
  tvPairCode: string;
  activePlayerUrl: string;
  activePlayerTitle: string;
  tvRemotePinInput: string;
  setTvRemotePinInput: (val: string) => void;
  isTvLinking: boolean;
  tvLinkError: string;
  onLinkPhoneToTv: (pin?: string) => void;
  onSendPlay: () => void;
  onSendPause: () => void;
  onSendReload: () => void;
  onSeekBackward?: () => void;
  onSeekForward?: () => void;
  onSendStop?: () => void;
  onBrowseMovies: () => void;
  onDisconnectTv: () => void;
  castNotification: string;
  currentServerLabel?: string;
  onOpenServerSelector?: () => void;
  onEnterFullscreen?: () => void;
  onExitFullscreen?: () => void;
  onPrevChannel?: () => void;
  onNextChannel?: () => void;
  onSendTab?: (tab: string) => void;
  onOpenAiVoice?: () => void;
  onTriggerInstall?: () => Promise<boolean> | boolean | void;
}

export default function SmartTvSetupGuide({
  tvUrl,
  legacyTvUrl,
  onOpenTvMode,
  onCopyLink,
  isTvConnected,
  connectedTvRole,
  connectedTvName,
  tvPairCode,
  activePlayerUrl,
  activePlayerTitle,
  tvRemotePinInput,
  setTvRemotePinInput,
  isTvLinking,
  tvLinkError,
  onLinkPhoneToTv,
  onSendPlay,
  onSendPause,
  onSendReload,
  onSeekBackward,
  onSeekForward,
  onSendStop,
  onBrowseMovies,
  onDisconnectTv,
  castNotification,
  currentServerLabel,
  onOpenServerSelector,
  onEnterFullscreen,
  onExitFullscreen,
  onPrevChannel,
  onNextChannel,
  onSendTab,
  onOpenAiVoice,
  onTriggerInstall
}: SmartTvSetupGuideProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState<"all" | "browser" | "companion" | "cast" | "box">("all");
  const [selectedGuideId, setSelectedGuideId] = useState<string | null>(null);
  const [activeMethodIdx, setActiveMethodIdx] = useState<number>(0);
  const [copiedPopupLink, setCopiedPopupLink] = useState(false);
  const [showTvInstallHelp, setShowTvInstallHelp] = useState(false);

  const tvGuides: TvBrandGuide[] = useMemo(
    () => [
      {
        id: "samsung",
        name: "Samsung Smart TV",
        tagline: "Tizen OS • Samsung Internet Browser, SmartThings & Smart View",
        category: "companion",
        keywords: ["samsung", "tizen", "smartthings", "smart view", "qled", "crystal uhd", "tu", "au", "cu"],
        accentClass: "border-sky-500/35 hover:border-sky-400",
        warningNote:
          "Important: Samsung's SmartThings app CANNOT install Movie Arena onto your TV home screen directly. Open Samsung's built-in 'Internet' browser on the TV first, or use Smart View mirroring.",
        methods: [
          {
            id: "samsung-browser",
            label: "Built-in TV Internet (Best)",
            badge: "No Phone App Needed",
            summary: "Run Movie Arena directly inside your Samsung TV using only the physical TV remote.",
            steps: [
              {
                title: "Open the 'Internet' browser app on your Samsung TV",
                detail: "Press the Home button on your Samsung remote, move to Apps or Home row, and open the blue globe Internet browser (already pre-installed on Samsung TVs)."
              },
              {
                title: "Enter the short TV link once",
                detail: `Click the address bar at the top of Samsung Internet and type ${tvUrl} (never returns 404).`
              },
              {
                title: "Save to Bookmarks / Pin to Home",
                detail: "Press the Star / Menu icon inside Samsung Internet to add Movie Arena to Bookmarks (or Home shortcut) so next time it opens in 1 click."
              },
              {
                title: "Operate with your Samsung Remote",
                detail: "Movie Arena automatically enters Smart TV Mode without login. Use Up/Down/Left/Right arrows to browse, Center/OK to play, Return to go back, and Ch+/Ch- to switch Live TV."
              }
            ],
            remoteTip: "If SmartThings is already installed, open Samsung Internet on the TV first, click the URL bar, and paste the link using SmartThings Keyboard."
          },
          {
            id: "samsung-smartthings",
            label: "With SmartThings App",
            badge: "Phone Keyboard + Remote",
            summary: "Use SmartThings on your phone only as a wireless keyboard to paste the link fast, then optionally pair.",
            requiresAppOnDevice: "Samsung SmartThings (Free on Google Play & App Store)",
            steps: [
              {
                title: "Connect both devices & install SmartThings",
                detail: "Make sure your phone and Samsung TV are on the same Wi-Fi network. Install 'SmartThings' on your phone and add your Samsung TV under Devices."
              },
              {
                title: "OPEN Samsung's 'Internet' app on the TV first",
                detail: "SmartThings will not launch websites on its own. Using your TV remote (or SmartThings remote pad), open the 'Internet' app on your Samsung TV screen and click the top URL box."
              },
              {
                title: "Paste the Movie Arena TV link from your phone",
                detail: `Copy ${tvUrl} below. As soon as the TV keyboard opens in the browser URL box, a keyboard pops up inside SmartThings—paste the link and tap Done/Go.`
              },
              {
                title: "Bookmark it & enjoy TV Mode",
                detail: "Star/Bookmark the page in Samsung Internet. Now pick 'Watch Directly on TV' with your TV remote, or enter the 6-digit PIN shown on your TV into this phone to cast!"
              }
            ],
            remoteTip: "After bookmarking once on your Samsung TV, you won't need SmartThings again."
          },
          {
            id: "samsung-smartview",
            label: "Smart View Mirroring",
            badge: "Zero TV Setup",
            summary: "Mirror Movie Arena straight from your phone to the Samsung TV in two taps.",
            steps: [
              {
                title: "Open Smart View / Screen Mirroring on your phone",
                detail: "Swipe down from the top of your Android/Samsung phone and tap 'Smart View' (or open SmartThings → select TV → Menu → Mirror Screen)."
              },
              {
                title: "Tap your Samsung TV name",
                detail: "Accept the Allow popup on the TV screen using your TV remote."
              },
              {
                title: "Play fullscreen in Movie Arena",
                detail: "Open Movie Arena normally on your phone, tap any movie, sports match, or channel, and rotate your phone sideways for fullscreen TV viewing."
              }
            ],
            remoteTip: "Great when a friend visits and wants to watch immediately without typing anything on the TV."
          }
        ]
      },
      {
        id: "lg",
        name: "LG Smart TV",
        tagline: "webOS • LG Web Browser, LG ThinQ & AirPlay / Screen Share",
        category: "browser",
        keywords: ["lg", "webos", "thinq", "magic remote", "oled", "nanocell", "uhd"],
        accentClass: "border-cyan-500/35 hover:border-cyan-400",
        methods: [
          {
            id: "lg-browser",
            label: "LG Web Browser (Direct)",
            badge: "No Phone App Needed",
            summary: "Point and click with the LG Magic Remote inside webOS Browser and bookmark it.",
            steps: [
              {
                title: "Open 'Web Browser' on your LG TV",
                detail: "Press Home on your LG remote and launch the purple/blue Web Browser tile."
              },
              {
                title: "Type the TV link",
                detail: `Point at the address bar and enter ${tvUrl}.`
              },
              {
                title: "Pin / Bookmark for 1-click access",
                detail: "Click the Menu (three lines) → Add to Bookmarks or Pin to Home Dashboard inside LG Web Browser."
              },
              {
                title: "Operate with Magic Remote or D-pad",
                detail: "Browse Movies, TV Series, Swahili DJs, Sports & Live TV directly, or scan the 6-digit PIN/QR to control from your phone."
              }
            ],
            remoteTip: "Press the LG Back button anytime during playback to return to the catalog cleanly."
          },
          {
            id: "lg-thinq",
            label: "LG ThinQ Companion App",
            badge: "Phone Keyboard",
            summary: "Use LG ThinQ on Android/iPhone to paste the link fast into your LG TV browser.",
            requiresAppOnDevice: "LG ThinQ (Free on Google Play & App Store)",
            steps: [
              {
                title: "Install LG ThinQ and connect your TV",
                detail: "Ensure phone & LG TV share the same Wi-Fi, open LG ThinQ, and link your LG Smart TV."
              },
              {
                title: "Launch LG Web Browser on the TV",
                detail: "Open the TV's Web Browser app and select its URL box."
              },
              {
                title: "Paste link with ThinQ Keyboard",
                detail: `Copy ${tvUrl} and paste it via the LG ThinQ phone keyboard to open Movie Arena TV Mode.`
              }
            ],
            remoteTip: "You can also pair your phone using the 6-digit PIN shown on TV Mode for instant mobile casting."
          }
        ]
      },
      {
        id: "android-tv",
        name: "Android TV & Google TV",
        tagline: "TCL, Sony, Skyworth, Vitron, Xiaomi Mi Box & Chromecast TV",
        category: "box",
        keywords: ["android", "google tv", "tcl", "vitron", "skyworth", "xiaomi", "mi box", "shield", "chromecast"],
        accentClass: "border-emerald-500/35 hover:border-emerald-400",
        methods: [
          {
            id: "android-tv-browser",
            label: "Install Free TV Browser",
            badge: "1-Time Setup",
            summary: "Many Android/Google TVs don't ship with Chrome visible—install 'BrowseHere' or 'TV Bro' once from Play Store.",
            requiresAppOnDevice: "BrowseHere or TV Bro (Free inside TV Google Play Store)",
            steps: [
              {
                title: "Install a TV Browser on the TV (once)",
                detail: "Open Google Play Store on your TV → search 'BrowseHere' or 'TV Bro' → click Install."
              },
              {
                title: "Open the Movie Arena TV link",
                detail: `Open BrowseHere / TV Bro and enter ${tvUrl}. Tip: BrowseHere even lets you send the link from your phone browser by scanning a QR code!`
              },
              {
                title: "Bookmark Movie Arena",
                detail: "Add Movie Arena to your TV Browser Favorites/Home page so you open it with 1 click next time."
              },
              {
                title: "Operate with TV Remote",
                detail: "Use D-pad Arrows, Center OK, Back, and Play/Pause buttons on your TV remote. Or pair your phone using the 6-digit PIN."
              }
            ],
            remoteTip: "BrowseHere has a built-in QR 'Type URL from Phone' icon so you don't even have to type with your TV remote!"
          },
          {
            id: "android-google-remote",
            label: "Google TV Phone App + Cast",
            badge: "Phone Keyboard & Mirror",
            summary: "Use the official Google TV / Google Home app to type fast or cast your screen.",
            requiresAppOnDevice: "Google TV or Google Home (Built into most Android phones)",
            steps: [
              {
                title: "Open Google TV or Google Home on your phone",
                detail: "Tap the TV Remote button at the bottom right and select your TV."
              },
              {
                title: "Open TV Browser & paste the link",
                detail: `Open BrowseHere / TV Bro on the TV, tap the URL bar, and paste ${tvUrl} using the phone keyboard.`
              },
              {
                title: "Alternative: Cast Phone Screen directly",
                detail: "Inside Google Home → tap your TV → tap 'Cast my screen' → open Movie Arena on your phone in landscape."
              }
            ],
            remoteTip: "Once opened in TV Mode, physical Android TV remotes work across every movie, series, and channel."
          }
        ]
      },
      {
        id: "hisense",
        name: "Hisense Smart TV",
        tagline: "VIDAA OS & Hisense Android TV",
        category: "browser",
        keywords: ["hisense", "vidaa", "u6", "u7", "u8", "a6"],
        accentClass: "border-teal-500/35 hover:border-teal-400",
        methods: [
          {
            id: "hisense-vidaa-browser",
            label: "Hisense VIDAA Browser",
            badge: "Built-in Browser",
            summary: "Open the built-in Web Browser on VIDAA TVs or BrowseHere on Hisense Android models.",
            steps: [
              {
                title: "Open Browser on your Hisense TV",
                detail: "Press Home → My Apps → open 'Web Browser' (or Seraphic / Odin Browser on VIDAA, or Play Store → BrowseHere on Hisense Android TV)."
              },
              {
                title: "Navigate to Movie Arena TV Mode",
                detail: `Enter ${tvUrl} in the top bar.`
              },
              {
                title: "Add to Bookmarks / Favorites",
                detail: "Save Movie Arena as your browser homepage or favorite tile for instant reopening."
              },
              {
                title: "Pair Phone or Browse Directly",
                detail: "Navigate with your Hisense arrow buttons & OK, or tap 'Pair Phone' to send titles from your phone with the 6-digit code."
              }
            ],
            remoteTip: "You can install the free 'VIDAA Smart TV' phone app if you want a phone keyboard for typing the link once."
          },
          {
            id: "hisense-vidaa-app",
            label: "VIDAA Phone App / AnyView Cast",
            badge: "Phone Companion",
            summary: "Control or mirror your phone screen straight to your Hisense TV.",
            requiresAppOnDevice: "VIDAA Smart TV App (Google Play / App Store)",
            steps: [
              {
                title: "Install 'VIDAA Smart TV' on your phone",
                detail: "Connect phone and Hisense TV to the same Wi-Fi."
              },
              {
                title: "Open TV Browser first, then use Remote Keyboard",
                detail: `Open Browser on the TV, focus the address bar, and paste ${tvUrl} from the VIDAA app keyboard.`
              },
              {
                title: "Or mirror via AnyView Cast / Screen Share",
                detail: "Open 'AnyView Cast' / 'Screen Sharing' on Hisense TV Inputs, then tap Cast / Smart View on your phone."
              }
            ],
            remoteTip: "Press Back on your Hisense remote anytime to exit a movie back to the TV catalog."
          }
        ]
      },
      {
        id: "firetv",
        name: "Amazon Fire TV / Fire Stick",
        tagline: "Fire OS • Amazon Silk Browser & Fire TV Remote App",
        category: "box",
        keywords: ["amazon", "fire tv", "firestick", "fire stick", "silk", "fire os"],
        accentClass: "border-indigo-500/35 hover:border-indigo-400",
        methods: [
          {
            id: "firetv-silk",
            label: "Amazon Silk Browser",
            badge: "Best on Fire Stick",
            summary: "Amazon Silk comes ready in the Fire TV Appstore and turns Movie Arena into a full TV theater.",
            requiresAppOnDevice: "Amazon Silk Browser (Free on Amazon Fire TV Appstore)",
            steps: [
              {
                title: "Open or install 'Silk Browser' on Fire TV",
                detail: "Press Search on your Fire TV home screen, type 'Silk', and open/install 'Amazon Silk Browser'."
              },
              {
                title: "Enter Movie Arena TV link",
                detail: `Select 'Enter URL' and type ${tvUrl}.`
              },
              {
                title: "Add Bookmark on Silk",
                detail: "Press the Menu (≡) button on your Fire Stick remote and pick 'Add to Bookmarks' so it appears right on Silk's start screen."
              },
              {
                title: "Switch cursor or D-pad smoothly",
                detail: "Movie Arena TV Mode supports Fire Stick D-pad arrows, Select, Back, and Play/Pause buttons natively."
              }
            ],
            remoteTip: "Install the 'Amazon Fire TV' app on your phone if you want to copy-paste the URL cleanly into Silk."
          }
        ]
      },
      {
        id: "appletv",
        name: "Apple TV & iPhone AirPlay",
        tagline: "iOS / iPadOS / macOS • AirPlay Screen & Video Cast",
        category: "cast",
        keywords: ["apple", "apple tv", "iphone", "ipad", "airplay", "ios", "safari", "mac"],
        accentClass: "border-slate-400/40 hover:border-white",
        methods: [
          {
            id: "apple-airplay",
            label: "One-Tap AirPlay Mirroring",
            badge: "Zero Setup on TV",
            summary: "Send Movie Arena straight from your iPhone or iPad to Apple TV, Samsung, LG, or Sony AirPlay 2 TVs.",
            steps: [
              {
                title: "Make sure iPhone & TV are on the same Wi-Fi",
                detail: "Works with Apple TV boxes as well as newer Samsung, LG, Sony, and TCL TVs with AirPlay 2 built in."
              },
              {
                title: "Open Control Center → Screen Mirroring",
                detail: "Swipe down from the top-right corner of your iPhone/iPad, tap the two overlapping screens icon (Screen Mirroring), and pick your TV."
              },
              {
                title: "Play Movies or Sports in Safari",
                detail: "Open Movie Arena in Safari on your iPhone, start any film, match, or Live TV channel, and tap Fullscreen."
              }
            ],
            remoteTip: "Direct Live TV / Sports HLS streams also support AirPlay directly from the Safari video player icon."
          }
        ]
      },
      {
        id: "sony",
        name: "Sony Bravia Smart TV",
        tagline: "Google TV / Android TV • Browser, Chromecast & Remote",
        category: "box",
        keywords: ["sony", "bravia", "google tv", "android tv"],
        accentClass: "border-blue-500/35 hover:border-blue-400",
        methods: [
          {
            id: "sony-browser",
            label: "Browser / Play Store Setup",
            badge: "Full Remote Control",
            summary: "Open Sony's built-in Internet Browser or install BrowseHere from Play Store in 30 seconds.",
            requiresAppOnDevice: "Built-in Browser or 'BrowseHere' (Google Play on TV)",
            steps: [
              {
                title: "Open Sony Browser or install BrowseHere",
                detail: "Look in Apps on your Sony Bravia for 'Internet Browser' or search 'BrowseHere' in the TV's Google Play Store."
              },
              {
                title: "Open Movie Arena TV Mode",
                detail: `Go to ${tvUrl} and bookmark it to Favorites.`
              },
              {
                title: "Use your Sony Remote or Phone PIN",
                detail: "Navigate every film, series season/episode, and Live TV channel with your Bravia remote, or pair your phone with the 6-digit code."
              }
            ],
            remoteTip: "Use the Google TV app on your phone as a keyboard to paste the link quickly the very first time."
          }
        ]
      },
      {
        id: "roku-other",
        name: "Roku, Xbox, PlayStation & Other TVs",
        tagline: "Microsoft Edge (Xbox), Cast & Universal TV Browsers",
        category: "cast",
        keywords: ["roku", "xbox", "playstation", "ps4", "ps5", "toshiba", "philips", "vizio", "other", "browser"],
        accentClass: "border-violet-500/35 hover:border-violet-400",
        methods: [
          {
            id: "other-browser-cast",
            label: "TV Browser or Screen Cast",
            badge: "Universal",
            summary: "Works on Xbox Edge browser, Roku screen mirroring, Philips, Toshiba, and any Smart TV with a web browser.",
            steps: [
              {
                title: "On Xbox / Any Smart TV with a Browser",
                detail: `Open Microsoft Edge (Xbox) or your TV's Web Browser, type ${tvUrl}, and bookmark it.`
              },
              {
                title: "On Roku TV / Stick or Vizio",
                detail: "Roku does not have a built-in web browser. Use Screen Mirroring from Android ('Smart View / Cast' → select Roku) or AirPlay from iPhone Control Center."
              },
              {
                title: "Operate with Controller, Remote, or Phone",
                detail: "Pair your phone using the 6-digit PIN if using a TV browser so you can pick movies fast from your phone."
              }
            ],
            remoteTip: "On Xbox Microsoft Edge, Movie Arena automatically detects your TV/Console screen and scales up for big-screen viewing."
          }
        ]
      }
    ],
    [tvUrl, legacyTvUrl]
  );

  const filteredGuides = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return tvGuides.filter((g) => {
      const catOk = filterCategory === "all" || g.category === filterCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        g.name.toLowerCase().includes(q) ||
        g.tagline.toLowerCase().includes(q) ||
        g.keywords.some((k) => k.includes(q))
      );
    });
  }, [tvGuides, searchTerm, filterCategory]);

  const activeGuide = useMemo(
    () => tvGuides.find((g) => g.id === selectedGuideId) || null,
    [tvGuides, selectedGuideId]
  );

  const activeMethod = activeGuide ? activeGuide.methods[activeMethodIdx] || activeGuide.methods[0] : null;

  useEffect(() => {
    setActiveMethodIdx(0);
    setCopiedPopupLink(false);
  }, [selectedGuideId]);

  useEffect(() => {
    if (!selectedGuideId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Back" || isTvBackKeyEvent(e)) {
        e.preventDefault();
        e.stopPropagation();
        setSelectedGuideId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [selectedGuideId]);

  const handleCopyInsideModal = () => {
    onCopyLink(tvUrl, "TV link copied! Paste it into your TV browser or companion app keyboard.");
    setCopiedPopupLink(true);
    setTimeout(() => setCopiedPopupLink(false), 2500);
  };

  const getCategoryIcon = (cat: TvBrandGuide["category"]) => {
    switch (cat) {
      case "companion":
        return <Smartphone className="w-5 h-5 text-sky-400" />;
      case "browser":
        return <Globe className="w-5 h-5 text-cyan-400" />;
      case "box":
        return <MonitorPlay className="w-5 h-5 text-emerald-400" />;
      case "cast":
        return <Cast className="w-5 h-5 text-violet-400" />;
      default:
        return <Tv className="w-5 h-5 text-sky-400" />;
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn relative z-20 text-left">
      {/* Top Action Banner */}
      <div className="bg-[#101826] border border-sky-500/25 rounded-3xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Tv className="w-5 h-5 text-sky-400 shrink-0" />
            <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white">
              Watch Movie Arena on Your TV
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Pick your TV brand below for exact step-by-step directions (including companion apps, browser setup, screen mirroring, and pairing codes).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenTvMode}
            className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs uppercase cursor-pointer transition-colors flex items-center gap-1.5 shadow-lg"
          >
            <Tv className="w-4 h-4" />
            <span>Show TV PIN &amp; QR on This Screen</span>
          </button>
          <button
            type="button"
            id="btn-copy-tv-guide"
            onClick={() => onCopyLink(tvUrl, "TV link copied! Paste it into your TV browser or TV companion app.")}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs cursor-pointer transition-colors flex items-center gap-1.5"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy TV Link</span>
          </button>
        </div>
      </div>

      {castNotification && (
        <div className="bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 px-4 py-3 rounded-2xl text-xs font-semibold">
          {castNotification}
        </div>
      )}

      {/* Main 2-Column Layout: Searchable TV Brand Selector + Quick Phone Pairing */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT (7 Cols): Search & Select Your TV Brand */}
        <div className="lg:col-span-7 bg-[#101826] border border-white/10 rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="space-y-1">
            <h4 className="text-base sm:text-lg font-black text-white uppercase">
              1. Search or Tap Your TV Brand for Exact Steps
            </h4>
            <p className="text-xs text-slate-300">
              Tap your TV below to open a pop-up with complete setup steps—from installing any needed app to operating with your TV remote.
            </p>
          </div>

          {/* Search Bar & Category Filter */}
          <div className="space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-sky-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search your TV brand (e.g. Samsung, LG, Hisense, TCL, Fire Stick, Apple TV)..."
                className="w-full min-h-[44px] bg-black/70 border border-white/15 focus:border-sky-400 rounded-xl pl-10 pr-9 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  aria-label="Clear TV search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "all" as const, label: "All TVs" },
                { id: "browser" as const, label: "Smart TV Browser" },
                { id: "companion" as const, label: "Phone Companion App" },
                { id: "box" as const, label: "Android / Fire Stick" },
                { id: "cast" as const, label: "AirPlay / Mirroring" }
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilterCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors border ${
                    filterCategory === cat.id
                      ? "bg-sky-500 text-slate-950 border-sky-400"
                      : "bg-black/40 text-slate-300 hover:text-white border-white/10"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* TV Brand Cards */}
          {filteredGuides.length === 0 ? (
            <div className="bg-black/40 border border-white/10 rounded-2xl p-8 text-center space-y-2">
              <Compass className="w-8 h-8 text-sky-400 mx-auto" />
              <p className="text-sm font-bold text-white">No TV brand matched &ldquo;{searchTerm}&rdquo;</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setFilterCategory("all");
                }}
                className="px-3.5 py-1.5 rounded-xl bg-sky-500 text-slate-950 text-xs font-black cursor-pointer"
              >
                Show All TVs
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredGuides.map((guide) => (
                <button
                  key={guide.id}
                  type="button"
                  id={`tv-brand-card-${guide.id}`}
                  onClick={() => setSelectedGuideId(guide.id)}
                  className={`text-left bg-black/45 hover:bg-white/[0.06] border ${guide.accentClass} rounded-2xl p-4 transition-all cursor-pointer flex items-start justify-between gap-3 group`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                      {getCategoryIcon(guide.category)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-black text-white group-hover:text-sky-300 transition-colors">
                        {guide.name}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {guide.tagline}
                      </p>
                      <span className="inline-block mt-2 text-[11px] font-bold text-sky-400">
                        {guide.methods.length} {guide.methods.length === 1 ? "method" : "methods"} · Tap for steps
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 shrink-0 mt-1" />
                </button>
              ))}
            </div>
          )}

          {/* Direct Link Strip */}
          <div className="bg-black/40 border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400 block">
                Your Direct Smart TV Address
              </span>
              <p className="text-xs font-mono text-white break-all select-all mt-0.5">{tvUrl}</p>
              <p className="text-[11px] text-slate-300 mt-1">
                Use this link with <span className="font-mono text-cyan-300">/?role=tv</span> — it loads directly on every TV browser without a 404 error.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onCopyLink(tvUrl, "TV link copied!")}
                className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs cursor-pointer shrink-0 flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Link</span>
              </button>
              <button
                type="button"
                onClick={async () => {
                  const usedNative = await onTriggerInstall?.();
                  if (!usedNative) setShowTvInstallHelp(true);
                }}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs cursor-pointer shrink-0 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-sky-400" />
                <span>Install / Pin on TV</span>
              </button>
            </div>
          </div>
          {showTvInstallHelp && (
            <div className="bg-[#0b111d] border border-sky-500/35 rounded-2xl p-4 space-y-2.5 text-xs text-slate-200">
              <div className="flex items-center justify-between gap-2">
                <p className="font-black text-white flex items-center gap-2">
                  <Download className="w-4 h-4 text-sky-400" />
                  <span>How to Save / Install on TV Without Chrome&apos;s 3-Dots Menu</span>
                </p>
                <button
                  type="button"
                  onClick={() => setShowTvInstallHelp(false)}
                  className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer"
                  aria-label="Close TV install guide"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Chrome on Android TV / Google TV hides the desktop 3-dots menu, so the normal &ldquo;Install App&rdquo; option does not appear there. Use one of these options instead:
              </p>
              <ul className="space-y-1.5 list-disc pl-4 text-slate-300">
                <li><strong className="text-white">Android TV / Google TV (Best):</strong> Open <strong>TV Bro</strong> or <strong>BrowseHere</strong> browser from Play Store, visit <span className="font-mono text-cyan-300">{tvUrl}</span>, then press <strong>Bookmarks / Pin to Home</strong>.</li>
                <li><strong className="text-white">Samsung TV:</strong> Inside Samsung <strong>Internet</strong>, press the <strong>Star</strong> icon or Menu &rarr; <strong>Add to Bookmarks</strong>.</li>
                <li><strong className="text-white">LG TV:</strong> Inside <strong>Web Browser</strong>, press Menu &rarr; <strong>Add to Bookmarks / Pin to Home</strong>.</li>
                <li><strong className="text-white">Phone Shortcut:</strong> Keep Movie Arena installed on your phone and pair via the 6-digit TV PIN — no typing on TV needed.</li>
              </ul>
            </div>
          )}
        </div>

        {/* RIGHT (5 Cols): Connect Phone to TV (Live Remote & PIN Pairing) */}
        <div className="lg:col-span-5 bg-[#101826] border border-white/10 rounded-3xl p-5 sm:p-6 flex flex-col justify-between space-y-5">
          {isTvConnected && connectedTvRole === "remote" ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-black uppercase text-white">Connected to TV</span>
                </div>
                <span className="text-[11px] font-bold bg-emerald-500/15 text-emerald-300 px-2.5 py-0.5 rounded-lg">
                  Active
                </span>
              </div>

              <div className="flex items-center gap-3.5 bg-black/35 p-3.5 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
                  <Tv className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">{connectedTvName || `Smart TV #${tvPairCode}`}</p>
                  <p className="text-xs text-slate-400">Any movie or channel you play on this phone will open on your TV.</p>
                </div>
              </div>

              <div className="bg-black/35 p-3 rounded-2xl border border-white/5 text-xs space-y-1">
                <p className="text-slate-400">Now Playing on TV:</p>
                <p className="text-white font-bold truncate">
                  {activePlayerUrl ? (activePlayerTitle || "Active Stream") : "Waiting — pick a movie from Movies or Live Sports"}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={onSendPlay}
                  className="py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs uppercase rounded-xl cursor-pointer flex items-center justify-center gap-1"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Play</span>
                </button>
                <button
                  type="button"
                  onClick={onSendPause}
                  className="py-2.5 bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase rounded-xl cursor-pointer flex items-center justify-center gap-1"
                >
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </button>
                <button
                  type="button"
                  onClick={onSendReload}
                  className="py-2.5 bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase rounded-xl cursor-pointer flex items-center justify-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reload</span>
                </button>
                {onSeekBackward && (
                  <button
                    type="button"
                    onClick={onSeekBackward}
                    className="py-2.5 bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase rounded-xl cursor-pointer flex items-center justify-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>-10s</span>
                  </button>
                )}
                {onSeekForward && (
                  <button
                    type="button"
                    onClick={onSeekForward}
                    className="py-2.5 bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase rounded-xl cursor-pointer flex items-center justify-center gap-1"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>+10s</span>
                  </button>
                )}
                {onSendStop && (
                  <button
                    type="button"
                    onClick={onSendStop}
                    className="py-2.5 bg-red-600/20 hover:bg-red-600/35 text-red-200 font-bold text-xs uppercase rounded-xl cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Square className="w-3.5 h-3.5" />
                    <span>Stop</span>
                  </button>
                )}
              </div>

              {(onEnterFullscreen || onExitFullscreen || onPrevChannel || onNextChannel) && (
                <div className="grid grid-cols-2 gap-2">
                  {onEnterFullscreen && (
                    <button
                      type="button"
                      onClick={onEnterFullscreen}
                      className="py-2.5 bg-white/10 hover:bg-white/15 border border-white/10 text-white font-bold text-xs rounded-xl cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-sky-400" />
                      <span>Full Screen</span>
                    </button>
                  )}
                  {onExitFullscreen && (
                    <button
                      type="button"
                      onClick={onExitFullscreen}
                      className="py-2.5 bg-white/10 hover:bg-white/15 border border-white/10 text-white font-bold text-xs rounded-xl cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Minimize2 className="w-3.5 h-3.5 text-zinc-300" />
                      <span>Exit Full</span>
                    </button>
                  )}
                  {onPrevChannel && (
                    <button
                      type="button"
                      onClick={onPrevChannel}
                      className="py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-bold text-xs rounded-xl cursor-pointer flex items-center justify-center gap-1"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Prev CH</span>
                    </button>
                  )}
                  {onNextChannel && (
                    <button
                      type="button"
                      onClick={onNextChannel}
                      className="py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-bold text-xs rounded-xl cursor-pointer flex items-center justify-center gap-1"
                    >
                      <span>Next CH</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}

              {onSendTab && (
                <div className="space-y-1.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Send Hub to TV:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: "movies", label: "Movies" },
                      { id: "channels", label: "Live TV" },
                      { id: "football_center", label: "Football" },
                      { id: "wildlife", label: "Wildlife" },
                      { id: "arena_tv", label: "Nick / Arena TV" },
                      { id: "j_kids", label: "Kids" }
                    ].map((hub) => (
                      <button
                        key={hub.id}
                        type="button"
                        onClick={() => onSendTab(hub.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/40 text-xs font-bold text-slate-200 hover:text-white cursor-pointer transition-colors"
                      >
                        {hub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {onOpenAiVoice && (
                <button
                  type="button"
                  onClick={onOpenAiVoice}
                  className="w-full min-h-[44px] px-4 py-2.5 bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-100 font-bold text-xs rounded-xl cursor-pointer flex items-center justify-center gap-2 transition-colors"
                >
                  <Mic className="w-4 h-4 text-sky-300 shrink-0" />
                  <span>Talk to AI to Control TV</span>
                </button>
              )}

              {onOpenServerSelector && (
                <button
                  type="button"
                  onClick={onOpenServerSelector}
                  className="w-full min-h-[44px] px-4 py-2.5 bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-200 font-bold text-xs rounded-xl cursor-pointer flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Server className="w-4 h-4 text-cyan-300 shrink-0" />
                    <span>Switch TV Server</span>
                  </span>
                  <span className="text-[11px] font-bold text-white truncate max-w-[160px]">
                    {currentServerLabel || "Choose Server"}
                  </span>
                </button>
              )}

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={onBrowseMovies}
                  className="px-3.5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl text-xs font-black uppercase cursor-pointer"
                >
                  Browse Movies
                </button>
                <button
                  type="button"
                  onClick={onDisconnectTv}
                  className="px-3 py-2 bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white rounded-xl text-xs font-bold uppercase cursor-pointer transition-colors"
                >
                  Disconnect
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1">
                <h4 className="text-base font-black text-white uppercase flex items-center gap-2">
                  <Wifi className="w-4 h-4 text-sky-400" />
                  <span>2. Pair This Phone to Your TV</span>
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Already have Movie Arena open on your TV? Tap <strong>Pair Phone</strong> on the TV screen to get its 6-digit code, then enter it here (or scan the TV QR code with your camera).
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onLinkPhoneToTv(tvRemotePinInput);
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter 6-digit TV PIN (e.g. 523908)"
                  value={tvRemotePinInput}
                  onChange={(e) => setTvRemotePinInput(e.target.value.replace(/\D/g, ""))}
                  className="w-full bg-black border border-white/15 focus:border-sky-400 rounded-xl px-4 py-3 text-center text-lg font-mono font-black tracking-widest text-sky-300 placeholder-slate-500 focus:outline-none"
                />

                {tvLinkError && (
                  <div className="bg-red-500/15 border border-red-500/35 text-red-200 text-xs rounded-xl p-3 leading-relaxed">
                    {tvLinkError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={tvRemotePinInput.length < 4 || isTvLinking}
                  className={`w-full py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                    tvRemotePinInput.length < 4 || isTvLinking
                      ? "bg-white/10 text-slate-500 cursor-not-allowed"
                      : "bg-sky-500 hover:bg-sky-400 text-slate-950 cursor-pointer shadow-lg"
                  }`}
                >
                  {isTvLinking ? "Checking TV Screen..." : "Connect Phone to TV"}
                </button>
              </form>

              <div className="bg-black/40 border border-white/10 rounded-2xl p-3.5 space-y-1.5 text-xs text-slate-300">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <Gamepad2 className="w-4 h-4 text-sky-400" />
                  <span>Don&apos;t want to use a phone?</span>
                </p>
                <p className="text-slate-400 leading-relaxed">
                  You don&apos;t have to pair a phone at all. Once you open Movie Arena on your TV, your TV&apos;s own physical remote works for browsing, seasons, episodes, Live TV, and Sports.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* POP-UP STEP-BY-STEP MODAL WHEN USER TAPS ANY TV BRAND */}
      {activeGuide && activeMethod && (
        <div
          id="tv-brand-guide-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tv-guide-modal-title"
          className="fixed inset-0 z-[10050] bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedGuideId(null)}
        >
          <div
            className="bg-[#0d1422] border border-sky-500/35 rounded-3xl max-w-2xl w-full p-5 sm:p-7 space-y-5 shadow-2xl my-auto max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-sky-500/15 border border-sky-400/35 flex items-center justify-center shrink-0">
                  {getCategoryIcon(activeGuide.category)}
                </div>
                <div>
                  <h3 id="tv-guide-modal-title" className="text-lg sm:text-xl font-black text-white">
                    {activeGuide.name} Setup Guide
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">{activeGuide.tagline}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGuideId(null)}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
                aria-label="Close TV guide popup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeGuide.warningNote && (
              <div className="bg-sky-500/10 border border-sky-400/35 rounded-2xl p-3.5 text-xs text-sky-100 leading-relaxed">
                {activeGuide.warningNote}
              </div>
            )}

            {/* Method Selector Tabs */}
            {activeGuide.methods.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {activeGuide.methods.map((method, idx) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setActiveMethodIdx(idx)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors border ${
                      activeMethodIdx === idx
                        ? "bg-sky-500 text-slate-950 border-sky-400"
                        : "bg-black/50 text-slate-300 hover:text-white border-white/10"
                    }`}
                  >
                    {method.label}
                  </button>
                ))}
              </div>
            )}

            {/* Selected Method Details */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs sm:text-sm text-slate-200 font-medium">{activeMethod.summary}</p>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {activeMethod.badge}
                </span>
              </div>

              {activeMethod.requiresAppOnDevice && (
                <div className="bg-indigo-500/10 border border-indigo-400/30 rounded-xl px-3.5 py-2.5 text-xs text-indigo-200 flex items-center gap-2">
                  <Download className="w-4 h-4 text-indigo-300 shrink-0" />
                  <span>
                    <strong>App to install (if not on device):</strong> {activeMethod.requiresAppOnDevice}
                  </span>
                </div>
              )}

              {/* Numbered Steps */}
              <div className="space-y-2.5">
                {activeMethod.steps.map((step, idx) => (
                  <div
                    key={`${activeMethod.id}-step-${idx}`}
                    className="flex items-start gap-3 bg-black/45 border border-white/10 rounded-2xl p-3.5"
                  >
                    <span className="w-7 h-7 rounded-lg bg-sky-500 text-slate-950 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-white">{step.title}</p>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed break-words">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-slate-300">
                <strong className="text-sky-300">Operation Tip:</strong> {activeMethod.remoteTip}
              </div>
            </div>

            {/* Live TV Link + Code Section inside Popup */}
            <div className="bg-black/60 border border-sky-500/25 rounded-2xl p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase text-sky-400 block">
                    Link to Open on {activeGuide.name}
                  </span>
                  <p className="text-xs font-mono text-white break-all select-all mt-0.5">{tvUrl}</p>
                  <p className="text-[11px] text-slate-300 mt-1">
                    Works on every TV browser without 404 errors. You can also open the normal main site link.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyInsideModal}
                  className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs cursor-pointer shrink-0 flex items-center gap-1.5"
                >
                  {copiedPopupLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPopupLink ? "Copied" : "Copy TV Link"}</span>
                </button>
              </div>

              <div className="border-t border-white/10 pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Have TV open? Enter 6-digit TV PIN..."
                  value={tvRemotePinInput}
                  onChange={(e) => setTvRemotePinInput(e.target.value.replace(/\D/g, ""))}
                  className="flex-1 bg-[#0b101b] border border-white/15 focus:border-sky-400 rounded-xl px-3.5 py-2 text-xs font-mono font-bold text-sky-300 placeholder-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  disabled={tvRemotePinInput.length < 4 || isTvLinking}
                  onClick={() => {
                    onLinkPhoneToTv(tvRemotePinInput);
                    if (tvRemotePinInput.replace(/\D/g, "").length === 6) {
                      setSelectedGuideId(null);
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-white/10 disabled:text-slate-500 text-slate-950 font-black text-xs uppercase cursor-pointer shrink-0"
                >
                  {isTvLinking ? "Pairing..." : "Pair Code"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGuideId(null);
                    onOpenTvMode();
                  }}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs cursor-pointer shrink-0"
                >
                  Launch TV Mode Here
                </button>
              </div>
              {tvLinkError && (
                <p className="text-xs text-red-300">{tvLinkError}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
