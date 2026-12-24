import { useEffect, useRef, useState } from "react";
import { X, ArrowUpRight, Globe, Heart } from "lucide-react";
import holidayHeroImg from "../assets/images/christmas_holiday_hero_1798095589028.jpg";
import { isSmartTvBrowser, isTvBackKeyEvent, isTvModeRequestedInUrl } from "../lib/smartTv";

interface JosephineTechAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  context?: "launch" | "signup" | "login";
}

const JOSEPHINE_SITE_URL = "https://josephinetechnologies.myshopify.com/";

const SERVICES = [
  {
    num: "01",
    title: "Websites & Custom Software",
    desc: "Tailored websites, web platforms, and software built around your exact goals."
  },
  {
    num: "02",
    title: "Mobile Apps & Brand Design",
    desc: "Cross-platform mobile apps paired with clean identity and graphic design."
  },
  {
    num: "03",
    title: "AI & Workflow Automation",
    desc: "Practical artificial intelligence and smart systems that save hours every day."
  },
  {
    num: "04",
    title: "Testing, Translation & Support",
    desc: "Careful quality testing, multilingual translation, and reliable ongoing care."
  }
];

// Ultra-lightweight GPU-only snow motes (completely skipped on Smart TVs and reduced-motion)
const SNOW_MOTES = [
  { left: "8%", size: 4, duration: "11s", delay: "0s" },
  { left: "19%", size: 3, duration: "14s", delay: "2.4s" },
  { left: "31%", size: 5, duration: "12.5s", delay: "1.1s" },
  { left: "46%", size: 3, duration: "15s", delay: "3.8s" },
  { left: "58%", size: 4, duration: "13s", delay: "0.7s" },
  { left: "71%", size: 3, duration: "16s", delay: "4.5s" },
  { left: "82%", size: 5, duration: "12s", delay: "1.9s" },
  { left: "92%", size: 3, duration: "14.5s", delay: "3.2s" }
];

