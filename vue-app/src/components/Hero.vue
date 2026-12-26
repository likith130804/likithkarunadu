<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import {
  ArrowDownRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Star
} from 'lucide-vue-next';
import { BRAND, HERO_SPOTLIGHTS } from '../data/karnatakaData';

const emit = defineEmits(['open-package']);

const avatars = [
  { initials: 'RK', bg: 'bg-amber-200 text-amber-950' },
  { initials: 'MI', bg: 'bg-emerald-200 text-emerald-950' },
  { initials: 'AN', bg: 'bg-sky-200 text-sky-950' }
];

const activeIndex = ref(0);
const current = computed(() => HERO_SPOTLIGHTS[activeIndex.value]);

let timer = null;
onMounted(() => {
  timer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % HERO_SPOTLIGHTS.length;
  }, 6500);
});
onUnmounted(() => {
  if (timer) clearInterval(timer);
});

const prev = () => {
  activeIndex.value = (activeIndex.value - 1 + HERO_SPOTLIGHTS.length) % HERO_SPOTLIGHTS.length;
};
const next = () => {
  activeIndex.value = (activeIndex.value + 1) % HERO_SPOTLIGHTS.length;
};
</script>

<template>
  <section
    id="home"
    class="relative min-h-[100svh] w-full overflow-hidden bg-[#0F1E36] text-white flex flex-col justify-between pt-20 pb-10 lg:pb-12"
  >
    <div class="absolute inset-0">
      <img
        v-for="(item, idx) in HERO_SPOTLIGHTS"
        :key="item.packageId"
        :src="item.image"
        :alt="item.title"
        :class="[
          'absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-out',
          idx === activeIndex ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
        ]"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-[#0b2342]/65 via-[#0b2342]/30 to-[#071222]/85" />
      <div class="absolute inset-0 bg-gradient-to-r from-[#071222]/60 via-transparent to-[#071222]/40" />
    </div>

    <div
      aria-hidden="true"
      class="relative z-10 mx-auto w-full max-w-[1440px] px-2 pt-2 sm:pt-4 text-center overflow-hidden"
    >
      <div class="hero-watermark font-extrabold uppercase tracking-tight text-white/20 select-none">
        {{ BRAND.watermark }}
      </div>
    </div>

    <div class="relative z-20 mx-auto -mt-8 sm:-mt-14 lg:-mt-20 grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
      <div class="lg:col-span-4 text-center lg:text-left">
        <div class="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white/95 ring-1 ring-white/25 backdrop-blur-md">
          <span class="h-2 w-2 rounded-full bg-[#C4EE2C]" />
          <span>Curated Karnataka Journeys</span>
        </div>
        <h1 class="text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl xl:text-[3.7rem] drop-shadow-sm">
          Travel Beyond the Expected.
        </h1>
        <p class="mx-auto lg:mx-0 mt-4 max-w-md text-sm sm:text-base text-white/85 lg:hidden">
          {{ current.caption }}
        </p>
        <div class="mt-7 flex items-center justify-center lg:justify-start">
          <a href="#packages" class="group inline-flex items-center gap-1.5">
            <span class="rounded-full bg-[#C4EE2C] px-6 py-3.5 text-sm font-bold text-[#0F1E36] shadow-lg transition-all group-hover:bg-[#b5df1e]">
              Explore Journeys
            </span>
            <span class="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0F1E36] shadow-lg transition-transform duration-300 group-hover:rotate-45">
              <ArrowDownRight class="h-5 w-5" />
            </span>
          </a>
        </div>
      </div>

      <div class="lg:col-span-4 flex flex-col items-center">
        <div class="relative w-full max-w-[300px] sm:max-w-[320px]">
          <div class="group relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border-[3px] border-white/90 shadow-deck bg-slate-900">
            <img
              :src="current.image"
              :alt="current.title"
              class="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

            <div class="absolute bottom-[106px] left-4 right-4 flex items-center justify-between text-xs font-semibold text-white">
              <span class="inline-flex items-center gap-1 rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-md">
                <Star class="h-3.5 w-3.5 fill-[#C4EE2C] text-[#C4EE2C]" />
                {{ current.rating }}
              </span>
              <span class="inline-flex items-center gap-1 rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-md truncate max-w-[175px]">
                <MapPin class="h-3.5 w-3.5 text-[#C4EE2C] shrink-0" />
                <span class="truncate">{{ current.location }}</span>
              </span>
            </div>

            <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-2xl bg-white p-3.5 text-[#0F1E36] shadow-xl">
              <div class="min-w-0">
                <p class="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Featured Route
                </p>
                <p class="truncate text-sm font-bold leading-tight mt-0.5 sm:text-[15px]">
                  {{ current.title }}
                </p>
              </div>
              <button
                type="button"
                @click="emit('open-package', current.packageId)"
                :aria-label="`Open ${current.title}`"
                class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C4EE2C] text-[#0F1E36] transition-all hover:bg-[#b5df1e] hover:scale-105"
              >
                <ArrowRight class="h-4 w-4" />
              </button>
            </div>
          </div>

          <div class="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              @click="prev"
              aria-label="Previous destination"
              class="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition hover:bg-white/30"
            >
              <ChevronLeft class="h-4 w-4" />
            </button>
            <div class="flex items-center gap-1.5">
              <button
                v-for="(item, idx) in HERO_SPOTLIGHTS"
                :key="item.packageId"
                type="button"
                @click="activeIndex = idx"
                :aria-label="`Show ${item.shortName}`"
                :class="[
                  'h-2 rounded-full transition-all duration-300',
                  idx === activeIndex ? 'w-7 bg-[#C4EE2C]' : 'w-2 bg-white/45 hover:bg-white/75'
                ]"
              />
            </div>
            <button
              type="button"
              @click="next"
              aria-label="Next destination"
              class="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition hover:bg-white/30"
            >
              <ChevronRight class="h-4 w-4" />
            </button>
          </div>
        </div>

        <p class="hidden lg:block mt-4 max-w-xs text-center text-xs leading-relaxed text-white/85">
          {{ current.caption }}
        </p>
      </div>

      <div class="lg:col-span-4 flex justify-center lg:justify-end lg:self-end lg:pb-12">
        <div class="w-full max-w-[290px] rounded-3xl border border-white/25 bg-white/15 p-5 text-white shadow-glass backdrop-blur-xl">
          <div class="flex items-center gap-3">
            <div class="flex -space-x-2.5">
              <span
                v-for="av in avatars"
                :key="av.initials"
                :class="[
                  'flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold shadow-sm',
                  av.bg
                ]"
              >
                {{ av.initials }}
              </span>
            </div>
            <div class="text-3xl font-extrabold tracking-tight leading-none">
              4.9<span class="text-lg font-semibold text-white/75">/5</span>
            </div>
          </div>
          <p class="mt-3 text-xs leading-relaxed text-white/90">
            Trusted by <strong class="font-bold text-white">12,400+ Indian travelers</strong>
            exploring Hampi, Kumaraparvatha, Mysuru, Coorg &amp; Kabini with seamless stays.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
