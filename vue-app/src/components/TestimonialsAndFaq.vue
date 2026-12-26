<script setup>
import { ref } from 'vue';
import { ChevronDown, Quote, Star } from 'lucide-vue-next';
import { FAQS, TESTIMONIALS } from '../data/karnatakaData';

const pastels = ['bg-[#EFF9D3]', 'bg-[#FBE1D4]', 'bg-[#E3EBFE]', 'bg-[#FBE0F0]'];
const openFaq = ref(0);
</script>

<template>
  <section class="bg-white py-20 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto">
        <span class="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
          Traveler Stories
        </span>
        <h2 class="mt-4 text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-4xl">
          Loved Across India
        </h2>
        <p class="mt-2 text-sm text-slate-600 sm:text-base">
          Real feedback from solo trekkers, families, and weekend explorers who discovered Karnataka with us.
        </p>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(t, idx) in TESTIMONIALS"
          :key="t.name"
          :class="[
            pastels[idx % pastels.length],
            'flex flex-col justify-between rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1'
          ]"
        >
          <div>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-0.5 text-[#0F1E36]">
                <Star v-for="i in t.rating" :key="i" class="h-3.5 w-3.5 fill-[#0F1E36]" />
              </div>
              <Quote class="h-5 w-5 text-[#0F1E36]/30" />
            </div>
            <p class="mt-4 text-sm leading-relaxed text-[#0F1E36]/90">
              “{{ t.quote }}”
            </p>
          </div>
          <div class="mt-6 pt-4 border-t border-[#0F1E36]/10">
            <p class="text-sm font-bold text-[#0F1E36]">{{ t.name }}</p>
            <p class="text-xs font-medium text-slate-700">{{ t.city }} &bull; {{ t.trip }}</p>
          </div>
        </div>
      </div>

      <div class="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        <div class="lg:col-span-5">
          <span class="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
            Questions
          </span>
          <h2 class="mt-4 text-3xl font-bold tracking-tight text-[#0F1E36] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-slate-600">
            Everything you need to know about reservations, Bengaluru &amp; Mysuru pickups, solo
            safety, permits, and cancellations.
          </p>
        </div>

        <div class="lg:col-span-7 flex flex-col gap-3">
          <div
            v-for="(item, idx) in FAQS"
            :key="item.q"
            class="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60 transition-colors"
          >
            <button
              type="button"
              @click="openFaq = openFaq === idx ? -1 : idx"
              class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span class="text-sm font-bold text-[#0F1E36] sm:text-base">{{ item.q }}</span>
              <ChevronDown
                :class="[
                  'h-5 w-5 shrink-0 text-slate-500 transition-transform duration-300',
                  openFaq === idx ? 'rotate-180 text-[#0F1E36]' : ''
                ]"
              />
            </button>
            <div v-if="openFaq === idx" class="px-5 pb-5 text-sm leading-relaxed text-slate-600">
              {{ item.a }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