export default function JosephineTechAdModal({
  isOpen,
  onClose,
  context = "launch"
}: JosephineTechAdModalProps) {
  const continueBtnRef = useRef<HTMLButtonElement | null>(null);
  const [heroFailed, setHeroFailed] = useState(false);

  const isTvEnv =
    typeof window !== "undefined" && (isSmartTvBrowser() || isTvModeRequestedInUrl());

  // Capture-phase Back/Return/Escape support for Samsung Tizen (10009), LG webOS (461), phones, and desktop
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Back" || isTvBackKeyEvent(e)) {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [isOpen, onClose]);

  // Auto-focus primary dismiss action on open so TV D-pad users can jump right in with OK
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      continueBtnRef.current?.focus({ preventScroll: true });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const occasionLine =
    context === "signup"
      ? "Welcome to the Movie Arena Family"
      : context === "login"
        ? "So Glad to Have You Back"
        : "With Gratitude from Josephine Technologies";

  return (
    <div
      id="josephine-tech-launch-ad"
      role="dialog"
      aria-modal="true"
      aria-labelledby="josephine-holiday-title"
      className="fixed inset-0 z-[10060] bg-[#04080a]/92 flex items-center justify-center p-3 sm:p-5 overflow-y-auto overscroll-contain"
      onClick={onClose}
    >
      <div
        className="holiday-card-enter relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0a1314] border border-[#d4af37]/35 shadow-[0_28px_90px_rgba(0,0,0,0.88)] my-auto text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top champagne-gold hairline with subtle compositor sheen (static on Smart TVs) */}
        <div className="relative h-[3px] w-full overflow-hidden bg-gradient-to-r from-[#7f1d1d] via-[#e5c158] to-[#14532d]">
          {!isTvEnv && (
            <div
              aria-hidden="true"
              className="holiday-gold-sweep absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#fff7dc]/90 to-transparent"
            />
          )}
        </div>

        {/* Hero Holiday Stage */}
        <div className="relative overflow-hidden border-b border-[#d4af37]/20 min-h-[210px] sm:min-h-[255px] flex items-end">
          {/* Background artwork with gentle Ken Burns drift (disabled on TV & reduced motion) */}
          {!heroFailed ? (
            <img
              src={holidayHeroImg}
              alt="Warm evergreen pine branches with champagne gold and crimson Christmas ornaments glowing in soft golden light"
              onError={() => setHeroFailed(true)}
              className={`absolute inset-0 w-full h-full object-cover object-right sm:object-center ${
                isTvEnv ? "" : "holiday-hero-drift"
              }`}
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#0d221c] via-[#0a1314] to-[#2c0b16]"
            />
          )}

          {/* Measured contrast scrim so ivory & gold text stays crisp (WCAG AA+) on every device */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071011]/95 via-[#071011]/78 to-[#071011]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0a1314] via-[#0a1314]/35 to-transparent"
          />

          {/* Subtle CSS-only falling snow motes (completely skipped on Smart TVs for zero lag) */}
          {!isTvEnv && (
            <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
              {SNOW_MOTES.map((m, idx) => (
                <span
                  key={idx}
                  className="holiday-snow-mote absolute -top-2 rounded-full bg-[#fdf6e3]"
                  style={{
                    left: m.left,
                    width: `${m.size}px`,
                    height: `${m.size}px`,
                    animationDuration: m.duration,
                    animationDelay: m.delay
                  }}
                />
              ))}
            </div>
          )}

          {/* Top-right Dismiss Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close holiday greeting"
            title="Close"
            className="absolute top-3.5 right-3.5 z-20 min-w-[44px] min-h-[44px] rounded-xl bg-black/55 hover:bg-black/75 border border-[#d4af37]/30 text-[#f7eed6] hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c158]"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero Copy Block */}
          <div className="relative z-10 w-full p-5 sm:p-8 pr-16 sm:pr-20 space-y-2.5">
            <div className="holiday-fade-up-1 flex flex-wrap items-center gap-2 text-xs font-medium text-[#e5c158]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className={`w-4 h-4 text-[#e5c158] shrink-0 ${isTvEnv ? "" : "holiday-star-breath"}`}
                fill="currentColor"
              >
                <path d="M12 2l2.1 6.9L21 11l-6.9 2.1L12 20l-2.1-6.9L3 11l6.9-2.1L12 2z" />
              </svg>
              <span>Season&apos;s Greetings</span>
              <span aria-hidden="true" className="text-[#d4af37]/50">·</span>
              <span className="text-[#e7dfd0]/90">2026 — 2027</span>
              <span aria-hidden="true" className="text-[#d4af37]/50 hidden sm:inline">·</span>
              <span className="text-[#e7dfd0]/80 hidden sm:inline">{occasionLine}</span>
            </div>

            <h2
              id="josephine-holiday-title"
              className="holiday-fade-up-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#fdfaf2] leading-[1.12] max-w-2xl text-balance"
            >
              Merry Christmas &amp; a Happy New Year
            </h2>

            <div
              aria-hidden="true"
              className="holiday-rule-draw h-px w-28 bg-gradient-to-r from-[#e5c158] to-transparent"
            />
          </div>
        </div>

        {/* Body Content: Sincere Appreciation + Josephine Technologies Showcase */}
        <div className="p-5 sm:p-8 space-y-6">
          {/* Heartfelt Client Appreciation Letter */}
          <div className="holiday-fade-up-3 space-y-3 max-w-3xl">
            <p className="text-sm sm:text-[15px] text-[#f2ebdc] leading-relaxed">
              Thank you — truly — for being part of our journey this year. Every movie night, every live match, every song you played, and every message you shared helped turn <strong className="text-[#fdfaf2] font-semibold">Movie Arena</strong> into a real home for people around the world.
            </p>
            <p className="text-sm sm:text-[15px] text-[#d6cebc] leading-relaxed">
              This Christmas, our deepest gratitude goes to <span className="text-[#e5c158] font-medium">you and your loved ones</span>. You are the reason we keep building, listening, and improving every single day. May your holidays be filled with warmth, laughter, peace, and unforgettable moments — and may 2027 bring you joy, good health, and great success.
            </p>
            <p className="text-xs sm:text-sm text-[#e5c158] font-medium inline-flex items-center gap-2 pt-0.5">
              <Heart className="w-3.5 h-3.5 fill-[#be123c] text-[#be123c] shrink-0" aria-hidden="true" />
              <span>With love and appreciation, Josephine Technologies &amp; the Movie Arena team.</span>
            </p>
          </div>

          {/* Quiet Hairline Divider + What Josephine Technologies Offers */}
          <div className="holiday-fade-up-4 pt-5 border-t border-[#d4af37]/20 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h3 className="text-sm sm:text-base font-semibold text-[#fdfaf2] tracking-tight">
                A Warm Reminder from Josephine Technologies
              </h3>
              <span className="text-xs text-[#c7bfa9]">
                Serving clients worldwide · Tailored quotes
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {SERVICES.map((svc) => (
                <div key={svc.num} className="space-y-1">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[#e5c158] font-semibold tabular-nums shrink-0">
                      {svc.num}.
                    </span>
                    <h4 className="text-xs sm:text-sm font-semibold text-[#fdfaf2] leading-snug">
                      {svc.title}
                    </h4>
                  </div>
                  <p className="text-xs text-[#bdb49e] leading-relaxed pl-7">
                    {svc.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2.5 pt-2 text-xs text-[#cfc7b4] leading-relaxed">
              <Globe className="w-4 h-4 text-[#e5c158] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Planning a new project for the new year? We partner with individuals, businesses, and organisations worldwide — tailoring every build to your needs with a personalised quotation.
              </span>
            </div>
          </div>

          {/* Footer Action Row — Crisp Single-Line Controls, >=44px Touch & TV Remote Targets */}
          <div className="holiday-fade-up-5 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href={JOSEPHINE_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/12 border border-[#d4af37]/35 text-[#f7eed6] hover:text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c158]"
              >
                <span>Visit Josephine Technologies</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[#e5c158]" />
              </a>
              <span className="text-[11px] text-[#a79f8b] text-center sm:text-left truncate max-w-[260px]">
                josephinetechnologies.myshopify.com
              </span>
            </div>

            <button
              ref={continueBtnRef}
              type="button"
              data-tv-autofocus="true"
              onClick={onClose}
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#e5c158] hover:bg-[#edd074] text-[#091213] font-bold text-sm inline-flex items-center justify-center transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fdfaf2]"
            >
              Continue to Movie Arena
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
