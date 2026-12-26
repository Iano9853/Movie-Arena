import React, { useEffect, useState } from "react";
import { Check, Clock, Crown, X } from "lucide-react";
import { getLaunchCountdown, PaywallStatus } from "../lib/paywall";

interface LaunchCountdownBannerProps {
  paywallStatus: PaywallStatus;
  onOpenPlans: () => void;
}

const DISMISS_KEY = "arena_jan15_banner_dismissed_v1";

const INCLUDED_FEATURES = [
  "Unlimited Movies, TV Series, Anime & Swahili DJs",
  "Live Kenyan & International TV Channels",
  "Live Football Center & 4K Wildlife Documentaries",
  "Smart TV Mode & Phone-to-TV Remote Control"
];

export default function LaunchCountdownBanner({
  paywallStatus,
  onOpenPlans
}: LaunchCountdownBannerProps) {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return typeof window !== "undefined" && window.sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  });
  const [showPlansModal, setShowPlansModal] = useState(false);
  const [tick, setTick] = useState(() => getLaunchCountdown(Date.now()));

  useEffect(() => {
    if (!paywallStatus.isBeforePaidLaunch || (dismissed && !showPlansModal)) return;
    const id = window.setInterval(() => {
      setTick(getLaunchCountdown(Date.now()));
    }, 30000);
    return () => window.clearInterval(id);
  }, [paywallStatus.isBeforePaidLaunch, dismissed, showPlansModal]);

  useEffect(() => {
    if (!showPlansModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowPlansModal(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showPlansModal]);

  if (!paywallStatus.isBeforePaidLaunch || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage error
    }
  };

  return (
    <>
      <div
        id="jan15-countdown-banner"
        className="bg-gradient-to-r from-[#0e1929] via-[#132238] to-[#0e1929] border-b border-amber-400/25 px-3 sm:px-6 py-2"
      >
        <div className="arena-fluid-shell flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <p className="text-zinc-100 leading-snug">
              <strong className="text-amber-300 font-bold">Free until Jan 14 — KSh 250/month from Jan 15.</strong>{" "}
              <span className="text-zinc-300">
                Enjoy full access now. Paid plan begins in{" "}
                <span className="font-mono font-bold text-white">
                  {tick.days}d {tick.hours}h {tick.minutes}m
                </span>
                .
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <button
              type="button"
              onClick={() => setShowPlansModal(true)}
              className="min-h-[30px] px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Crown className="w-3 h-3 shrink-0" />
              <span>View Plans</span>
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              className="p-1 text-zinc-400 hover:text-white rounded-md cursor-pointer"
              aria-label="Dismiss countdown banner"
              title="Dismiss"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {showPlansModal && (
        <div
          id="arena-plans-popup"
          role="dialog"
          aria-modal="true"
          aria-labelledby="arena-plans-popup-title"
          className="fixed inset-0 z-[10060] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowPlansModal(false)}
        >
          <div
            className="w-full max-w-md bg-[#0f172a] border border-amber-400/35 rounded-3xl p-6 shadow-2xl space-y-5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowPlansModal(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white cursor-pointer"
              aria-label="Close plans popup"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2 pr-8">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                <Crown className="w-3.5 h-3.5" />
                <span>Starting January 15, 2027</span>
              </div>
              <h2 id="arena-plans-popup-title" className="text-xl sm:text-2xl font-black text-white">
                Movie Arena Monthly Plan
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Everything stays <strong className="text-white">free until January 14</strong>. Starting <strong className="text-amber-300">January 15</strong>, users will be required to pay a monthly subscription fee to keep full access.
              </p>
            </div>

            <div className="bg-black/40 border border-amber-400/25 rounded-2xl p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-wider font-bold text-zinc-400">Monthly Access</p>
                <p className="text-3xl font-black text-white mt-0.5">
                  KSh 250 <span className="text-sm font-semibold text-zinc-400">/ month</span>
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[11px] text-zinc-400">Starts in</p>
                <p className="font-mono text-sm font-bold text-amber-300">
                  {tick.days}d {tick.hours}h {tick.minutes}m
                </p>
              </div>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-zinc-200">
              {INCLUDED_FEATURES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                data-tv-autofocus="true"
                autoFocus
                onClick={() => setShowPlansModal(false)}
                className="flex-1 min-h-[44px] rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm cursor-pointer transition-colors"
              >
                Got It
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPlansModal(false);
                  onOpenPlans();
                }}
                className="min-h-[44px] px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-200 font-semibold text-xs cursor-pointer transition-colors"
              >
                My Account
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
