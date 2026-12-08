import React, { useEffect } from "react";
import { X, ArrowUpRight, Globe } from "lucide-react";

interface JosephineTechAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  context?: "launch" | "signup" | "login";
}

const JOSEPHINE_SITE_URL = "https://josephinetechnologies.myshopify.com/";

const CAPABILITIES = [
  {
    num: "01",
    title: "Website Development & Custom Software",
    desc: "Tailored websites, web platforms, and custom software engineered around your goals."
  },
  {
    num: "02",
    title: "Mobile Apps, Branding & Graphic Design",
    desc: "Cross-platform mobile applications paired with memorable visual identity and design."
  },
  {
    num: "03",
    title: "AI & Workflow Automation",
    desc: "Practical artificial intelligence and smart automation built to streamline operations."
  },
  {
    num: "04",
    title: "Testing, Translation & Technical Support",
    desc: "Thorough software testing, multilingual translation, and reliable ongoing support."
  }
];

export default function JosephineTechAdModal({
  isOpen,
  onClose,
  context = "launch"
}: JosephineTechAdModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const occasionLine =
    context === "signup"
      ? "Welcome to Movie Arena · Celebrating Today's Launch"
      : context === "login"
        ? "Welcome Back · Celebrating Today's Launch"
        : "Now Live Worldwide · Launch Announcement";

  return (
    <div
      id="josephine-tech-launch-ad"
      role="dialog"
      aria-modal="true"
      aria-labelledby="josephine-ad-title"
      className="fixed inset-0 z-[10060] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-[#0d1018] border border-amber-500/35 rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden my-auto text-left">
        {/* Top Gold Accent Rule */}
        <div className="h-1 w-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />

        <div className="p-5 sm:p-8 space-y-6">
          {/* Header Row with Occasion Kicker + X Dismiss Button */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-amber-400 font-medium">
                <span>Featured Partner Announcement</span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="text-zinc-400">{occasionLine}</span>
              </div>

              <h2
                id="josephine-ad-title"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance leading-tight"
              >
                Josephine Technologies Is Live
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close advertisement"
              title="Close"
              className="min-w-[44px] min-h-[44px] rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Core Value Proposition */}
          <p className="text-sm sm:text-[15px] text-zinc-200 leading-relaxed">
            <strong className="text-white font-semibold">JOSEPHINE TECHNOLOGIES</strong> helps individuals, businesses and organisations turn their ideas into practical digital solutions. We offer website development, custom software, mobile applications, branding and graphic design, AI and automation, testing, translation, and ongoing technical support.
          </p>

          {/* Capabilities Grid (Clean editorial hairline structure) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="p-3.5 rounded-xl bg-[#131826] border border-white/10 space-y-1"
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs text-amber-400 font-semibold tabular-nums shrink-0">
                    {cap.num}.
                  </span>
                  <h3 className="text-xs sm:text-sm font-semibold text-white leading-snug">
                    {cap.title}
                  </h3>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed pl-6">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Global Tailoring & Quotation Promise */}
          <div className="flex items-start gap-2.5 pt-2 border-t border-white/10 text-xs sm:text-sm text-zinc-300 leading-relaxed">
            <Globe className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              We work with clients worldwide, tailoring each project to their needs and providing a personalised quotation.
            </span>
          </div>

          {/* Footer Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <a
              href={JOSEPHINE_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <span>Visit Josephine Technologies</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>

            <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
              <a
                href={JOSEPHINE_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:text-amber-300 underline underline-offset-4 truncate max-w-[230px] sm:max-w-[260px] transition-colors"
              >
                josephinetechnologies.myshopify.com
              </a>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white font-medium text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
