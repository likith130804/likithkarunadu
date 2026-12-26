import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  MapPin,
  MinusCircle,
  Mountain,
  Star,
  Users,
  X
} from 'lucide-react';
import { formatBatchDate, formatINR } from '../data/karnatakaData';

export default function PackageDetailModal({ pkg, onClose, onBook }) {
  const [selectedDate, setSelectedDate] = useState(pkg?.nextBatches?.[0] || '');

  useEffect(() => {
    if (pkg) {
      setSelectedDate(pkg.nextBatches?.[0] || '');
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [pkg]);

  if (!pkg) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-950/70 p-0 sm:p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[2rem] sm:rounded-[2rem] bg-white shadow-2xl"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#0F1E36] shadow-lg transition hover:bg-[#C4EE2C]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto">
          {/* Hero Header */}
          <div className="relative h-60 sm:h-72 w-full">
            <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E36]/90 via-[#0F1E36]/25 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#C4EE2C] px-3 py-1 text-[11px] font-bold text-[#0F1E36]">
                  {pkg.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold backdrop-blur-md">
                  <Star className="h-3.5 w-3.5 fill-[#C4EE2C] text-[#C4EE2C]" />
                  {pkg.rating} ({pkg.reviewsCount} reviews)
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{pkg.title}</h2>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-white/85">
                <MapPin className="h-4 w-4 text-[#C4EE2C]" />
                {pkg.location} &bull; {pkg.region}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {/* Quick Meta Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-[#EFF9D3] p-3.5">
                <Clock className="h-4 w-4 text-[#0F1E36]" />
                <p className="mt-1.5 text-[11px] text-slate-600">Duration</p>
                <p className="text-sm font-bold text-[#0F1E36]">{pkg.duration}</p>
              </div>
              <div className="rounded-2xl bg-[#FBE1D4] p-3.5">
                <Mountain className="h-4 w-4 text-[#0F1E36]" />
                <p className="mt-1.5 text-[11px] text-slate-600">Difficulty</p>
                <p className="text-sm font-bold text-[#0F1E36]">{pkg.difficulty}</p>
              </div>
              <div className="rounded-2xl bg-[#E3EBFE] p-3.5">
                <Users className="h-4 w-4 text-[#0F1E36]" />
                <p className="mt-1.5 text-[11px] text-slate-600">Group Size</p>
                <p className="text-sm font-bold text-[#0F1E36]">{pkg.groupSize}</p>
              </div>
              <div className="rounded-2xl bg-[#FBE0F0] p-3.5">
                <Calendar className="h-4 w-4 text-[#0F1E36]" />
                <p className="mt-1.5 text-[11px] text-slate-600">Best Season</p>
                <p className="text-sm font-bold text-[#0F1E36]">{pkg.bestSeason}</p>
              </div>
            </div>

            {/* Summary & Highlights */}
            <div>
              <h3 className="text-lg font-bold text-[#0F1E36]">Overview</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{pkg.summary}</p>
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {pkg.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs font-medium text-[#0F1E36]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Batches */}
            <div>
              <h3 className="text-lg font-bold text-[#0F1E36]">Select Upcoming Batch Date</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {pkg.nextBatches.map((iso) => (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => setSelectedDate(iso)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                      selectedDate === iso
                        ? 'bg-[#0F1E36] text-[#C4EE2C] shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-[#EFF9D3]'
                    }`}
                  >
                    {formatBatchDate(iso)}
                  </button>
                ))}
              </div>
            </div>

            {/* Itinerary Timeline */}
            <div>
              <h3 className="text-lg font-bold text-[#0F1E36]">Day-by-Day Itinerary</h3>
              <div className="mt-4 space-y-4 border-l-2 border-[#C4EE2C] pl-5">
                {pkg.itinerary.map((step) => (
                  <div key={step.day} className="relative">
                    <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-[#0F1E36] ring-4 ring-[#EFF9D3]" />
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                      {step.day}
                    </p>
                    <h4 className="text-sm font-bold text-[#0F1E36] sm:text-base">{step.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {step.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions / Exclusions */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-5">
                <h4 className="text-sm font-bold text-[#0F1E36]">What&apos;s Included</h4>
                <ul className="mt-3 space-y-2 text-xs text-slate-700">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-rose-100 bg-rose-50/40 p-5">
                <h4 className="text-sm font-bold text-[#0F1E36]">Not Included</h4>
                <ul className="mt-3 space-y-2 text-xs text-slate-700">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2">
                      <MinusCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Reviews */}
            <div>
              <h3 className="text-lg font-bold text-[#0F1E36]">Recent Traveler Reviews</h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {pkg.reviews.map((r) => (
                  <div key={r.name} className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#0F1E36]">{r.name}</p>
                        <p className="text-[11px] text-slate-500">{r.city} &bull; {r.date}</p>
                      </div>
                      <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#0F1E36]">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {r.rating}.0
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600">&ldquo;{r.comment}&rdquo;</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Booking Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-white px-6 py-4">
          <div>
            <p className="text-[11px] text-slate-500">
              Starting price <span className="line-through ml-1">{formatINR(pkg.originalPrice)}</span>
            </p>
            <p className="text-2xl font-extrabold text-[#0F1E36] leading-tight">
              {formatINR(pkg.price)}
              <span className="text-xs font-medium text-slate-500"> / person</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBook(pkg.id, selectedDate)}
            className="rounded-full bg-[#C4EE2C] px-7 py-3 text-sm font-bold text-[#0F1E36] shadow-md transition hover:bg-[#b5df1e]"
          >
            Book This Package
          </button>
        </div>
      </div>
    </div>
  );
}
