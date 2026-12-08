import React, { useEffect, useState, useRef } from "react";

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: "premiere" | "recommendation" | "favorite" | "update" | "info" | "success";
  timestamp: string;
  actionLabel?: string;
  onAction?: () => void;
  poster?: string;
  genre?: string;
}

interface NotificationToastOverlayProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

// High-fidelity web synthesis double-tone audio chime (similar to WhatsApp alert sound)
export const playNotificationChime = () => {
  if (typeof window === "undefined") return;
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    // First tone (higher frequency, short)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(880, ctx.currentTime); // A5 note
    gain1.gain.setValueAtTime(0.08, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    
    osc1.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + 0.12);

    // Second tone (slightly lower or higher, slightly offset)
    setTimeout(() => {
      try {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(1046.5, ctx.currentTime); // C6 note
        gain2.gain.setValueAtTime(0.12, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        
        osc2.start(ctx.currentTime);
        osc2.stop(ctx.currentTime + 0.25);
      } catch (_) {}
    }, 70);

  } catch (err) {
    console.warn("AudioContext chime failed:", err);
  }
};

export default function NotificationToastOverlay({ toasts, onDismiss }: NotificationToastOverlayProps) {
  const [visibleToasts, setVisibleToasts] = useState<ToastMessage[]>([]);
  const shownToastIdsRef = useRef<Set<string>>(new Set());

  // Track and play chime only once per newly arrived toast ID
  useEffect(() => {
    if (toasts.length === 0) return;
    const latest = toasts[0];
    if (!latest || shownToastIdsRef.current.has(latest.id)) return;

    shownToastIdsRef.current.add(latest.id);
    setVisibleToasts((prev) => [latest, ...prev.filter((t) => t.id !== latest.id)].slice(0, 3));
    playNotificationChime();

    const timer = setTimeout(() => {
      onDismiss(latest.id);
      setVisibleToasts((prev) => prev.filter((t) => t.id !== latest.id));
    }, 8000);

    return () => clearTimeout(timer);
  }, [toasts, onDismiss]);

  // Handle local dismiss
  const handleLocalDismiss = (id: string) => {
    onDismiss(id);
    setVisibleToasts((prev) => prev.filter((t) => t.id !== id));
  };

  if (visibleToasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-[9999] w-full max-w-sm sm:max-w-md pointer-events-none flex flex-col space-y-3 px-4">
      {visibleToasts.map((toast) => {
        // Unified Obsidian & Amber Gold + semantic status mapping
        const typeConfig = {
          premiere: {
            bg: "bg-[#0d1018]/95 border-amber-500/40 shadow-black/60",
            badgeBg: "bg-amber-500/15 text-amber-300 border-amber-500/30",
            icon: "🚨",
            label: "Premiere Release"
          },
          recommendation: {
            bg: "bg-[#0d1018]/95 border-amber-500/35 shadow-black/60",
            badgeBg: "bg-amber-500/15 text-amber-300 border-amber-500/30",
            icon: "🍿",
            label: "Taste Match"
          },
          favorite: {
            bg: "bg-[#0d1018]/95 border-amber-500/35 shadow-black/60",
            badgeBg: "bg-amber-500/15 text-amber-300 border-amber-500/30",
            icon: "★",
            label: "Watchlist"
          },
          update: {
            bg: "bg-[#0d1018]/95 border-white/15 shadow-black/60",
            badgeBg: "bg-white/10 text-zinc-200 border-white/15",
            icon: "⚡",
            label: "System Update"
          },
          success: {
            bg: "bg-[#0d1018]/95 border-emerald-500/40 shadow-black/60",
            badgeBg: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
            icon: "✓",
            label: "Success"
          },
          info: {
            bg: "bg-[#0d1018]/95 border-white/15 shadow-black/60",
            badgeBg: "bg-white/10 text-zinc-200 border-white/15",
            icon: "🔔",
            label: "Alert"
          }
        }[toast.type] || {
          bg: "bg-[#0d1018]/95 border-white/15 shadow-black/60",
          badgeBg: "bg-white/5 text-zinc-300 border-white/10",
          icon: "🔔",
          label: "Notification"
        };

        return (
          <div
            key={toast.id}
            id={`toast-banner-${toast.id}`}
            className={`w-full pointer-events-auto rounded-2xl border backdrop-blur-md p-4 flex flex-col gap-3 shadow-xl transition-all duration-300 ease-out transform translate-x-0 ${typeConfig.bg} animate-in fade-in slide-in-from-right-8 duration-500`}
            style={{
              boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.5), 0 8px 10px -6px rgb(0 0 0 / 0.5)"
            }}
          >
            {/* Header row */}
            <div className="flex items-start gap-3">
              <div className="relative shrink-0 w-11 h-11 rounded-xl overflow-hidden bg-neutral-950 border border-white/10 flex items-center justify-center">
                {toast.poster ? (
                  <img
                    src={toast.poster}
                    alt={toast.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                  />
                ) : (
                  <span className="text-lg">{typeConfig.icon}</span>
                )}
              </div>

              {/* Message Body */}
              <div className="flex-1 text-left min-w-0 pr-2 select-none">
                <div className="flex items-center justify-between gap-1.5 mb-0.5">
                  <span className={`text-[9.5px] font-black tracking-widest uppercase px-1.5 py-0.5 rounded border ${typeConfig.badgeBg}`}>
                    {typeConfig.label}
                  </span>
                  <span className="text-[9px] font-mono text-zinc-500 whitespace-nowrap">{toast.timestamp}</span>
                </div>
                <h5 className="text-xs font-bold text-white truncate leading-tight mb-1">{toast.title}</h5>
                <p className="text-[10.5px] text-zinc-300 leading-normal line-clamp-2">{toast.message}</p>
              </div>

              {/* Close Icon Button */}
              <button
                onClick={() => handleLocalDismiss(toast.id)}
                className="text-zinc-500 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer shrink-0"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Bottom Actions Row */}
            <div className="flex items-center justify-end gap-2 border-t border-white/5 pt-2.5">
              <button
                onClick={() => handleLocalDismiss(toast.id)}
                className="px-2.5 py-1 text-[10px] text-zinc-400 hover:text-white hover:underline transition-all cursor-pointer font-bold"
              >
                Dismiss
              </button>
              {toast.onAction && (
                <button
                  onClick={() => {
                    toast.onAction?.();
                    handleLocalDismiss(toast.id);
                  }}
                  className="bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-black px-3.5 py-1.5 rounded-lg shrink-0 cursor-pointer shadow-md active:scale-95 transition-all flex items-center space-x-1 uppercase tracking-wider"
                >
                  <span>{toast.actionLabel || "Open Now"}</span>
                  <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>

            {/* Animated Countdown Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-neutral-950/40 rounded-b-2xl overflow-hidden">
              <div
                className={`h-full ${toast.type === "success" ? "bg-emerald-500" : "bg-amber-500"} animate-[toast-progress_8s_linear_forwards]`}
                style={{
                  animationName: "toastProgress",
                  animationDuration: "8000ms",
                  animationTimingFunction: "linear",
                  animationFillMode: "forwards"
                }}
              />
            </div>
          </div>
        );
      })}

      {/* Embedded CSS animation for toast progress bar */}
      <style>{`
        @keyframes toastProgress {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
}
