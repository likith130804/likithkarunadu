import React, { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Star
} from 'lucide-react';
import { BRAND, HERO_SPOTLIGHTS } from '../data/karnatakaData';

const AVATARS = [
  { initials: 'RK', bg: 'bg-amber-200 text-amber-950' },
  { initials: 'MI', bg: 'bg-emerald-200 text-emerald-950' },
  { initials: 'AN', bg: 'bg-sky-200 text-sky-950' }
];

export default function Hero({ onOpenPackage }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_SPOTLIGHTS[activeIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SPOTLIGHTS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SPOTLIGHTS.length) % HERO_SPOTLIGHTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SPOTLIGHTS.length);
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0F1E36] text-white flex flex-col justify-between pt-20 pb-10 lg:pb-12"
    >
      {/* Full-bleed Dynamic Background */}
      <div className="absolute inset-0">
        {HERO_SPOTLIGHTS.map((item, idx) => (
          <img
            key={item.packageId}
            src={item.image}
            alt={item.title}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-out ${
              idx === activeIndex ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
            }`}
          />
        ))}
        {/* Atmospheric editorial gradients matching reference depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b2342]/65 via-[#0b2342]/30 to-[#071222]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071222]/60 via-transparent to-[#071222]/40" />
      </div>

      {/* Giant Watermark Brand Text */}
      <div
        aria-hidden="true"
        className="relative z-10 mx-auto w-full max-w-[1440px] px-2 pt-2 sm:pt-4 text-center overflow-hidden"
      >
        <div className="hero-watermark font-extrabold uppercase tracking-tight text-white/20 select-none">
          {BRAND.watermark}
        </div>
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-20 mx-auto -mt-8 sm:-mt-14 lg:-mt-20 grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
        {/* Left Headline Column */}
        <div className="lg:col-span-4 text-center lg:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white/95 ring-1 ring-white/25 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#C4EE2C]" />
            <span>Curated Karnataka Journeys</span>
          </div>
          <h1 className="text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl xl:text-[3.7rem] drop-shadow-sm">
            Travel Beyond the Expected.
          </h1>
          <p className="mx-auto lg:mx-0 mt-4 max-w-md text-sm sm:text-base text-white/85 lg:hidden">
            {current.caption}
          </p>
          <div className="mt-7 flex items-center justify-center lg:justify-start">
            <a href="#packages" className="group inline-flex items-center gap-1.5">
              <span className="rounded-full bg-[#C4EE2C] px-6 py-3.5 text-sm font-bold text-[#0F1E36] shadow-lg transition-all group-hover:bg-[#b5df1e]">
                Explore Journeys
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0F1E36] shadow-lg transition-transform duration-300 group-hover:rotate-45">
                <ArrowDownRight className="h-5 w-5" />
              </span>
            </a>
          </div>
        </div>

        {/* Center Framed Spotlight Window (Reference Hero Signature) */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <div className="relative w-full max-w-[300px] sm:max-w-[320px]">
            <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border-[3px] border-white/90 shadow-deck bg-slate-900">
              <img
                src={current.image}
                alt={current.title}
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

              {/* Rating + Location Overlays */}
              <div className="absolute bottom-[106px] left-4 right-4 flex items-center justify-between text-xs font-semibold text-white">
                <span className="inline-flex items-center gap-1 rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-md">
                  <Star className="h-3.5 w-3.5 fill-[#C4EE2C] text-[#C4EE2C]" />
                  {current.rating}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-md truncate max-w-[175px]">
                  <MapPin className="h-3.5 w-3.5 text-[#C4EE2C] shrink-0" />
                  <span className="truncate">{current.location}</span>
                </span>
              </div>

              {/* White Inset Card */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-2xl bg-white p-3.5 text-[#0F1E36] shadow-xl">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Featured Route
                  </p>
                  <p className="truncate text-sm font-bold leading-tight mt-0.5 sm:text-[15px]">
                    {current.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPackage(current.packageId)}
                  aria-label={`Open ${current.title}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C4EE2C] text-[#0F1E36] transition-all hover:bg-[#b5df1e] hover:scale-105"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Subtle Controls */}
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous destination"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition hover:bg-white/30"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-1.5">
                {HERO_SPOTLIGHTS.map((item, idx) => (
                  <button
                    key={item.packageId}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${item.shortName}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex ? 'w-7 bg-[#C4EE2C]' : 'w-2 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next destination"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition hover:bg-white/30"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <p className="hidden lg:block mt-4 max-w-xs text-center text-xs leading-relaxed text-white/85">
            {current.caption}
          </p>
        </div>

        {/* Right Frosted Rating Card */}
        <div className="lg:col-span-4 flex justify-center lg:justify-end lg:self-end lg:pb-12">
          <div className="w-full max-w-[290px] rounded-3xl border border-white/25 bg-white/15 p-5 text-white shadow-glass backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {AVATARS.map((av) => (
                  <span
                    key={av.initials}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold shadow-sm ${av.bg}`}
                  >
                    {av.initials}
                  </span>
                ))}
              </div>
              <div className="text-3xl font-extrabold tracking-tight leading-none">
                4.9<span className="text-lg font-semibold text-white/75">/5</span>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-white/90">
              Trusted by <strong className="font-bold text-white">12,400+ Indian travelers</strong>{' '}
              exploring Hampi, Kumaraparvatha, Mysuru, Coorg &amp; Kabini with seamless stays.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
