<script setup>
import { computed, ref } from 'vue';
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  Users
} from 'lucide-vue-next';
import { CATEGORIES, TOUR_PACKAGES, formatINR } from '../data/karnatakaData';

const emit = defineEmits(['open-package', 'book-package']);

const query = ref('');
const category = ref('All');
const durationFilter = ref('all');
const sortBy = ref('featured');

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  let list = TOUR_PACKAGES.filter((pkg) => {
    const matchCategory = category.value === 'All' || pkg.category === category.value;
    const matchDuration =
      durationFilter.value === 'all' ||
      (durationFilter.value === 'weekend' && pkg.days <= 2) ||
      (durationFilter.value === 'long' && pkg.days === 3) ||
      (durationFilter.value === 'grand' && pkg.days >= 4);
    const matchQuery =
      !q ||
      pkg.title.toLowerCase().includes(q) ||
      pkg.location.toLowerCase().includes(q) ||
      pkg.region.toLowerCase().includes(q) ||
      pkg.category.toLowerCase().includes(q) ||
      pkg.summary.toLowerCase().includes(q);
    return matchCategory && matchDuration && matchQuery;
  });

  if (sortBy.value === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  else if (sortBy.value === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  else if (sortBy.value === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
  return list;
});

const resetFilters = () => {
  query.value = '';
  category.value = 'All';
  durationFilter.value = 'all';
  sortBy.value = 'featured';
};
</script>

<template>
  <section id="packages" class="relative bg-slate-50/80 py-20 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span class="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700">
            All Tour Packages
          </span>
          <h2 class="mt-4 text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-4xl">
            Book Your Karnataka Escape
          </h2>
          <p class="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
            Pick from weekend treks, UNESCO heritage walks, royal palace trails, and luxury
            wildlife safaris. Send an inquiry in seconds with transparent INR pricing.
          </p>
        </div>
        <div class="inline-flex items-center gap-2 rounded-full bg-[#EFF9D3] px-4 py-2 text-xs font-bold text-[#0F1E36]">
          <span>Use code</span>
          <code class="rounded-md bg-white px-2 py-0.5 text-[#0F1E36] shadow-sm">KARUNADU10</code>
          <span>for 10% off</span>
        </div>
      </div>

      <div class="mt-8 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm">
        <div class="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div class="relative md:col-span-5">
            <Search class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              v-model="query"
              type="text"
              placeholder="Search Hampi, Kumaraparvatha, Mysuru, Coorg..."
              class="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-[#0F1E36] outline-none transition focus:border-[#0F1E36] focus:bg-white"
            />
          </div>

          <div class="md:col-span-3">
            <select
              v-model="durationFilter"
              class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-[#0F1E36] outline-none transition focus:border-[#0F1E36] focus:bg-white"
            >
              <option value="all">All Durations</option>
              <option value="weekend">Weekend (2 Days)</option>
              <option value="long">Long Weekend (3 Days)</option>
              <option value="grand">Grand Loop (4+ Days)</option>
            </select>
          </div>

          <div class="md:col-span-4 flex items-center gap-2">
            <div class="relative flex-1">
              <SlidersHorizontal class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <select
                v-model="sortBy"
                class="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-medium text-[#0F1E36] outline-none transition focus:border-[#0F1E36] focus:bg-white"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
            <button
              v-if="query || category !== 'All' || durationFilter !== 'all'"
              type="button"
              @click="resetFilters"
              class="shrink-0 rounded-2xl bg-slate-100 px-3.5 py-3 text-xs font-bold text-slate-600 hover:bg-slate-200"
            >
              Reset
            </button>
          </div>
        </div>

        <div class="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            v-for="cat in CATEGORIES"
            :key="cat"
            type="button"
            @click="category = cat"
            :class="[
              'shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition',
              category === cat ? 'bg-[#C4EE2C] text-[#0F1E36]' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            ]"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <div
        v-if="filtered.length === 0"
        class="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center"
      >
        <p class="text-lg font-bold text-[#0F1E36]">No matching tours found</p>
        <p class="mt-1 text-sm text-slate-500">
          Try clearing a filter or searching for Hampi, Kumaraparvatha, Mysuru, or Kabini.
        </p>
        <button
          type="button"
          @click="resetFilters"
          class="mt-5 rounded-full bg-[#0F1E36] px-6 py-2.5 text-xs font-bold text-white"
        >
          Show All Packages
        </button>
      </div>

      <div v-else class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="pkg in filtered"
          :key="pkg.id"
          class="group flex flex-col overflow-hidden rounded-[2rem] bg-white border border-slate-100 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-deck"
        >
          <div
            @click="emit('open-package', pkg.id)"
            class="relative aspect-[4/3] w-full cursor-pointer overflow-hidden"
          >
            <img
              :src="pkg.image"
              :alt="pkg.title"
              class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
            <span class="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0F1E36] shadow-sm">
              {{ pkg.badge }}
            </span>
            <span class="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-md">
              <Star class="h-3.5 w-3.5 fill-[#C4EE2C] text-[#C4EE2C]" />
              {{ pkg.rating }}
              <span class="font-normal text-white/75">({{ pkg.reviewsCount }})</span>
            </span>
            <div class="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-semibold text-white">
              <span class="inline-flex items-center gap-1 truncate">
                <MapPin class="h-3.5 w-3.5 text-[#C4EE2C] shrink-0" />
                <span class="truncate">{{ pkg.location }}</span>
              </span>
            </div>
          </div>

          <div class="flex flex-1 flex-col p-5">
            <div class="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              <span>{{ pkg.category }}</span>
              <span>{{ pkg.difficulty }}</span>
            </div>
            <h3
              @click="emit('open-package', pkg.id)"
              class="mt-2 cursor-pointer text-lg font-bold leading-snug text-[#0F1E36] transition group-hover:text-emerald-800"
            >
              {{ pkg.title }}
            </h3>
            <p class="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {{ pkg.summary }}
            </p>

            <div class="mt-4 flex flex-wrap gap-2 text-[11px] font-medium text-slate-600">
              <span class="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1">
                <Clock class="h-3 w-3 text-[#0F1E36]" />
                {{ pkg.duration }}
              </span>
              <span class="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1">
                <Users class="h-3 w-3 text-[#0F1E36]" />
                {{ pkg.groupSize }}
              </span>
              <span class="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1">
                <Calendar class="h-3 w-3 text-[#0F1E36]" />
                {{ pkg.bestSeason }}
              </span>
            </div>

            <div class="mt-auto pt-5 flex items-center justify-between border-t border-slate-100">
              <div>
                <span class="text-[11px] text-slate-400 line-through">
                  {{ formatINR(pkg.originalPrice) }}
                </span>
                <div class="text-xl font-extrabold text-[#0F1E36] leading-tight">
                  {{ formatINR(pkg.price) }}
                  <span class="text-xs font-medium text-slate-500"> / person</span>
                </div>
              </div>

              <div class="flex items-center gap-1.5">
                <button
                  type="button"
                  @click="emit('open-package', pkg.id)"
                  aria-label="Details"
                  class="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#0F1E36] transition hover:bg-slate-100"
                >
                  <ArrowRight class="h-4 w-4" />
                </button>
                <button
                  type="button"
                  @click="emit('book-package', pkg.id)"
                  class="rounded-full bg-[#C4EE2C] px-4 py-2.5 text-xs font-bold text-[#0F1E36] transition hover:bg-[#b5df1e]"
                >
                  Reserve
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
