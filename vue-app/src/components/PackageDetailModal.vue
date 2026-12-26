<script setup>
import { onUnmounted, ref, watch } from 'vue';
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
} from 'lucide-vue-next';
import { formatBatchDate, formatINR } from '../data/karnatakaData';

const props = defineProps({
  pkg: { type: Object, default: null }
});

const emit = defineEmits(['close', 'book']);
const selectedDate = ref('');

watch(
  () => props.pkg,
  (nextPkg) => {
    if (nextPkg) {
      selectedDate.value = nextPkg.nextBatches?.[0] || '';
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  },
  { immediate: true }
);

onUnmounted(() => {
  document.body.style.overflow = '';
});
</script>

<template>
  <div
    v-if="pkg"
    class="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-950/70 p-0 sm:p-4 backdrop-blur-sm"
    @click="emit('close')"
  >
    <div
      @click.stop
      class="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[2rem] sm:rounded-[2rem] bg-white shadow-2xl"
    >
      <button
        type="button"
        @click="emit('close')"
        aria-label="Close modal"
        class="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#0F1E36] shadow-lg transition hover:bg-[#C4EE2C]"
      >
        <X class="h-5 w-5" />
      </button>

      <div class="overflow-y-auto">
        <div class="relative h-60 sm:h-72 w-full">
          <img :src="pkg.image" :alt="pkg.title" class="h-full w-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#0F1E36]/90 via-[#0F1E36]/25 to-transparent" />
          <div class="absolute bottom-5 left-6 right-6 text-white">
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-full bg-[#C4EE2C] px-3 py-1 text-[11px] font-bold text-[#0F1E36]">
                {{ pkg.category }}
              </span>
              <span class="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold backdrop-blur-md">
                <Star class="h-3.5 w-3.5 fill-[#C4EE2C] text-[#C4EE2C]" />
                {{ pkg.rating }} ({{ pkg.reviewsCount }} reviews)
              </span>
            </div>
            <h2 class="mt-3 text-2xl font-bold sm:text-3xl">{{ pkg.title }}</h2>
            <p class="mt-1 flex items-center gap-1.5 text-sm text-white/85">
              <MapPin class="h-4 w-4 text-[#C4EE2C]" />
              {{ pkg.location }} &bull; {{ pkg.region }}
            </p>
          </div>
        </div>

        <div class="p-6 sm:p-8 space-y-8">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="rounded-2xl bg-[#EFF9D3] p-3.5">
              <Clock class="h-4 w-4 text-[#0F1E36]" />
              <p class="mt-1.5 text-[11px] text-slate-600">Duration</p>
              <p class="text-sm font-bold text-[#0F1E36]">{{ pkg.duration }}</p>
            </div>
            <div class="rounded-2xl bg-[#FBE1D4] p-3.5">
              <Mountain class="h-4 w-4 text-[#0F1E36]" />
              <p class="mt-1.5 text-[11px] text-slate-600">Difficulty</p>
              <p class="text-sm font-bold text-[#0F1E36]">{{ pkg.difficulty }}</p>
            </div>
            <div class="rounded-2xl bg-[#E3EBFE] p-3.5">
              <Users class="h-4 w-4 text-[#0F1E36]" />
              <p class="mt-1.5 text-[11px] text-slate-600">Group Size</p>
              <p class="text-sm font-bold text-[#0F1E36]">{{ pkg.groupSize }}</p>
            </div>
            <div class="rounded-2xl bg-[#FBE0F0] p-3.5">
              <Calendar class="h-4 w-4 text-[#0F1E36]" />
              <p class="mt-1.5 text-[11px] text-slate-600">Best Season</p>
              <p class="text-sm font-bold text-[#0F1E36]">{{ pkg.bestSeason }}</p>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-bold text-[#0F1E36]">Overview</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ pkg.summary }}</p>
            <div class="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div
                v-for="h in pkg.highlights"
                :key="h"
                class="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs font-medium text-[#0F1E36]"
              >
                <Check class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{{ h }}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-bold text-[#0F1E36]">Select Upcoming Batch Date</h3>
            <div class="mt-3 flex flex-wrap gap-2">
              <button
                v-for="iso in pkg.nextBatches"
                :key="iso"
                type="button"
                @click="selectedDate = iso"
                :class="[
                  'rounded-full px-4 py-2 text-xs font-bold transition',
                  selectedDate === iso
                    ? 'bg-[#0F1E36] text-[#C4EE2C] shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-[#EFF9D3]'
                ]"
              >
                {{ formatBatchDate(iso) }}
              </button>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-bold text-[#0F1E36]">Day-by-Day Itinerary</h3>
            <div class="mt-4 space-y-4 border-l-2 border-[#C4EE2C] pl-5">
              <div v-for="step in pkg.itinerary" :key="step.day" class="relative">
                <span class="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-[#0F1E36] ring-4 ring-[#EFF9D3]" />
                <p class="text-xs font-bold uppercase tracking-wider text-emerald-700">{{ step.day }}</p>
                <h4 class="text-sm font-bold text-[#0F1E36] sm:text-base">{{ step.title }}</h4>
                <p class="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{{ step.details }}</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div class="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-5">
              <h4 class="text-sm font-bold text-[#0F1E36]">What's Included</h4>
              <ul class="mt-3 space-y-2 text-xs text-slate-700">
                <li v-for="inc in pkg.inclusions" :key="inc" class="flex items-start gap-2">
                  <Check class="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{{ inc }}</span>
                </li>
              </ul>
            </div>
            <div class="rounded-2xl border border-rose-100 bg-rose-50/40 p-5">
              <h4 class="text-sm font-bold text-[#0F1E36]">Not Included</h4>
              <ul class="mt-3 space-y-2 text-xs text-slate-700">
                <li v-for="exc in pkg.exclusions" :key="exc" class="flex items-start gap-2">
                  <MinusCircle class="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                  <span>{{ exc }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h3 class="text-lg font-bold text-[#0F1E36]">Recent Traveler Reviews</h3>
            <div class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div
                v-for="r in pkg.reviews"
                :key="r.name"
                class="rounded-2xl bg-slate-50 p-4 border border-slate-100"
              >
                <div class="flex items-center justify-between">
                  <div>
                    <p class="text-xs font-bold text-[#0F1E36]">{{ r.name }}</p>
                    <p class="text-[11px] text-slate-500">{{ r.city }} &bull; {{ r.date }}</p>
                  </div>
                  <span class="inline-flex items-center gap-0.5 text-xs font-bold text-[#0F1E36]">
                    <Star class="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {{ r.rating }}.0
                  </span>
                </div>
                <p class="mt-2.5 text-xs leading-relaxed text-slate-600">“{{ r.comment }}”</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-white px-6 py-4">
        <div>
          <p class="text-[11px] text-slate-500">
            Starting price <span class="line-through ml-1">{{ formatINR(pkg.originalPrice) }}</span>
          </p>
          <p class="text-2xl font-extrabold text-[#0F1E36] leading-tight">
            {{ formatINR(pkg.price) }}
            <span class="text-xs font-medium text-slate-500"> / person</span>
          </p>
        </div>
        <button
          type="button"
          @click="emit('book', pkg.id, selectedDate)"
          class="rounded-full bg-[#C4EE2C] px-7 py-3 text-sm font-bold text-[#0F1E36] shadow-md transition hover:bg-[#b5df1e]"
        >
          Book This Package
        </button>
      </div>
    </div>
  </div>
</template>
