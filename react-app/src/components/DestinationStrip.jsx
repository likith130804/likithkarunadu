import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Star } from 'lucide-react';
import { CATEGORIES, TOUR_PACKAGES } from '../data/karnatakaData';

export default function DestinationStrip({ onOpenPackage }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const railRef = useRef(null);

  const visibleCards = useMemo(() => {
    if (selectedCategory === 'All') return TOUR_PACKAGES;
    return TOUR_PACKAGES.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const scrollRail = (dir) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section id="destinations" className="relative bg-slate-50/70 py-16 sm:py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700">
              Popular Destinations
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-4xl">
              Explore Karnataka&apos;s Icons
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] transition hover:bg-[#0F1E36] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] transition hover:bg-[#0F1E36] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#0F1E36] text-white shadow-sm'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-[#EFF9D3] hover:text-[#0F1E36]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Staggered Horizontal Card Strip (Matches Reference Top-Right Panel) */}
        <div
          ref={railRef}
          className="mt-7 flex gap-5 overflow-x-auto no-scrollbar pb-6 pt-2 snap-x snap-mandatory"
        >
          {visibleCards.map((pkg, idx) => (
            <article
              key={pkg.id}
              onClick={() => onOpenPackage(pkg.id)}
              className={`group shrink-0 snap-start w-[248px] sm:w-[272px] cursor-pointer overflow-hidden rounded-3xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 ${
                idx % 2 === 1 ? 'md:mt-6' : ''
              }`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#0F1E36] backdrop-blur-sm">
                  {pkg.category}
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-semibold text-white">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-[#C4EE2C] text-[#C4EE2C]" />
                    {pkg.rating}
                  </span>
                  <span className="inline-flex items-center gap-1 truncate max-w-[155px]">
                    <MapPin className="h-3.5 w-3.5 text-[#C4EE2C] shrink-0" />
                    <span className="truncate">{pkg.shortLabel}</span>
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <h3 className="truncate text-[15px] font-bold text-[#0F1E36]">
                    {pkg.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {pkg.duration}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenPackage(pkg.id);
                  }}
                  aria-label={`View ${pkg.title}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C4EE2C] text-[#0F1E36] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#b5df1e]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
