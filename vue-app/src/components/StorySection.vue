<script setup>
import { ArrowDownRight } from 'lucide-vue-next';
import { STORY_STATS } from '../data/karnatakaData';
</script>

<template>
  <section id="story" class="relative bg-white py-20 sm:py-24 lg:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div class="lg:col-span-6">
          <span class="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
            Our Story
          </span>

          <h2 class="mt-6 text-3xl font-semibold leading-[1.18] tracking-tight text-[#0F1E36] sm:text-4xl lg:text-[2.65rem]">
            At Karunadu Travel, we believe travel is more than visiting new places.
            <span class="text-slate-400">
              It's about the heritage, the mist-clad trails, and the moments that stay with you forever.
            </span>
          </h2>

          <p class="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Born in Bengaluru and rooted across Malnad, Kodagu, and Vijayanagara, we design
            hassle-free group batches and private Karnataka escapes exclusively crafted for Indian
            families, solo explorers, couples, and trekking clubs.
          </p>

          <div class="mt-8 flex items-center">
            <a href="#why-us" class="group inline-flex items-center gap-1.5">
              <span class="rounded-full bg-[#C4EE2C] px-6 py-3 text-sm font-bold text-[#0F1E36] transition-colors group-hover:bg-[#b5df1e]">
                Discover Our Story
              </span>
              <span class="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F1E36] transition-transform duration-300 group-hover:rotate-45">
                <ArrowDownRight class="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="relative mx-auto max-w-lg">
            <div class="ml-auto w-[72%] overflow-hidden rounded-[2rem] shadow-card">
              <img
                src="/images/coorg-story.jpg"
                alt="Traveler overlooking misty Coorg Western Ghats hills"
                class="aspect-square w-full object-cover"
              />
            </div>

            <div class="relative z-10 -mt-16 sm:-mt-24 grid grid-cols-2 gap-3 sm:gap-4 pr-8 sm:pr-16">
              <div
                v-for="(stat, idx) in STORY_STATS"
                :key="stat.label"
                :class="[
                  stat.bg,
                  stat.text,
                  'rounded-3xl p-5 sm:p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1',
                  idx === 1 || idx === 3 ? 'sm:-mt-6' : ''
                ]"
              >
                <div class="text-3xl font-bold tracking-tight sm:text-4xl">
                  {{ stat.value }}
                </div>
                <div class="mt-1.5 text-xs font-medium text-slate-700 sm:text-sm">
                  {{ stat.label }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
