<script setup>
import { Compass, Hotel, ShieldCheck, SlidersHorizontal } from 'lucide-vue-next';
import { WHY_CHOOSE_US } from '../data/karnatakaData';

const iconMap = {
  compass: Compass,
  hotel: Hotel,
  shield: ShieldCheck,
  sliders: SlidersHorizontal
};
</script>

<template>
  <section id="why-us" class="relative bg-white py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div class="lg:col-span-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center gap-8">
          <div class="max-w-xs shrink-0">
            <span class="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold text-slate-700">
              Why Choose Us
            </span>
            <h2 class="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-[#0F1E36] sm:text-4xl">
              Excellence in Every Detail.
            </h2>
            <p class="mt-4 text-sm leading-relaxed text-slate-600">
              Every stay, route timing, forest permit, and local meal is pre-verified by our
              on-ground Karnataka captains.
            </p>
          </div>

          <div class="relative mx-auto w-full max-w-[290px] sm:max-w-[270px] -rotate-2 transition-transform duration-500 hover:rotate-0">
            <div class="overflow-hidden rounded-[2rem] border-4 border-white shadow-deck">
              <img
                src="/images/jog-falls.jpg"
                alt="Jog Falls Malnad rainforest"
                class="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div class="absolute -bottom-3 -left-3 rounded-2xl bg-[#0F1E36] px-4 py-2.5 text-xs font-bold text-white shadow-lg">
              100% Local Team
            </div>
          </div>
        </div>

        <div class="lg:col-span-6 flex flex-col gap-4">
          <div
            v-for="item in WHY_CHOOSE_US"
            :key="item.title"
            :class="[
              item.bg,
              'flex items-start gap-4 rounded-3xl p-5 sm:p-6 transition-transform duration-300 hover:-translate-x-1'
            ]"
          >
            <span
              :class="[
                item.iconBg,
                'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-[#0F1E36] shadow-sm'
              ]"
            >
              <component :is="iconMap[item.icon] || Compass" class="h-5 w-5" />
            </span>
            <div>
              <h3 class="text-base font-bold text-[#0F1E36] sm:text-lg">
                {{ item.title }}
              </h3>
              <p class="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {{ item.desc }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
