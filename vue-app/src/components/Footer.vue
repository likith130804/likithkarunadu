<script setup>
import { Compass } from 'lucide-vue-next';
import { BRAND } from '../data/karnatakaData';

const emit = defineEmits(['book-now']);
</script>

<template>
  <footer class="relative overflow-hidden bg-[#0A1526] pt-16 pb-8 text-white">
    <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-white/10">
        <div class="md:col-span-5">
          <div class="flex items-center gap-2.5 text-xl font-extrabold">
            <span class="flex h-10 w-10 items-center justify-center rounded-full bg-[#C4EE2C] text-[#0F1E36]">
              <Compass class="h-5 w-5" />
            </span>
            <span>{{ BRAND.name }}</span>
          </div>
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            Handcrafted Karnataka tours covering Hampi, Kumaraparvatha, Mysuru, Coorg, Jog Falls,
            and Kabini — built for effortless booking by Indian travelers.
          </p>
          <button
            type="button"
            @click="emit('book-now')"
            class="mt-6 rounded-full bg-[#C4EE2C] px-6 py-2.5 text-xs font-bold text-[#0F1E36] transition hover:bg-[#b5df1e]"
          >
            Reserve Your Seat Today
          </button>
        </div>

        <div class="md:col-span-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-white/50">Explore</h4>
          <ul class="mt-4 space-y-2.5 text-sm text-white/80">
            <li><a href="#home" class="hover:text-[#C4EE2C]">Home</a></li>
            <li><a href="#story" class="hover:text-[#C4EE2C]">Our Story</a></li>
            <li><a href="#destinations" class="hover:text-[#C4EE2C]">Destinations</a></li>
            <li><a href="#packages" class="hover:text-[#C4EE2C]">Packages</a></li>
            <li><a href="#contact" class="hover:text-[#C4EE2C]">Contact</a></li>
          </ul>
        </div>

        <div class="md:col-span-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-white/50">Top Routes</h4>
          <ul class="mt-4 space-y-2.5 text-sm text-white/80">
            <li><a href="#packages" class="hover:text-[#C4EE2C]">Hampi Heritage</a></li>
            <li><a href="#packages" class="hover:text-[#C4EE2C]">Kumaraparvatha</a></li>
            <li><a href="#packages" class="hover:text-[#C4EE2C]">Mysuru Palaces</a></li>
            <li><a href="#packages" class="hover:text-[#C4EE2C]">Coorg Estates</a></li>
            <li><a href="#packages" class="hover:text-[#C4EE2C]">Kabini Safari</a></li>
          </ul>
        </div>

        <div class="md:col-span-3">
          <h4 class="text-xs font-bold uppercase tracking-wider text-white/50">Trust &amp; Support</h4>
          <ul class="mt-4 space-y-2.5 text-sm text-white/80">
            <li>KSTDC &amp; Eco-Tourism Partner</li>
            <li>Instant Inquiry &amp; Callback</li>
            <li>UPI, Cards &amp; NetBanking</li>
            <li class="text-[#C4EE2C] font-semibold">{{ BRAND.phone }}</li>
          </ul>
        </div>
      </div>

      <div class="mt-6 flex flex-col gap-2 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; 2026 {{ BRAND.name }} Travel &amp; Expeditions. Sample demo data for showcase.</p>
        <p>Made in Karnataka &bull; Vue 3 Edition</p>
      </div>
    </div>

    <div aria-hidden="true" class="mt-8 text-center overflow-hidden">
      <div class="footer-watermark font-extrabold uppercase text-white/[0.045]">
        {{ BRAND.watermark }}
      </div>
    </div>
  </footer>
</template>
