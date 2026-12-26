import React, { useState } from 'react';
import { ChevronDown, Quote, Star } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../data/karnatakaData';

const PASTELS = ['bg-[#EFF9D3]', 'bg-[#FBE1D4]', 'bg-[#E3EBFE]', 'bg-[#FBE0F0]'];

export default function TestimonialsAndFaq() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Testimonials */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
            Traveler Stories
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-4xl">
            Loved Across India
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Real feedback from solo trekkers, families, and weekend explorers who discovered
            Karnataka with us.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.name}
              className={`${PASTELS[idx % PASTELS.length]} flex flex-col justify-between rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-[#0F1E36]">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#0F1E36]" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-[#0F1E36]/30" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#0F1E36]/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#0F1E36]/10">
                <p className="text-sm font-bold text-[#0F1E36]">{t.name}</p>
                <p className="text-xs font-medium text-slate-700">
                  {t.city} &bull; {t.trip}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
              Questions
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Everything you need to know about reservations, Bengaluru &amp; Mysuru pickups,
              solo safety, permits, and cancellations.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#0F1E36] sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#0F1E36]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
