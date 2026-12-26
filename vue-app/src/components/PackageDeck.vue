<script setup>
import { ref } from 'vue';
import { ArrowDownRight, ChevronLeft, ChevronRight, Star } from 'lucide-vue-next';
import { TOUR_PACKAGES, formatINR } from '../data/karnatakaData';

const emit = defineEmits(['book-package', 'open-package']);

const deckIds = [
  'hampi-heritage-escape',
  'mysuru-royal-weekend',
  'kumaraparvatha-summit',
  'kabini-wildlife-safari',
  'jog-falls-malnad'
];

const floatingThumbs = [
  { id: 'jog-falls-malnad', img: '/images/jog-falls.jpg', label: 'Jog Falls', pos: 'top-8 left-4 xl:left-16 w-28 h-20 -rotate-3 animate-float-slow' },
  { id: 'coorg-mist-retreat', img: '/images/coorg-story.jpg', label: 'Coorg', pos: 'bottom-16 left-2 xl:left-12 w-32 h-24 rotate-3 animate-float-alt' },
  { id: 'mysuru-royal-weekend', img: '/images/mysuru.jpg', label: 'Mysuru', pos: 'top-14 right-4 xl:right-16 w-28 h-20 rotate-3 animate-float-alt' },
  { id: 'kabini-wildlife-safari', img: '/images/kabini.jpg', label: 'Kabini', pos: 'bottom-20 right-4 xl:right-14 w-32 h-24 -rotate-3 animate-float-slow' }
];

const deckPackages = deckIds
  .map((id) => TOUR_PACKAGES.find((p) => p.id === id))
  .filter(Boolean);

const activeIdx = ref(0);

const cycle = (dir) => {
  activeIdx.value = (activeIdx.value + dir + deckPackages.length) % deckPackages.length;
};

const getOffset = (idx) => (idx - activeIdx.value + deckPackages.length) % deckPackages.length;

const cardStyle = (idx) => {
  const offset = getOffset(idx);
  const translateY = -offset * 28;
  const scale = 1 - offset * 0.065;
  const zIndex = 40 - offset * 10;
  const opacity = 1 - offset * 0.14;
  const rotate = offset === 0 ? 0 : offset % 2 === 1 ? -1.5 : 1.5;
  return {
    transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotate}deg)`,
    zIndex,
    opacity
  };
};

const handleThumbClick = (id) => {
  const found = deckPackages.findIndex((p) => p.id === id);
  if (found >= 0) activeIdx.value = found;
  else emit('open-package', id);
};
</script>

<template>
  <section class="relative bg-white py-20 sm:py-28 overflow-hidden">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
      <span class="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
        Our Packages
      </span>
      <h2 class="mt-5 text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-5xl">
        Travel Packages Made
        <br class="hidden sm:block" /> Extraordinary.
      </h2>

      <div class="relative mx-auto mt-14 sm:mt-16 flex min-h-[390px] sm:min-h-[430px] items-center justify-center">
        <button
          v-for="thumb in floatingThumbs"
          :key="thumb.id"
          type="button"
          @click="handleThumbClick(thumb.id)"
          :aria-label="`Preview ${thumb.label}`"
          :class="[
            'hidden lg:block absolute z-10 overflow-hidden rounded-2xl border-2 border-white shadow-card transition-transform hover:scale-110',
            thumb.pos
          ]"
        >
          <img :src="thumb.img" :alt="thumb.label" class="h-full w-full object-cover" />
        </button>

        <div class="relative w-full max-w-[440px] h-[330px] sm:h-[360px]">
          <template v-for="(pkg, idx) in deckPackages" :key="pkg.id">
            <div
              v-if="getOffset(idx) <= 3"
              @click="getOffset(idx) === 0 ? emit('open-package', pkg.id) : (activeIdx = idx)"
              :style="cardStyle(idx)"
              :class="[
                'absolute inset-0 cursor-pointer overflow-hidden rounded-[2rem] bg-slate-900 shadow-deck transition-all duration-500 ease-out',
                getOffset(idx) === 0 ? 'ring-1 ring-black/5' : 'hover:opacity-95'
              ]"
            >
              <img :src="pkg.image" :alt="pkg.title" class="h-full w-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25" />

              <div class="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span class="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md ring-1 ring-white/25">
                  {{ pkg.shortLabel }}
                </span>
                <span class="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md">
                  <Star class="h-3.5 w-3.5 fill-white" />
                </span>
              </div>

              <div
                v-if="getOffset(idx) === 0"
                class="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-slate-950/55 p-4 text-left text-white backdrop-blur-xl"
              >
                <div class="min-w-0">
                  <h3 class="truncate text-lg font-bold leading-snug sm:text-xl">
                    {{ pkg.title }}
                  </h3>
                  <p class="mt-1 text-xs text-white/85 sm:text-sm">
                    <span class="font-bold text-white">{{ formatINR(pkg.price) }}</span>
                    <span class="text-white/70"> / {{ pkg.days }} days</span>
                  </p>
                </div>
                <button
                  type="button"
                  @click.stop="emit('book-package', pkg.id)"
                  class="shrink-0 rounded-full bg-[#C4EE2C] px-5 py-2.5 text-xs font-bold text-[#0F1E36] transition hover:bg-[#b5df1e] hover:scale-105"
                >
                  Book Now
                </button>
              </div>
            </div>
          </template>
        </div>
      </div>

      <div class="mt-2 flex items-center justify-center gap-3">
        <button
          type="button"
          @click="cycle(-1)"
          aria-label="Previous package"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] transition hover:bg-[#EFF9D3]"
        >
          <ChevronLeft class="h-4 w-4" />
        </button>
        <div class="flex items-center gap-1.5">
          <button
            v-for="(p, idx) in deckPackages"
            :key="p.id"
            type="button"
            @click="activeIdx = idx"
            :aria-label="`Select ${p.shortLabel}`"
            :class="[
              'h-2 rounded-full transition-all',
              idx === activeIdx ? 'w-7 bg-[#0F1E36]' : 'w-2 bg-slate-300 hover:bg-slate-400'
            ]"
          />
        </div>
        <button
          type="button"
          @click="cycle(1)"
          aria-label="Next package"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] transition hover:bg-[#EFF9D3]"
        >
          <ChevronRight class="h-4 w-4" />
        </button>
      </div>

      <div class="mt-8 flex justify-center">
        <a href="#packages" class="group inline-flex items-center gap-1.5">
          <span class="rounded-full bg-[#0F1E36] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#192E50]">
            Explore All Packages
          </span>
          <span class="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] transition-transform duration-300 group-hover:rotate-45">
            <ArrowDownRight class="h-4 w-4" />
          </span>
        </a>
      </div>
    </div>
  </section>
</template>
