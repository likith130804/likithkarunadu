<script setup>
import { computed, ref } from 'vue';
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Star } from 'lucide-vue-next';
import { CATEGORIES, TOUR_PACKAGES } from '../data/karnatakaData';

const emit = defineEmits(['open-package']);
const selectedCategory = ref('All');
const railRef = ref(null);

const visibleCards = computed(() =>
  selectedCategory.value === 'All'
    ? TOUR_PACKAGES
    : TOUR_PACKAGES.filter((p) => p.category === selectedCategory.value)
);

const scrollRail = (dir) => {
  railRef.value?.scrollBy({ left: dir * 320, behavior: 'smooth' });
};
</script>

<template>
  <section id="destinations" class="relative bg-slate-50/70 py-16 sm:py-20 overflow-hidden">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <span class="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700">
            Popular Destinations
          </span>
          <h2 class="mt-4 text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-4xl">
            Explore Karnataka's Icons
          </h2>
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            @click="scrollRail(-1)"
            aria-label="Scroll left"
            class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] transition hover:bg-[#0F1E36] hover:text-white"
          >
            <ChevronLeft class="h-4 w-4" />
          </button>
          <button
            type="button"
            @click="scrollRail(1)"
            aria-label="Scroll right"
            class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] transition hover:bg-[#0F1E36] hover:text-white"
          >
            <ChevronRight class="h-4 w-4" />
          </button>
        </div>
      </div>

      <div class="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
        <button
          v-for="cat in CATEGORIES"
          :key="cat"
          type="button"
          @click="selectedCategory = cat"
          :class="[
            'shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all',
            selectedCategory === cat
              ? 'bg-[#0F1E36] text-white shadow-sm'
              : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-[#EFF9D3] hover:text-[#0F1E36]'
          ]"
        >
          {{ cat }}
        </button>
      </div>

      <div
        ref="railRef"
        class="mt-7 flex gap-5 overflow-x-auto no-scrollbar pb-6 pt-2 snap-x snap-mandatory"
      >
        <article
          v-for="(pkg, idx) in visibleCards"
          :key="pkg.id"
          @click="emit('open-package', pkg.id)"
          :class="[
            'group shrink-0 snap-start w-[248px] sm:w-[272px] cursor-pointer overflow-hidden rounded-3xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5',
            idx % 2 === 1 ? 'md:mt-6' : ''
          ]"
        >
          <div class="relative aspect-[4/5] w-full overflow-hidden">
            <img
              :src="pkg.image"
              :alt="pkg.title"
              class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div class="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#0F1E36] backdrop-blur-sm">
              {{ pkg.category }}
            </div>
            <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-semibold text-white">
              <span class="inline-flex items-center gap-1">
                <Star class="h-3.5 w-3.5 fill-[#C4EE2C] text-[#C4EE2C]" />
                {{ pkg.rating }}
              </span>
              <span class="inline-flex items-center gap-1 truncate max-w-[155px]">
                <MapPin class="h-3.5 w-3.5 text-[#C4EE2C] shrink-0" />
                <span class="truncate">{{ pkg.shortLabel }}</span>
              </span>
            </div>
          </div>

          <div class="flex items-center justify-between gap-3 p-4">
            <div class="min-w-0">
              <h3 class="truncate text-[15px] font-bold text-[#0F1E36]">
                {{ pkg.title }}
              </h3>
              <p class="mt-0.5 text-xs font-medium text-slate-500">
                {{ pkg.duration }}
              </p>
            </div>
            <button
              type="button"
              @click.stop="emit('open-package', pkg.id)"
              :aria-label="`View ${pkg.title}`"
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C4EE2C] text-[#0F1E36] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#b5df1e]"
            >
              <ArrowRight class="h-4 w-4" />
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
