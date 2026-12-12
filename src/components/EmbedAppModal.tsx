import { useState } from "react";
import { 
  X, 
  Copy, 
  Check, 
  Globe, 
  Tv, 
  Film, 
  ExternalLink, 
  ShieldCheck, 
  Layers, 
  CheckCircle2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { safeCopyText, sanitizeExternalUrl } from "../lib/safeWeb";

interface EmbedAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  appUrl?: string;
}

export default function EmbedAppModal({ isOpen, onClose, appUrl }: EmbedAppModalProps) {
  const baseUrl =
    sanitizeExternalUrl(appUrl) ||
    (typeof window !== "undefined" ? window.location.origin : "https://ais-pre-oayyshxzuwvxaor2ctsljf-161211213145.europe-west2.run.app");
  const [embedType, setEmbedType] = useState<"full" | "tv" | "theater">("full");
  const [width, setWidth] = useState("100%");
  const [height, setHeight] = useState("720px");
  const [allowFullscreen, setAllowFullscreen] = useState(true);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"iframe" | "widget" | "wordpress">("iframe");

  if (!isOpen) return null;

  const targetUrl = 
    embedType === "tv" 
      ? `${baseUrl}/?tab=tv&embed=true` 
      : embedType === "theater" 
        ? `${baseUrl}/?embed=true` 
        : `${baseUrl}`;

  const iframeSnippet = `<iframe 
  src="${targetUrl}" 
  width="${width}" 
  height="${height}" 
  frameborder="0" 
  allow="autoplay; camera; microphone; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
  ${allowFullscreen ? "allowfullscreen" : ""}
  style="border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.8);"
></iframe>`;

  const widgetSnippet = `<!-- Movie Arena Embedded Widget -->
<div id="arena-cinema-root" style="width: 100%; min-height: 700px; position: relative;"></div>
<script src="${baseUrl}/widget.js" data-target="#arena-cinema-root" data-mode="${embedType}" async></script>`;

  const wordpressSnippet = `[iframe src="${targetUrl}" width="${width}" height="${height}" allowfullscreen="true"]`;

  const getActiveCode = () => {
    if (activeTab === "widget") return widgetSnippet;
    if (activeTab === "wordpress") return wordpressSnippet;
    return iframeSnippet;
  };

  const handleCopy = async () => {
    const ok = await safeCopyText(getActiveCode());
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-4xl bg-neutral-950 border border-amber-500/30 rounded-3xl p-6 md:p-8 shadow-[0_0_50px_rgba(242,158,11,0.15)] text-white overflow-hidden space-y-6 max-h-[90vh] overflow-y-auto"
        >
          {/* Background Ambient Glow */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Modal Header */}
          <div className="flex items-start justify-between border-b border-white/10 pb-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="p-2 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400 flex items-center gap-1.5">
                  <Globe className="w-5 h-5 text-amber-400" />
                </span>
                <h3 className="text-xl font-black font-sans tracking-wide text-white flex items-center gap-2">
                  <span>Embed App & Commercial Widget</span>
                  <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono px-2.5 py-0.5 rounded-full uppercase tracking-wider font-extrabold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Unlocked & Free Access
                  </span>
                </h3>
              </div>
              <p className="text-xs text-gray-400 pl-1">
                Whitelabel embedding for external websites, blogs, and mobile applications with zero restrictions or payment barriers.
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 bg-neutral-900 hover:bg-neutral-800 border border-white/10 rounded-2xl text-gray-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Configuration Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Embed Mode Selection */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                Choose Content View
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: "full", label: "Full Cinema Hub", icon: Globe, desc: "Movies, TV, Cartoons, Anime & Music" },
                  { id: "tv", label: "Arena TV Only", icon: Tv, desc: "24/7 Live Broadcast Channels" },
                  { id: "theater", label: "Theater Mode", icon: Film, desc: "Streamlined Video Player" },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = embedType === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setEmbedType(item.id as any)}
                      className={`p-3 rounded-2xl border text-left transition-all flex items-start space-x-3 cursor-pointer ${
                        isSelected
                          ? "bg-amber-500/15 border-amber-500 text-amber-300 shadow-md"
                          : "bg-neutral-900/60 border-white/5 text-gray-400 hover:text-white hover:bg-neutral-900"
                      }`}
                    >
                      <Icon className={`w-4 h-4 mt-0.5 ${isSelected ? "text-amber-400" : "text-gray-500"}`} />
                      <div>
                        <div className="text-xs font-bold">{item.label}</div>
                        <div className="text-[10px] opacity-70">{item.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Dimensions */}
            <div className="space-y-3 bg-neutral-900/40 border border-white/5 p-4 rounded-2xl">
              <label className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                iFrame Dimensions & Rules
              </label>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-gray-400 text-[10px] font-mono">Width</span>
                  <input
                    type="text"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    className="w-full mt-1 bg-neutral-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] font-mono">Height</span>
                  <input
                    type="text"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full mt-1 bg-neutral-950 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <label className="flex items-center space-x-2 pt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={allowFullscreen}
                    onChange={(e) => setAllowFullscreen(e.target.checked)}
                    className="rounded bg-neutral-900 border-white/20 text-amber-500 focus:ring-0"
                  />
                  <span className="text-xs text-gray-300">Allow Fullscreen Mode</span>
                </label>
              </div>
            </div>

            {/* Live Share Link & Direct Access */}
            <div className="space-y-3 bg-neutral-900/40 border border-white/5 p-4 rounded-2xl flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Whitelabel Ready</span>
                </div>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  Includes CORS permissions, cross-domain iframe access, and multi-server bypass routing automatically.
                </p>
              </div>
              <a
                href={targetUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Test Direct Embed Link ↗</span>
              </a>
            </div>
          </div>

          {/* Code Output Tabs & Snippet Box */}
          <div className="space-y-3 relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {[
                  { id: "iframe", label: "HTML iFrame" },
                  { id: "widget", label: "JS Widget" },
                  { id: "wordpress", label: "WordPress Shortcode" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-amber-500 text-black shadow-md"
                        : "bg-neutral-900 text-gray-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                onClick={handleCopy}
                className="bg-amber-500 hover:bg-amber-400 text-black text-xs font-black px-4 py-2 rounded-xl flex items-center space-x-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            {/* Code Block Display */}
            <div className="relative bg-black border border-white/10 rounded-2xl p-4 font-mono text-xs text-amber-300 overflow-x-auto max-h-48 select-all">
              <pre className="whitespace-pre-wrap break-all leading-relaxed">
                {getActiveCode()}
              </pre>
            </div>
          </div>

          {/* Quick Preview Header */}
          <div className="border-t border-white/10 pt-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-gray-400 flex items-center space-x-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>Embedded iFrame Live Preview</span>
              </span>
              <span className="text-[10px] text-amber-500 font-mono">Rendered Scale 100%</span>
            </div>
            <div className="w-full h-44 rounded-2xl overflow-hidden border border-white/10 bg-black relative shadow-inner">
              <iframe
                src={targetUrl}
                title="Embed Preview"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
