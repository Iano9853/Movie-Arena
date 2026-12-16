import React, { useEffect, useRef, useState } from "react";
import { Play, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { handleMediaImageError } from "../lib/mediaImage";

export interface HeroCta {
  label: string;
  onClick?: () => void;
  href?: string;
}

export interface HeroSlide {
  id: string;
  brandLabel: string;
  badgeText: string;
  badgeClass: string;
  title: string;
  subtitle: string;
  meta: Array<{ text: string; tone?: "gold" | "cyan" | "red" | "slate" }>;
  imageUrl: string;
  mediaItem?: any;
  mediaType?: "movie" | "tv";
  imageFit?: "cover" | "contain-panel";
  primaryCta: HeroCta;
  secondaryCta?: HeroCta;
}

interface HeroShowcaseCarouselProps {
  slides: HeroSlide[];
  isActive: boolean;
  onPoolCycle?: () => void;
  slideBackdropSize: string;
  isDataSaver: boolean;
  isTvMode?: boolean;
}

const HeroShowcaseCarousel = React.memo(function HeroShowcaseCarousel({
  slides,
  isActive,
  onPoolCycle,
  slideBackdropSize,
  isDataSaver,
  isTvMode = false
}: HeroShowcaseCarouselProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const touchStartXRef = useRef<number | null>(null);
  const isPausedRef = useRef<boolean>(false);
  const preloadedUrlsRef = useRef<Set<string>>(new Set());
  const onPoolCycleRef = useRef(onPoolCycle);
  onPoolCycleRef.current = onPoolCycle;

  const total = Math.max(1, slides.length);
  const activeSlideIdx = ((activeIndex % total) + total) % total;
  const currentSlide = slides[activeSlideIdx];
  const nextSlide = slides[(activeSlideIdx + 1) % total];

  // Auto-advance inside this isolated component every 10s without ever triggering a full App re-render
  useEffect(() => {
    if (!isActive || total <= 1) return;
    const timer = setInterval(() => {
      if (isPausedRef.current) return;
      if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
      setActiveIndex((prev) => {
        const nextIdx = (prev + 1) % total;
        if (nextIdx === 0 && onPoolCycleRef.current) {
          setTimeout(() => onPoolCycleRef.current?.(), 0);
        }
        return nextIdx;
      });
    }, 10000);
    return () => clearInterval(timer);
  }, [isActive, total]);

  // Smoothly warm up ONLY the next slide's artwork when idle so auto-advances feel instant on mobile
  useEffect(() => {
    if (isDataSaver || isTvMode || !isActive || !nextSlide?.imageUrl) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
    if (preloadedUrlsRef.current.has(nextSlide.imageUrl)) return;

    let cancelled = false;
    const preload = () => {
      if (cancelled || preloadedUrlsRef.current.has(nextSlide.imageUrl)) return;
      const img = new Image();
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      img.src = nextSlide.imageUrl;
      preloadedUrlsRef.current.add(nextSlide.imageUrl);
      if (preloadedUrlsRef.current.size > 20) {
        const first = preloadedUrlsRef.current.values().next().value;
        if (first) preloadedUrlsRef.current.delete(first);
      }
    };

    const ric = (window as any).requestIdleCallback;
    if (typeof ric === "function") {
      const idleId = ric(preload, { timeout: 1500 });
      return () => {
        cancelled = true;
        (window as any).cancelIdleCallback?.(idleId);
      };
    }
    const preloadTimer = setTimeout(preload, 900);
    return () => {
      cancelled = true;
      clearTimeout(preloadTimer);
    };
  }, [nextSlide?.imageUrl, isDataSaver, isTvMode, isActive]);

  if (!currentSlide) return null;
  const isSideArtwork = currentSlide.imageFit === "contain-panel";

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      onMouseEnter={() => { isPausedRef.current = true; }}
      onMouseLeave={() => { isPausedRef.current = false; }}
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
        isPausedRef.current = true;
      }}
      onTouchEnd={(e) => {
        const startX = touchStartXRef.current;
        const endX = e.changedTouches[0]?.clientX ?? null;
        touchStartXRef.current = null;
        isPausedRef.current = false;
        if (startX !== null && endX !== null) {
          const delta = endX - startX;
          if (delta < -42) {
            goNext();
          } else if (delta > 42) {
            goPrev();
          }
        }
      }}
      onTouchCancel={() => {
        touchStartXRef.current = null;
        isPausedRef.current = false;
      }}
      className={`tv-hero-banner relative rounded-2xl overflow-hidden border border-white/10 bg-[#101826] shadow-xl flex flex-col justify-between select-none ${
        isTvMode ? "min-h-[200px] sm:min-h-[230px]" : "min-h-[300px] sm:min-h-[360px]"
      }`}
    >
      {/* Full-Bleed Backdrop / Watermark Mode */}
      {!isSideArtwork && currentSlide.imageUrl && (
        <>
          <img
            src={currentSlide.imageUrl}
            alt={currentSlide.title}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-70 transition-opacity duration-200"
            referrerPolicy="no-referrer"
            onError={(e) => {
              if (currentSlide.mediaItem) {
                handleMediaImageError(e, {
                  title: currentSlide.mediaItem?.title || currentSlide.mediaItem?.name || currentSlide.title,
                  mediaType: currentSlide.mediaType || "movie",
                  id: currentSlide.mediaItem?.id,
                  size: slideBackdropSize,
                  kind: "backdrop",
                  fallbackPath: currentSlide.mediaItem?.poster_path || currentSlide.mediaItem?.backdrop_path
                });
              }
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f18] via-[#0a0f18]/82 to-[#0a0f18]/25 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f18] via-transparent to-transparent pointer-events-none" />
        </>
      )}

      {/* Branded / Josephine Technologies Split Showcase Mode */}
      {isSideArtwork && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f18] via-[#101826] to-[#0a0f18] pointer-events-none" />
      )}

      {/* Quick Desktop Side Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous featured showcase"
        title="Previous card"
        className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#0a0f18]/80 hover:bg-cyan-500 hover:text-slate-950 border border-white/15 text-slate-200 items-center justify-center cursor-pointer transition-colors shadow-lg"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next featured showcase"
        title="Next card"
        className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#0a0f18]/80 hover:bg-cyan-500 hover:text-slate-950 border border-white/15 text-slate-200 items-center justify-center cursor-pointer transition-colors shadow-lg"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Main Slide Content */}
      <div
        className={`relative z-10 flex-1 flex ${
          isTvMode ? "p-4 sm:px-12 sm:py-4" : "p-5 sm:px-14 sm:py-8"
        } ${
          isSideArtwork ? "flex-col-reverse md:flex-row items-center gap-4 md:gap-6" : "items-center"
        }`}
      >
        <div className={`text-left ${isTvMode ? "space-y-2" : "space-y-3"} ${isSideArtwork ? "w-full md:w-[55%]" : "max-w-2xl"}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-block px-2.5 py-1 rounded-md font-black text-[10px] sm:text-[11px] uppercase tracking-wider ${currentSlide.badgeClass}`}
            >
              {currentSlide.badgeText}
            </span>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-300/90">
              {currentSlide.brandLabel}
            </span>
          </div>

          <h1 className={`font-display font-black uppercase tracking-tight text-white leading-[1.08] ${
            isTvMode ? "text-lg sm:text-2xl lg:text-3xl" : "text-xl sm:text-3xl lg:text-4xl"
          }`}>
            {currentSlide.title}
          </h1>

          <p className={`text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed ${isTvMode ? "line-clamp-2" : "line-clamp-3"}`}>
            {currentSlide.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono font-bold">
            {currentSlide.meta.map((m, i) => (
              <React.Fragment key={`${currentSlide.id}-m-${i}`}>
                {i > 0 && <span className="text-slate-600">·</span>}
                <span
                  className={
                    m.tone === "gold"
                      ? "text-sky-400"
                      : m.tone === "cyan"
                        ? "text-cyan-400"
                        : m.tone === "red"
                          ? "text-red-400"
                          : "text-slate-300"
                  }
                >
                  {m.text}
                </span>
              </React.Fragment>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {currentSlide.primaryCta.href ? (
              <a
                href={currentSlide.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-4 sm:px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl inline-flex items-center gap-2 transition-colors shadow-lg shadow-cyan-500/20"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span>{currentSlide.primaryCta.label}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={currentSlide.primaryCta.onClick}
                className="min-h-[42px] px-4 sm:px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl flex items-center gap-2 cursor-pointer transition-colors shadow-lg shadow-cyan-500/20"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>{currentSlide.primaryCta.label}</span>
              </button>
            )}

            {currentSlide.secondaryCta &&
              (currentSlide.secondaryCta.href ? (
                <a
                  href={currentSlide.secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-4 py-2 bg-[#0a0f18]/90 hover:bg-sky-500/15 border border-sky-400/55 text-sky-300 font-bold text-xs sm:text-sm rounded-xl inline-flex items-center gap-2 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>{currentSlide.secondaryCta.label}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={currentSlide.secondaryCta.onClick}
                  className="min-h-[42px] px-4 py-2 bg-[#0a0f18]/90 hover:bg-sky-500/15 border border-sky-400/55 text-sky-300 font-bold text-xs sm:text-sm rounded-xl flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>{currentSlide.secondaryCta.label}</span>
                </button>
              ))}
          </div>
        </div>

        {isSideArtwork && (
          <div className="w-full md:w-[45%] flex items-center justify-center">
            <div
              className={`w-full max-w-[380px] aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 shadow-xl flex items-center justify-center ${
                currentSlide.id === "slide-josephine-card-2" ? "bg-white p-1" : "bg-[#050810] p-2"
              }`}
            >
              <img
                src={currentSlide.imageUrl}
                alt={currentSlide.title}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className={`w-full h-full ${currentSlide.id.includes("josephine") ? "object-contain" : "object-contain p-4"}`}
              />
            </div>
          </div>
        )}
      </div>

      {/* Manual Slide Controls + Clickable Indicator Dots */}
      <div className="relative z-20 px-4 sm:px-8 pb-3.5 pt-1 flex items-center justify-between gap-3 bg-gradient-to-t from-[#0a0f18]/90 to-transparent">
        <div className="flex items-center gap-1.5 flex-wrap" role="tablist" aria-label="Featured showcase slides">
          {slides.map((sl, idx) => (
            <button
              key={sl.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View slide ${idx + 1}: ${sl.title}`}
              aria-selected={idx === activeSlideIdx}
              className={`h-1.5 rounded-full transition-colors cursor-pointer ${
                idx === activeSlideIdx ? "w-7 bg-cyan-400" : "w-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[10px] font-mono text-slate-400 tabular-nums hidden sm:inline">
            {activeSlideIdx + 1} / {total} · 10s
          </span>
          <button
            type="button"
            onClick={goPrev}
            className="w-8 h-8 rounded-lg bg-[#0a0f18]/85 hover:bg-cyan-500 hover:text-slate-950 border border-white/15 text-slate-200 flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Previous featured card"
            title="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            className="w-8 h-8 rounded-lg bg-[#0a0f18]/85 hover:bg-cyan-500 hover:text-slate-950 border border-white/15 text-slate-200 flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Next featured card"
            title="Next slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
});

export default HeroShowcaseCarousel;
