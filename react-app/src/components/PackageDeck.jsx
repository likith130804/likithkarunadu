import React, { useState } from 'react';
import { ArrowDownRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TOUR_PACKAGES, formatINR } from '../data/karnatakaData';

const DECK_IDS = [
  'hampi-heritage-escape',
  'mysuru-royal-weekend',
  'kumaraparvatha-summit',
  'kabini-wildlife-safari',
  'jog-falls-malnad'
];

const FLOATING_THUMBS = [
  { id: 'jog-falls-malnad', img: '/images/jog-falls.jpg', label: 'Jog Falls', pos: 'top-8 left-4 xl:left-16 w-28 h-20 -rotate-3 animate-float-slow' },
  { id: 'coorg-mist-retreat', img: '/images/coorg-story.jpg', label: 'Coorg', pos: 'bottom-16 left-2 xl:left-12 w-32 h-24 rotate-3 animate-float-alt' },
  { id: 'mysuru-royal-weekend', img: '/images/mysuru.jpg', label: 'Mysuru', pos: 'top-14 right-4 xl:right-16 w-28 h-20 rotate-3 animate-float-alt' },
  { id: 'kabini-wildlife-safari', img: '/images/kabini.jpg', label: 'Kabini', pos: 'bottom-20 right-4 xl:right-14 w-32 h-24 -rotate-3 animate-float-slow' }
];

export default function PackageDeck({ onBookPackage, onOpenPackage }) {
  const deckPackages = DECK_IDS.map((id) => TOUR_PACKAGES.find((p) => p.id === id)).filter(Boolean);
  const [activeIdx, setActiveIdx] = useState(0);

  const cycle = (dir) => {
    setActiveIdx((prev) => (prev + dir + deckPackages.length) % deckPackages.length);
  };

  return (
    <section className="relative bg-white py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
          Our Packages
        </span>
        <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-5xl">
          Travel Packages Made
          <br className="hidden sm:block" /> Extraordinary.
        </h2>

        {/* Interactive Stacked Deck Area */}
        <div className="relative mx-auto mt-14 sm:mt-16 flex min-h-[390px] sm:min-h-[430px] items-center justify-center">
          {/* Decorative Floating Thumbnails (Desktop) */}
          {FLOATING_THUMBS.map((thumb) => (
            <button
              key={thumb.id}
              type="button"
              onClick={() => {
                const found = deckPackages.findIndex((p) => p.id === thumb.id);
                if (found >= 0) setActiveIdx(found);
                else onOpenPackage(thumb.id);
              }}
              aria-label={`Preview ${thumb.label}`}
              className={`hidden lg:block absolute z-10 overflow-hidden rounded-2xl border-2 border-white shadow-card transition-transform hover:scale-110 ${thumb.pos}`}
            >
              <img src={thumb.img} alt={thumb.label} className="h-full w-full object-cover" />
            </button>
          ))}

          {/* Layered Fanned Cards */}
          <div className="relative w-full max-w-[440px] h-[330px] sm:h-[360px]">
            {deckPackages.map((pkg, idx) => {
              const offset = (idx - activeIdx + deckPackages.length) % deckPackages.length;
              // Display top 3 layered cards cleanly
              if (offset > 3) return null;

              const isFront = offset === 0;
              const translateY = -offset * 28;
              const scale = 1 - offset * 0.065;
              const zIndex = 40 - offset * 10;
              const opacity = 1 - offset * 0.14;
              const rotate = offset === 0 ? 0 : offset % 2 === 1 ? -1.5 : 1.5;

              return (
                <div
                  key={pkg.id}
                  onClick={() => {
                    if (!isFront) setActiveIdx(idx);
                    else onOpenPackage(pkg.id);
                  }}
                  style={{
                    transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
                    zIndex,
                    opacity
                  }}
                  className={`absolute inset-0 cursor-pointer overflow-hidden rounded-[2rem] bg-slate-900 shadow-deck transition-all duration-500 ease-out ${
                    isFront ? 'ring-1 ring-black/5' : 'hover:opacity-95'
                  }`}
                >
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25" />

                  {/* Top Pills */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md ring-1 ring-white/25">
                      {pkg.shortLabel}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md">
                      <Star className="h-3.5 w-3.5 fill-white" />
                    </span>
                  </div>

                  {/* Active Front Glassmorphic Bar */}
                  {isFront && (
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-slate-950/55 p-4 text-left text-white backdrop-blur-xl">
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-bold leading-snug sm:text-xl">
                          {pkg.title}
                        </h3>
                        <p className="mt-1 text-xs text-white/85 sm:text-sm">
                          <span className="font-bold text-white">{formatINR(pkg.price)}</span>{' '}
                          <span className="text-white/70">/ {pkg.days} days</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onBookPackage(pkg.id);
                        }}
                        className="shrink-0 rounded-full bg-[#C4EE2C] px-5 py-2.5 text-xs font-bold text-[#0F1E36] transition hover:bg-[#b5df1e] hover:scale-105"
                      >
                        Book Now
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Deck Controls */}
        <div className="mt-2 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => cycle(-1)}
            aria-label="Previous package"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] transition hover:bg-[#EFF9D3]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-1.5">
            {deckPackages.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-label={`Select ${p.shortLabel}`}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIdx ? 'w-7 bg-[#0F1E36]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => cycle(1)}
            aria-label="Next package"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] transition hover:bg-[#EFF9D3]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Dark Navy Secondary CTA (Matches Reference) */}
        <div className="mt-8 flex justify-center">
          <a href="#packages" className="group inline-flex items-center gap-1.5">
            <span className="rounded-full bg-[#0F1E36] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#192E50]">
              Explore All Packages
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] transition-transform duration-300 group-hover:rotate-45">
              <ArrowDownRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
