import React, { useEffect, useState } from "react";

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

  // Track and play chime for newly arrived toasts
  useEffect(() => {
    if (toasts.length > 0) {
      const latest = toasts[0];
      // Check if this toast is already displayed
      const isAlreadyDisplayed = visibleToasts.some(t => t.id === latest.id);
      if (!isAlreadyDisplayed) {
        setVisibleToasts(prev => [latest, ...prev].slice(0, 3)); // Max 3 visible toasts at a time
        playNotificationChime();
        
        // Auto dismiss after 8 seconds
        const timer = setTimeout(() => {
          onDismiss(latest.id);
          setVisibleToasts(prev => prev.filter(t => t.id !== latest.id));
        }, 8000);
        
        return () => clearTimeout(timer);
      }
    }
  }, [toasts, onDismiss, visibleToasts]);

  // Handle local dismiss
  const handleLocalDismiss = (id: string) => {
    onDismiss(id);
    setVisibleToasts(prev => prev.filter(t => t.id !== id));
  };

  if (visibleToasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-[9999] w-full max-w-sm sm:max-w-md pointer-events-none flex flex-col space-y-3 px-4">
      {visibleToasts.map((toast, index) => {
        // Color mapping based on type
        const typeConfig = {
          premiere: {
            bg: "bg-neutral-900/95 border-emerald-500/40 shadow-emerald-950/20",
            badgeBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
            icon: "🚨",
            label: "Premiere Release"
          },
          recommendation: {
            bg: "bg-neutral-900/95 border-pink-500/40 shadow-pink-950/20",
            badgeBg: "bg-pink-500/10 text-pink-400 border-pink-500/20",
            icon: "🍿",
            label: "AI Taste Match"
          },
          favorite: {
            bg: "bg-neutral-900/95 border-rose-500/40 shadow-rose-950/20",
            badgeBg: "bg-rose-500/10 text-rose-400 border-rose-500/20",
            icon: "💖",
            label: "Favorite Updated"
          },
          update: {
            bg: "bg-neutral-900/95 border-cyan-500/40 shadow-cyan-950/20",
            badgeBg: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
            icon: "🚀",
            label: "System Patch"
          },
          success: {
            bg: "bg-neutral-900/95 border-green-500/40 shadow-green-950/20",
            badgeBg: "bg-green-500/10 text-green-400 border-green-500/20",
            icon: "✔️",
            label: "Success"
          },
          info: {
            bg: "bg-neutral-900/95 border-blue-500/40 shadow-blue-950/20",
            badgeBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
            icon: "🔔",
            label: "Alert Channel"
          }
        }[toast.type] || {
          bg: "bg-neutral-900/95 border-white/10 shadow-black/40",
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
            {/* Header / WhatsApp style profile row */}
            <div className="flex items-start gap-3">
              {/* Profile Pic / Poster / Icon */}
              <div className="relative shrink-0 w-11 h-11 rounded-xl overflow-hidden bg-neutral-950 border border-white/10 flex items-center justify-center">
                {toast.poster ? (
                  <img
                    src={toast.poster}
                    alt={toast.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="text-xl">{typeConfig.icon}</span>
                )}
                
                {/* Status Dot (WhatsApp Green Pulse) */}
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-neutral-900 rounded-full flex items-center justify-center">
                  <span className="absolute inset-0 w-full h-full rounded-full bg-green-400 animate-ping opacity-75"></span>
                </span>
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
                  className="bg-cyan-600 hover:bg-cyan-500 text-white text-[10px] font-black px-3.5 py-1.5 rounded-lg shrink-0 cursor-pointer shadow-md shadow-cyan-900/20 active:scale-95 transition-all flex items-center space-x-1 uppercase tracking-wider"
                >
                  <span>{toast.actionLabel || "Open Now 🍿"}</span>
                  <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>

            {/* Simulated Animated Countdown Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-neutral-950/40 rounded-b-2xl overflow-hidden">
              <div 
                className={`h-full ${
                  toast.type === "premiere" ? "bg-emerald-500" :
                  toast.type === "recommendation" ? "bg-pink-500" :
                  toast.type === "favorite" ? "bg-rose-500" : "bg-cyan-500"
                } animate-[toast-progress_8s_linear_forwards]`}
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
