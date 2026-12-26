import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  Users
} from 'lucide-react';
import { CATEGORIES, TOUR_PACKAGES, formatINR } from '../data/karnatakaData';

export default function PackageCatalog({ onOpenPackage, onBookPackage }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [durationFilter, setDurationFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = TOUR_PACKAGES.filter((pkg) => {
      const matchCategory = category === 'All' || pkg.category === category;
      const matchDuration =
        durationFilter === 'all' ||
        (durationFilter === 'weekend' && pkg.days <= 2) ||
        (durationFilter === 'long' && pkg.days === 3) ||
        (durationFilter === 'grand' && pkg.days >= 4);
      const matchQuery =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.location.toLowerCase().includes(q) ||
        pkg.region.toLowerCase().includes(q) ||
        pkg.category.toLowerCase().includes(q) ||
        pkg.summary.toLowerCase().includes(q);
      return matchCategory && matchDuration && matchQuery;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [query, category, durationFilter, sortBy]);

  return (
    <section id="packages" className="relative bg-slate-50/80 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700">
              All Tour Packages
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-4xl">
              Book Your Karnataka Escape
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
              Pick from weekend treks, UNESCO heritage walks, royal palace trails, and luxury
              wildlife safaris. Send an inquiry in seconds with transparent INR pricing.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF9D3] px-4 py-2 text-xs font-bold text-[#0F1E36]">
            <span>Use code</span>
            <code className="rounded-md bg-white px-2 py-0.5 text-[#0F1E36] shadow-sm">
              KARUNADU10
            </code>
            <span>for 10% off</span>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mt-8 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Hampi, Kumaraparvatha, Mysuru, Coorg..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-[#0F1E36] outline-none transition focus:border-[#0F1E36] focus:bg-white"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-[#0F1E36] outline-none transition focus:border-[#0F1E36] focus:bg-white"
              >
                <option value="all">All Durations</option>
                <option value="weekend">Weekend (2 Days)</option>
                <option value="long">Long Weekend (3 Days)</option>
                <option value="grand">Grand Loop (4+ Days)</option>
              </select>
            </div>

            <div className="md:col-span-4 flex items-center gap-2">
              <div className="relative flex-1">
                <SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-medium text-[#0F1E36] outline-none transition focus:border-[#0F1E36] focus:bg-white"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
              {(query || category !== 'All' || durationFilter !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('All');
                    setDurationFilter('all');
                    setSortBy('featured');
                  }}
                  className="shrink-0 rounded-2xl bg-slate-100 px-3.5 py-3 text-xs font-bold text-slate-600 hover:bg-slate-200"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-[#C4EE2C] text-[#0F1E36]'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Package Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-lg font-bold text-[#0F1E36]">No matching tours found</p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing a filter or searching for Hampi, Kumaraparvatha, Mysuru, or Kabini.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setDurationFilter('all');
              }}
              className="mt-5 rounded-full bg-[#0F1E36] px-6 py-2.5 text-xs font-bold text-white"
            >
              Show All Packages
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((pkg) => (
              <article
                key={pkg.id}
                className="group flex flex-col overflow-hidden rounded-[2rem] bg-white border border-slate-100 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-deck"
              >
                <div
                  onClick={() => onOpenPackage(pkg.id)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden"
                >
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
                  <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0F1E36] shadow-sm">
                    {pkg.badge}
                  </span>
                  <span className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-md">
                    <Star className="h-3.5 w-3.5 fill-[#C4EE2C] text-[#C4EE2C]" />
                    {pkg.rating}
                    <span className="font-normal text-white/75">({pkg.reviewsCount})</span>
                  </span>
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-semibold text-white">
                    <span className="inline-flex items-center gap-1 truncate">
                      <MapPin className="h-3.5 w-3.5 text-[#C4EE2C] shrink-0" />
                      <span className="truncate">{pkg.location}</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    <span>{pkg.category}</span>
                    <span>{pkg.difficulty}</span>
                  </div>
                  <h3
                    onClick={() => onOpenPackage(pkg.id)}
                    className="mt-2 cursor-pointer text-lg font-bold leading-snug text-[#0F1E36] transition group-hover:text-emerald-800"
                  >
                    {pkg.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {pkg.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium text-slate-600">
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1">
                      <Clock className="h-3 w-3 text-[#0F1E36]" />
                      {pkg.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1">
                      <Users className="h-3 w-3 text-[#0F1E36]" />
                      {pkg.groupSize}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1">
                      <Calendar className="h-3 w-3 text-[#0F1E36]" />
                      {pkg.bestSeason}
                    </span>
                  </div>

                  <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-100">
                    <div>
                      <span className="text-[11px] text-slate-400 line-through">
                        {formatINR(pkg.originalPrice)}
                      </span>
                      <div className="text-xl font-extrabold text-[#0F1E36] leading-tight">
                        {formatINR(pkg.price)}
                        <span className="text-xs font-medium text-slate-500"> / person</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenPackage(pkg.id)}
                        aria-label="Details"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#0F1E36] transition hover:bg-slate-100"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onBookPackage(pkg.id)}
                        className="rounded-full bg-[#C4EE2C] px-4 py-2.5 text-xs font-bold text-[#0F1E36] transition hover:bg-[#b5df1e]"
                      >
                        Reserve
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
