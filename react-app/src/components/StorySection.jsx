import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { STORY_STATS } from '../data/karnatakaData';

export default function StorySection() {
  return (
    <section id="story" className="relative bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
              Our Story
            </span>

            <h2 className="mt-6 text-3xl font-semibold leading-[1.18] tracking-tight text-[#0F1E36] sm:text-4xl lg:text-[2.65rem]">
              At Karunadu Travel, we believe travel is more than visiting new places.{' '}
              <span className="text-slate-400">
                It&apos;s about the heritage, the mist-clad trails, and the moments that stay with
                you forever.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Born in Bengaluru and rooted across Malnad, Kodagu, and Vijayanagara, we design
              hassle-free group batches and private Karnataka escapes exclusively crafted for
              Indian families, solo explorers, couples, and trekking clubs.
            </p>

            <div className="mt-8 flex items-center">
              <a href="#why-us" className="group inline-flex items-center gap-1.5">
                <span className="rounded-full bg-[#C4EE2C] px-6 py-3 text-sm font-bold text-[#0F1E36] transition-colors group-hover:bg-[#b5df1e]">
                  Discover Our Story
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowDownRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Collage with Pastel Stat Tiles (Matches Reference Layout) */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              {/* Main Coorg Portrait */}
              <div className="ml-auto w-[72%] overflow-hidden rounded-[2rem] shadow-card">
                <img
                  src="/images/coorg-story.jpg"
                  alt="Traveler overlooking misty Coorg Western Ghats hills"
                  className="aspect-square w-full object-cover"
                />
              </div>

              {/* Pastel Stat Grid Overlapping Bottom-Left */}
              <div className="relative z-10 -mt-16 sm:-mt-24 grid grid-cols-2 gap-3 sm:gap-4 pr-8 sm:pr-16">
                {STORY_STATS.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`${stat.bg} ${stat.text} rounded-3xl p-5 sm:p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1 ${
                      idx === 1 ? 'sm:-mt-6' : idx === 3 ? 'sm:-mt-6' : ''
                    }`}
                  >
                    <div className="text-3xl font-bold tracking-tight sm:text-4xl">
                      {stat.value}
                    </div>
                    <div className="mt-1.5 text-xs font-medium text-slate-700 sm:text-sm">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
