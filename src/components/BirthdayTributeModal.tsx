import React, { useEffect } from 'react';
import { X, Heart, Sparkles } from 'lucide-react';
import { BirthdayCake3D } from './BirthdayCake3D';
import { isTvBackKeyEvent } from '../lib/smartTv';

interface BirthdayTributeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BirthdayTributeModal: React.FC<BirthdayTributeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Back' || isTvBackKeyEvent(e)) {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[10050] flex items-center justify-center p-3 sm:p-6 bg-black/85 overflow-y-auto overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="birthday-tribute-heading"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[92vh] max-h-[92dvh] my-auto overflow-y-auto lg:overflow-hidden rounded-3xl bg-[#0e0a16] border border-sky-400/25 shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-Right Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 min-w-[40px] min-h-[40px] rounded-xl bg-[#181124] hover:bg-[#241a35] border border-white/15 text-zinc-200 hover:text-white flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          aria-label="Close birthday tribute"
          title="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Stage: Interactive Photorealistic 3D Birthday Cake & Celebration */}
        <div className="lg:col-span-7 relative min-h-[400px] lg:min-h-[600px] border-b lg:border-b-0 lg:border-r border-sky-400/15">
          <BirthdayCake3D recipientName="Alphonsa Nthenya" />
        </div>

        {/* Right Editorial Column: Heartfelt Message & Strengthening Words */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 lg:overflow-y-auto lg:max-h-[600px] flex flex-col justify-between bg-[#0e0a16]">
          <div className="space-y-6 pr-2">
            {/* Clean Unboxed Kicker */}
            <div className="flex items-center gap-2 text-xs text-sky-300/90 font-medium tracking-wide">
              <span>November 25</span>
              <span aria-hidden="true">·</span>
              <span>Special Birthday Shoutout</span>
            </div>

            {/* Hero Display Name */}
            <div className="space-y-2">
              <h2
                id="birthday-tribute-heading"
                className="text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight text-balance"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Happy Birthday,{' '}
                <span className="text-sky-300">Alphonsa Nthenya</span>
              </h2>
              <p className="text-sm text-rose-200/85 italic" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Celebrating a remarkable soul whose warmth never fades.
              </p>
            </div>

            {/* Section 1: Genuine Heartfelt Birthday Message */}
            <div className="pt-5 border-t border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-rose-300">
                <Heart className="w-3.5 h-3.5 text-rose-400" />
                <span>From the Heart</span>
              </div>
              <p className="text-[15px] leading-relaxed text-zinc-200">
                Even a few days past the 25th, celebrating you is something that never expires. Thank you for being the kind of person whose genuine warmth makes ordinary days feel lighter and hard moments easier to bear.
              </p>
              <p className="text-[15px] leading-relaxed text-zinc-300">
                Your kindness, your grace under pressure, and the quiet joy you bring to the people lucky enough to walk beside you leave a mark that words barely do justice. You deserve to feel deeply cherished—not only on your birthday, but in every chapter that follows.
              </p>
            </div>

            {/* Section 2: Strengthening Message for What Is Yet to Come */}
            <div className="pt-5 border-t border-sky-400/20 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-sky-300">
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                <span>For Everything Still Ahead</span>
              </div>
              <p className="text-[15px] leading-relaxed text-zinc-200">
                As you step further into this new year of your life, hold your head high and trust what is unfolding for you. Nothing you survived in silence was wasted—every quiet battle built the poise, wisdom, and unshakeable strength you carry right now.
              </p>
              <p className="text-[15px] leading-relaxed text-zinc-300">
                Do not shrink before big rooms or doubt the doors opening ahead of you. Every delay was protecting better timing, and the brightest seasons of peace, favor, growth, and answered prayers are still in front of you. Keep shining with courage, Alphonsa—the best is truly yet to come.
              </p>
            </div>
          </div>

          {/* Clean Footer Note */}
          <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between gap-4 text-xs text-zinc-400">
            <span>Dedicated with warmth & gratitude</span>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 text-sky-200 font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Close Celebration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
