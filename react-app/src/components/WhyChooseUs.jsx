import React from 'react';
import { Compass, Hotel, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/karnatakaData';

const ICONS = {
  compass: Compass,
  hotel: Hotel,
  shield: ShieldCheck,
  sliders: SlidersHorizontal
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Title + Tilted Photo */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center gap-8">
            <div className="max-w-xs shrink-0">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
                Why Choose Us
              </span>
              <h2 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-[#0F1E36] sm:text-4xl">
                Excellence in Every Detail.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Every stay, route timing, forest permit, and local meal is pre-verified by our
                on-ground Karnataka captains.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[270px] -rotate-2 transition-transform duration-500 hover:rotate-0">
              <div className="overflow-hidden rounded-[2rem] border-4 border-white shadow-deck">
                <img
                  src="/images/jog-falls.jpg"
                  alt="Jog Falls Malnad rainforest"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-3 -left-3 rounded-2xl bg-[#0F1E36] px-4 py-2.5 text-xs font-bold text-white shadow-lg">
                100% Local Team
              </div>
            </div>
          </div>

          {/* Right Stacked Pastel Feature Cards */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = ICONS[item.icon] || Compass;
              return (
                <div
                  key={item.title}
                  className={`${item.bg} flex items-start gap-4 rounded-3xl p-5 sm:p-6 transition-transform duration-300 hover:-translate-x-1`}
                >
                  <span
                    className={`${item.iconBg} flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-[#0F1E36] shadow-sm`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0F1E36] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
