import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, Briefcase, DollarSign, Globe, CheckCircle2, 
  ExternalLink, FileText, ShieldCheck, Mail, Sparkles, 
  Layers, Database, Smartphone, Download, ArrowRight,
  TrendingUp, Award, Building2, HelpCircle, Copy, Check
} from "lucide-react";
import { safeCopyText, getAppOrigin } from "../lib/safeWeb";

interface AppAcquisitionModalProps {
  isOpen: boolean;
  onClose: () => void;
  ownerEmail?: string;
}

export default function AppAcquisitionModal({
  isOpen,
  onClose,
  ownerEmail = "mutinditechnologies@gmail.com"
}: AppAcquisitionModalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "marketplaces" | "valuation" | "handover" | "deck" | "contact">("overview");
  
  // Valuation Calculator State
  const [monthlyUsers, setMonthlyUsers] = useState<number>(5000);
  const [monetizationModel, setMonetizationModel] = useState<"ads" | "subscription" | "hybrid" | "turnkey_asset">("turnkey_asset");
  const [monthlyRevenue, setMonthlyRevenue] = useState<number>(850);
  
  // Contact & Offer Form State
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [offerAmount, setOfferAmount] = useState("$6,500");
  const [buyerMessage, setBuyerMessage] = useState("Hi, I am interested in acquiring Movie Arena (full IP, source code, and assets). Please share transfer terms and escrow details.");
  const [copiedLink, setCopiedLink] = useState(false);
  const [offerSent, setOfferSent] = useState(false);

  if (!isOpen) return null;

  // Valuation Calculation
  const calculateValuation = () => {
    if (monetizationModel === "turnkey_asset") {
      // Base IP & Architecture value of 9-server failover, ESPN scraper, Wildlife hub, PWA, Firebase auth
      return {
        low: 4500,
        expected: 8500,
        high: 15000,
        explanation: "Based on turnkey IP, 9-server CDN infrastructure, Football API scraper, and full-stack PWA architecture."
      };
    }
    const annualRev = monthlyRevenue * 12;
    const multiple = monetizationModel === "subscription" ? 3.8 : monetizationModel === "hybrid" ? 3.2 : 2.5;
    const expected = Math.round(Math.max(4500, annualRev * multiple));
    return {
      low: Math.round(expected * 0.75),
      expected: expected,
      high: Math.round(expected * 1.4),
      explanation: `Based on a ${multiple}x annual revenue multiple (${monetizationModel.toUpperCase()} model) + core technology assets.`
    };
  };

  const valuation = calculateValuation();

  const handleCopyPitchDeck = async () => {
    const text = `MOVIE ARENA - STREAMING APP FOR SALE
--------------------------------------------------
Owner Contact: ${ownerEmail}
Platform: Full-Stack React 19 + TypeScript + Express + Firebase
Live URL: ${getAppOrigin()}

KEY ASSETS INCLUDED:
1. 9 High-Resilience Streaming Video Servers with auto-failover
2. Live Stadium Football Center with real-time ESPN scraper & stats
3. 4K Wildlife & Nature Documentary Sanctuary
4. PWA 100% installable with custom app icons on Android / iOS / Desktop
5. Popcorn AI real-time translation & subtitles
6. Firebase Auth & Firestore multi-role sync
7. AdShield video player protection

Asking Price: $6,500 - $12,000 USD (Negotiable / Escrow.com protected)`;

    const ok = await safeCopyText(text);
    if (ok) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleSendOfferEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Acquisition Offer for Movie Arena - ${buyerName || "Prospective Buyer"} (${offerAmount})`);
    const body = encodeURIComponent(
      `Hello,\n\nI am contacting you regarding the acquisition / purchase of Movie Arena.\n\n` +
      `Buyer Name: ${buyerName}\n` +
      `Buyer Email: ${buyerEmail}\n` +
      `Proposed Purchase Offer: ${offerAmount}\n` +
      `Message:\n${buyerMessage}\n\n` +
      `Sent via Movie Arena Commercial Asset Portal.`
    );
    const mailtoHref = `mailto:${ownerEmail}?subject=${subject}&body=${body}`;
    const anchor = document.createElement("a");
    anchor.href = mailtoHref;
    anchor.rel = "noopener noreferrer";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setOfferSent(true);
  };

  return (
    <div className="fixed inset-0 z-[99999] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 select-none overflow-y-auto overscroll-contain">
      <motion.div 
        initial={{ scale: 0.94, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 15 }}
        className="bg-neutral-950 border border-amber-500/30 w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[92dvh] my-auto overflow-hidden relative"
      >
        {/* Top Header Bar */}
        <div className="bg-gradient-to-r from-amber-950/50 via-neutral-950 to-neutral-950 p-4 sm:p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-black border border-amber-500/40 p-1 flex items-center justify-center shadow-lg">
              <img src="/movie_arena_icon.webp" alt="Movie Arena" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black font-display text-white uppercase tracking-tight flex items-center">
                  MOVIE<span className="text-amber-400 ml-1">ARENA</span>
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-[9px] font-mono font-bold text-amber-300 uppercase">
                  Commercial Asset Portal
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Turnkey Sale, Valuation &amp; Ownership Transfer Kit • Owner: <span className="text-amber-400 font-mono">{ownerEmail}</span>
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 px-4 sm:px-6 pt-3 border-b border-white/5 overflow-x-auto bg-neutral-950/80">
          {[
            { id: "overview", label: "Overview & Features", icon: Sparkles },
            { id: "marketplaces", label: "Where to Sell", icon: Globe },
            { id: "valuation", label: "Valuation Calculator", icon: DollarSign },
            { id: "handover", label: "Transfer Checklist", icon: CheckCircle2 },
            { id: "deck", label: "Pitch Deck Summary", icon: FileText },
            { id: "contact", label: "Make an Offer / Contact", icon: Mail },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-2.5 text-xs font-bold font-sans transition-all flex items-center space-x-2 border-b-2 shrink-0 cursor-pointer ${
                  isActive 
                    ? "border-amber-400 text-amber-300 bg-amber-500/10 rounded-t-lg" 
                    : "border-transparent text-zinc-400 hover:text-white hover:bg-white/5 rounded-t-lg"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-amber-400" : "text-zinc-500"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 text-left">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Asset Teaser Banner */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-950/40 via-neutral-900 to-black border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-extrabold flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    Turnkey Digital Entertainment Asset
                  </span>
                  <h4 className="text-xl font-black text-white font-display">
                    Movie Arena: Modern Streaming, Live Sports &amp; Documentary Platform
                  </h4>
                  <p className="text-xs text-zinc-300 max-w-xl leading-relaxed">
                    A complete, production-ready streaming application built on React 19, TypeScript, and Tailwind CSS with 9 resilient multi-CDN video stream providers, real-time football scores, and full PWA offline installability.
                  </p>
                </div>
                <div className="shrink-0 flex flex-col items-center sm:items-end gap-2 w-full sm:w-auto">
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-400 font-mono block">Estimated Asset Value</span>
                    <span className="text-2xl font-black text-amber-400 font-mono">$6,500 - $15,000+</span>
                  </div>
                  <button
                    onClick={() => setActiveTab("contact")}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                  >
                    Inquire / Buy Now
                  </button>
                </div>
              </div>

              {/* Core Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div className="p-3.5 rounded-xl bg-neutral-900/70 border border-white/5 space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h5 className="text-xs font-bold text-white uppercase font-sans">9 Resilient Video Nodes</h5>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Integrated with VidLink PRO, VidSrc Fast, AutoEmbed, VidFast 4K, 2Embed VIP, and AdShield. Zero-downtime automatic failover.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-900/70 border border-white/5 space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <h5 className="text-xs font-bold text-white uppercase font-sans">Live Football Stadium Hub</h5>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Real-time match scraping API syncing ESPN scores, live minutes, lineups, and fixtures for Premier League, Champions League, and AFCON.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-neutral-900/70 border border-white/5 space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <h5 className="text-xs font-bold text-white uppercase font-sans">100% PWA Native App</h5>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    Installs directly to mobile home screens and desktop as a standalone app with custom branding, offline service workers, and maskable icons.
                  </p>
                </div>
              </div>

              {/* Quick Transfer Highlights */}
              <div className="p-4 rounded-xl bg-neutral-900/40 border border-white/5 space-y-3">
                <h5 className="text-xs font-bold text-zinc-300 uppercase tracking-wider font-mono">What the Buyer Receives Upon Purchase:</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-zinc-300">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Complete pristine source code repository (React 19 + TypeScript)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Full Firebase Firestore database &amp; Auth account transfer</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Complete PWA icon suite (512x512, 192x192, apple-touch-icon)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Wildlife Documentary &amp; Nature Sanctuary content hub</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Popcorn AI multi-language subtitle translation engine</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Free 14-day technical handover &amp; onboarding support</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MARKETPLACES */}
          {activeTab === "marketplaces" && (
            <div className="space-y-4">
              <div className="text-xs text-zinc-300 leading-relaxed">
                Here are the top, verified platforms where you can list and sell <strong>Movie Arena</strong> to accredited buyers, entrepreneurs, and tech investors:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* 1. Acquire.com */}
                <div className="p-4 rounded-xl bg-neutral-900/80 border border-white/10 hover:border-amber-400/40 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-white">1. Acquire.com (MicroAcquire)</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Top Choice ⭐</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    The #1 global acquisition marketplace for tech startups, micro-SaaS, and web apps. Serious tech buyers with verified funds.
                  </p>
                  <div className="text-[11px] text-zinc-400 font-mono">
                    • <strong>Best for:</strong> Clean IP and tech-focused buyers<br />
                    • <strong>Typical Price Range:</strong> $5,000 – $25,000+<br />
                    • <strong>Commission:</strong> Free or 4% on closing
                  </div>
                  <a
                    href="https://acquire.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs text-amber-400 hover:text-amber-300 font-bold underline pt-1"
                  >
                    <span>Visit Acquire.com</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* 2. Flippa.com */}
                <div className="p-4 rounded-xl bg-neutral-900/80 border border-white/10 hover:border-amber-400/40 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-white">2. Flippa.com</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">High Traffic</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    The highest-volume public marketplace for turnkey websites, entertainment apps, and online media businesses.
                  </p>
                  <div className="text-[11px] text-zinc-400 font-mono">
                    • <strong>Category:</strong> Entertainment / Streaming / Web Apps<br />
                    • <strong>Auction or Fixed Price:</strong> Set $6,500 reserve<br />
                    • <strong>Protection:</strong> Integrated Flippa Escrow
                  </div>
                  <a
                    href="https://flippa.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs text-amber-400 hover:text-amber-300 font-bold underline pt-1"
                  >
                    <span>Visit Flippa.com</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* 3. CodeCanyon / Envato Market */}
                <div className="p-4 rounded-xl bg-neutral-900/80 border border-white/10 hover:border-amber-400/40 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-white">3. CodeCanyon (License Model)</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">Recurring Sales</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Instead of selling the app just once, sell commercial developer licenses repeatedly! Charge $49 - $99 per license, earning $1,000s monthly.
                  </p>
                  <div className="text-[11px] text-zinc-400 font-mono">
                    • <strong>Category:</strong> PHP &amp; JavaScript Scripts / Video Streaming<br />
                    • <strong>Extended License:</strong> $299 - $599 per agency
                  </div>
                  <a
                    href="https://codecanyon.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs text-amber-400 hover:text-amber-300 font-bold underline pt-1"
                  >
                    <span>Visit CodeCanyon</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* 4. Private Direct Sale & Escrow.com */}
                <div className="p-4 rounded-xl bg-neutral-900/80 border border-white/10 hover:border-amber-400/40 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-white">4. Private Sale via Escrow.com</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">100% Safe</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    When negotiating directly with a private buyer, always use Escrow.com. The buyer deposits funds into neutral escrow; you transfer code; funds are released.
                  </p>
                  <div className="text-[11px] text-zinc-400 font-mono">
                    • <strong>Rule:</strong> Never transfer code before escrow is funded!<br />
                    • <strong>Fee:</strong> Buyer &amp; seller split ~3% escrow fee
                  </div>
                  <a
                    href="https://escrow.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs text-amber-400 hover:text-amber-300 font-bold underline pt-1"
                  >
                    <span>Visit Escrow.com</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: VALUATION CALCULATOR */}
          {activeTab === "valuation" && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-neutral-900 border border-white/5 space-y-4">
                <h4 className="text-sm font-bold text-white uppercase font-sans">Interactive Valuation Calculator</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Valuation Basis */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-zinc-400 font-mono">Valuation Basis:</label>
                    <select
                      value={monetizationModel}
                      onChange={(e) => setMonetizationModel(e.target.value as any)}
                      className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value="turnkey_asset">Turnkey Tech &amp; IP Asset (Ready to Launch)</option>
                      <option value="subscription">Subscription / Membership Model (3.8x ARR)</option>
                      <option value="ads">Ad-Supported &amp; Sponsorships (2.5x ARR)</option>
                      <option value="hybrid">Hybrid (Ads + VIP Subscriptions) (3.2x ARR)</option>
                    </select>
                  </div>

                  {monetizationModel !== "turnkey_asset" && (
                    <div className="space-y-1.5">
                      <label className="text-xs text-zinc-400 font-mono">Estimated Monthly Revenue ($):</label>
                      <input 
                        type="number"
                        value={monthlyRevenue}
                        onChange={(e) => setMonthlyRevenue(Math.max(0, Number(e.target.value)))}
                        className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                      />
                    </div>
                  )}
                </div>

                {/* Valuation Results Display */}
                <div className="p-5 rounded-2xl bg-black border border-amber-500/40 text-center space-y-3">
                  <span className="text-xs text-zinc-400 uppercase tracking-widest font-mono">Calculated Listing Price</span>
                  <div className="flex items-center justify-center gap-4">
                    <div>
                      <span className="text-[10px] text-zinc-500 font-mono block">Conservative</span>
                      <span className="text-lg font-bold text-zinc-300 font-mono">${valuation.low.toLocaleString()}</span>
                    </div>
                    <div className="px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40">
                      <span className="text-[10px] text-amber-400 font-mono font-bold block uppercase">Recommended Asking Price</span>
                      <span className="text-3xl font-black text-amber-400 font-mono">${valuation.expected.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-zinc-500 font-mono block">Upper Ceiling</span>
                      <span className="text-lg font-bold text-zinc-300 font-mono">${valuation.high.toLocaleString()}</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-zinc-400 max-w-lg mx-auto">
                    {valuation.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: HANDOVER CHECKLIST */}
          {activeTab === "handover" && (
            <div className="space-y-4">
              <p className="text-xs text-zinc-300 leading-relaxed">
                Follow this checklist step-by-step when transferring <strong>Movie Arena</strong> to the buyer:
              </p>

              <div className="space-y-2.5">
                {[
                  { step: "Step 1", title: "Escrow Agreement & Funding", desc: "Never send source code until Escrow.com or Flippa Escrow confirms the buyer has deposited 100% of the purchase price." },
                  { step: "Step 2", title: "Git Repository & Source Code Handover", desc: "Bundle the repository as a clean Git archive or invite the buyer's GitHub username with Admin access." },
                  { step: "Step 3", title: "Firebase Project Ownership Transfer", desc: "In Firebase Console (Project Settings > Users and permissions), add the buyer as 'Owner', then remove yourself." },
                  { step: "Step 4", title: "Domain & Hosting DNS Transfer", desc: "Transfer domain registrar auth code (EPP code) or point DNS records (A/CNAME) to the buyer's server." },
                  { step: "Step 5", title: "PWA & Branding Assets Handover", desc: "Deliver full-resolution SVG and PNG app icons, apple-touch-icon, and Web App Manifest credentials." },
                  { step: "Step 6", title: "Inspection Period & Funds Release", desc: "Buyer gets 3–5 days inspection to verify that all 9 streaming servers and sports scraper work. Buyer approves, and escrow releases payment to your bank!" }
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-neutral-900 border border-white/5 flex items-start space-x-3">
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-mono font-bold text-[10px] shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <h5 className="text-xs font-bold text-white font-sans">{item.title}</h5>
                      <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: PITCH DECK */}
          {activeTab === "deck" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-400 font-mono">Commercial Summary One-Pager:</span>
                <button
                  onClick={handleCopyPitchDeck}
                  className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? "Copied Pitch Deck!" : "Copy Pitch Deck"}</span>
                </button>
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-black border border-white/10 font-mono text-xs text-zinc-300 space-y-3 whitespace-pre-wrap leading-relaxed">
                {`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   MOVIE ARENA - COMMERCIAL ASSET TEASER & ONE-PAGER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

• Asset Name: Movie Arena (PWA Web & Mobile Platform)
• Primary Technology: React 19, TypeScript, Express, Tailwind CSS, Three.js
• Database & Auth: Firebase Firestore & Firebase Authentication
• Owner / Seller: mutinditechnologies@gmail.com

PLATFORM HIGHLIGHTS:
✓ 9 Resilient Video CDN Nodes (VidLink, VidSrc Fast, AutoEmbed, VidFast 4K, 2Embed VIP)
✓ Real-time Live Stadium Football Scraper (Premier League, LaLiga, AFCON)
✓ 4K Wildlife & Nature Sanctuary Catalog
✓ 100% PWA compliant (1-click install for Android, iOS, Windows, Smart TVs)
✓ Popcorn AI real-time translation & live synced subtitles
✓ AdShield player security with zero sandbox restriction traps
✓ Multilingual localization framework (English, Swahili, Spanish, French)

TRANSFER PACKAGE:
• 100% Intellectual Property & Source Code
• Firebase Firestore schemas, security rules, and user databases
• High-resolution branding suite & home screen PWA icon assets
• 14-day technical onboarding and deployment consultation

PROPOSED ACQUISITION VALUE:
• Asking Price: $6,500 – $12,000 USD
• Transaction Method: Escrow.com (Secured transaction)
• Contact: mutinditechnologies@gmail.com`}
              </div>
            </div>
          )}

          {/* TAB 6: CONTACT & MAKE AN OFFER */}
          {activeTab === "contact" && (
            <div className="space-y-4">
              <p className="text-xs text-zinc-300 leading-relaxed">
                Interested in purchasing <strong>Movie Arena</strong> or making an acquisition offer? Submit your details below to contact the owner directly at <span className="text-amber-400 font-mono font-bold">{ownerEmail}</span>:
              </p>

              {offerSent ? (
                <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h4 className="text-base font-bold text-white">Inquiry Initialized!</h4>
                  <p className="text-xs text-zinc-300 max-w-md mx-auto">
                    Your email client has been prepared with your offer details directed to <strong>{ownerEmail}</strong>. You can also contact directly at that email address anytime.
                  </p>
                  <button
                    onClick={() => setOfferSent(false)}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendOfferEmail} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-mono text-zinc-400">Your Full Name / Company:</label>
                      <input 
                        type="text" 
                        required
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        placeholder="e.g. John Doe / Apex Media Ltd."
                        className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400 font-sans"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-mono text-zinc-400">Your Email Address:</label>
                      <input 
                        type="email" 
                        required
                        value={buyerEmail}
                        onChange={(e) => setBuyerEmail(e.target.value)}
                        placeholder="e.g. buyer@domain.com"
                        className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400 font-sans"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-zinc-400">Proposed Purchase Offer ($ USD):</label>
                    <input 
                      type="text" 
                      required
                      value={offerAmount}
                      onChange={(e) => setOfferAmount(e.target.value)}
                      placeholder="e.g. $7,500 USD"
                      className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-xs text-amber-400 font-mono font-bold focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-zinc-400">Message / Terms Requested:</label>
                    <textarea 
                      rows={3}
                      value={buyerMessage}
                      onChange={(e) => setBuyerMessage(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400 font-sans resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 transition-all cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <Mail className="w-4 h-4 fill-black" />
                    <span>Send Acquisition Offer to Owner</span>
                  </button>
                </form>
              )}
            </div>
          )}

        </div>

        {/* Footer Bar */}
        <div className="bg-neutral-950 p-3 sm:p-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-zinc-400">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Escrow.com protected transactions recommended • 100% Clean Codebase IP</span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleCopyPitchDeck}
              className="text-amber-400 hover:underline font-mono cursor-pointer"
            >
              Copy Summary
            </button>
            <span>•</span>
            <button
              onClick={onClose}
              className="text-zinc-300 hover:text-white font-medium cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
