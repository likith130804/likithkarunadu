import React from 'react';
import { Compass } from 'lucide-react';
import { BRAND } from '../data/karnatakaData';

export default function Footer({ onBookNow }) {
  return (
    <footer className="relative overflow-hidden bg-[#0A1526] pt-16 pb-8 text-white">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-xl font-extrabold">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C4EE2C] text-[#0F1E36]">
                <Compass className="h-5 w-5" />
              </span>
              <span>{BRAND.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Handcrafted Karnataka tours covering Hampi, Kumaraparvatha, Mysuru, Coorg, Jog
              Falls, and Kabini — built for effortless booking by Indian travelers.
            </p>
            <button
              type="button"
              onClick={onBookNow}
              className="mt-6 rounded-full bg-[#C4EE2C] px-6 py-2.5 text-xs font-bold text-[#0F1E36] transition hover:bg-[#b5df1e]"
            >
              Reserve Your Seat Today
            </button>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/50">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li><a href="#home" className="hover:text-[#C4EE2C]">Home</a></li>
              <li><a href="#story" className="hover:text-[#C4EE2C]">Our Story</a></li>
              <li><a href="#destinations" className="hover:text-[#C4EE2C]">Destinations</a></li>
              <li><a href="#packages" className="hover:text-[#C4EE2C]">Packages</a></li>
              <li><a href="#contact" className="hover:text-[#C4EE2C]">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/50">Top Routes</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li><a href="#packages" className="hover:text-[#C4EE2C]">Hampi Heritage</a></li>
              <li><a href="#packages" className="hover:text-[#C4EE2C]">Kumaraparvatha</a></li>
              <li><a href="#packages" className="hover:text-[#C4EE2C]">Mysuru Palaces</a></li>
              <li><a href="#packages" className="hover:text-[#C4EE2C]">Coorg Estates</a></li>
              <li><a href="#packages" className="hover:text-[#C4EE2C]">Kabini Safari</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/50">Trust &amp; Support</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>KSTDC &amp; Eco-Tourism Partner</li>
              <li>Instant Inquiry &amp; Callback</li>
              <li>UPI, Cards &amp; NetBanking</li>
              <li className="text-[#C4EE2C] font-semibold">{BRAND.phone}</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 {BRAND.name} Travel &amp; Expeditions. Sample demo data for showcase.</p>
          <p>Made in Karnataka &bull; React 18 Edition</p>
        </div>
      </div>

      {/* Giant Watermark Footer */}
      <div aria-hidden="true" className="mt-8 text-center overflow-hidden">
        <div className="footer-watermark font-extrabold uppercase text-white/[0.045]">
          {BRAND.watermark}
        </div>
      </div>
    </footer>
  );
}
