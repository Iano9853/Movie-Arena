import { useEffect, useRef } from "react";
import { X, Check, Server, Tv } from "lucide-react";
import type { StreamingServerInfo } from "../lib/streamingServers";
import { isTvBackKeyEvent } from "../lib/smartTv";

export interface ServerSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  servers: StreamingServerInfo[];
  currentServerId: string;
  onSelectServer: (serverId: string) => void;
  getServerStatus?: (serverId: string) => { ok: boolean } | null | undefined;
  title?: string;
  isRemoteMode?: boolean;
}

export default function ServerSelectorModal({
  isOpen,
  onClose,
  servers,
  currentServerId,
  onSelectServer,
  getServerStatus,
  title,
  isRemoteMode = false
}: ServerSelectorModalProps) {
  const activeServerRef = useRef<HTMLButtonElement | null>(null);
  const firstServerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Back" || isTvBackKeyEvent(e)) {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey, true);
    return () => window.removeEventListener("keydown", handleKey, true);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      const target = activeServerRef.current || firstServerRef.current;
      if (target) {
        try {
          target.focus({ preventScroll: false });
        } catch {
          target.focus();
        }
        target.scrollIntoView({ block: "nearest" });
      }
    }, 30);
    return () => window.clearTimeout(timer);
  }, [isOpen, currentServerId]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100050] bg-black/85 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Choose streaming server"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#101826] border border-cyan-500/35 rounded-2xl shadow-2xl overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-white/10 bg-[#0a0f18]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center shrink-0">
              {isRemoteMode ? (
                <Tv className="w-4 h-4 text-cyan-300" />
              ) : (
                <Server className="w-4 h-4 text-cyan-300" />
              )}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-50 truncate">
                {isRemoteMode ? `Switch TV Server (${servers.length})` : `Select Streaming Server (${servers.length})`}
              </h3>
              <p className="text-xs text-slate-300 truncate">
                {title
                  ? `Playing: ${title} · ${servers.length} Servers`
                  : isRemoteMode
                    ? `Changes the server immediately on your paired TV (${servers.length} available)`
                    : `All ${servers.length} servers available — if one buffers or shows blank, pick the next`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close server selector"
            className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/20 text-slate-100 flex items-center justify-center cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 max-h-[68vh] overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {servers.map((srv, idx) => {
            const isActive = currentServerId === srv.id;
            const status = getServerStatus ? getServerStatus(srv.id) : null;
            return (
              <button
                key={srv.id}
                ref={(el) => {
                  if (isActive) activeServerRef.current = el;
                  if (idx === 0) firstServerRef.current = el;
                }}
                type="button"
                aria-pressed={isActive}
                data-tv-autofocus={isActive ? "true" : undefined}
                onClick={() => {
                  onSelectServer(srv.id);
                  onClose();
                }}
                className={`min-h-[62px] w-full text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                  isActive
                    ? "bg-cyan-500/20 border-cyan-400 text-white"
                    : "bg-[#0a0f18] hover:bg-white/10 border-white/10 text-slate-100"
                }`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-extrabold text-white whitespace-nowrap">
                      {srv.label}: {srv.name}
                    </span>
                    {status && (
                      <span
                        className={`text-[11px] font-bold ${
                          status.ok ? "text-emerald-300" : "text-red-300"
                        }`}
                      >
                        {status.ok ? "Online" : "Down"}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-300 truncate">{srv.description}</p>
                </div>

                {isActive && (
                  <span className="w-7 h-7 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="px-5 py-3 border-t border-white/10 bg-[#0a0f18] flex items-center justify-between gap-3 text-xs text-slate-300">
          <span>
            {isRemoteMode
              ? "Your TV keeps the same movie or episode and reloads on the new server."
              : "Tip: Try Server 1, Server 2, or Server 3 first for fastest loading on TV."}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] px-4 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold cursor-pointer shrink-0"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
