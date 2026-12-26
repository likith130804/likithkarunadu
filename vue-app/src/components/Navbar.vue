<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { ArrowDownRight, Compass, Menu, Ticket, X } from 'lucide-vue-next';
import { BRAND } from '../data/karnatakaData';

defineProps({
  bookingsCount: { type: Number, default: 0 }
});

const emit = defineEmits(['book-now', 'open-bookings']);

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Packages', href: '#packages' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' }
];

const scrolled = ref(false);
const mobileOpen = ref(false);

const onScroll = () => {
  scrolled.value = window.scrollY > 40;
};

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-[0_10px_30px_-18px_rgba(15,30,54,0.22)] border-b border-slate-100'
        : 'bg-gradient-to-b from-slate-950/55 via-slate-950/20 to-transparent'
    ]"
  >
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
      <a
        href="#home"
        :class="[
          'flex items-center gap-2.5 font-extrabold tracking-tight text-lg transition-colors',
          scrolled ? 'text-[#0F1E36]' : 'text-white'
        ]"
      >
        <span
          :class="[
            'flex h-9 w-9 items-center justify-center rounded-full transition-colors',
            scrolled
              ? 'bg-[#0F1E36] text-[#C4EE2C]'
              : 'bg-white/15 text-white ring-1 ring-white/35 backdrop-blur-md'
          ]"
        >
          <Compass class="h-5 w-5" />
        </span>
        <span class="leading-none">
          {{ BRAND.name }}
          <span class="hidden sm:inline text-xs font-medium opacity-75 ml-1.5">Karnataka</span>
        </span>
      </a>

      <nav class="hidden lg:flex items-center gap-1 rounded-full px-2 py-1">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          :class="[
            'rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
            scrolled
              ? 'text-slate-600 hover:text-[#0F1E36] hover:bg-slate-100'
              : 'text-white/90 hover:text-white hover:bg-white/15'
          ]"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="hidden md:flex items-center gap-2.5">
        <button
          type="button"
          @click="emit('open-bookings')"
          :class="[
            'inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all',
            scrolled
              ? 'bg-slate-100 text-[#0F1E36] hover:bg-slate-200'
              : 'bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md hover:bg-white/25'
          ]"
        >
          <Ticket class="h-3.5 w-3.5" />
          <span>My Trips</span>
          <span
            v-if="bookingsCount > 0"
            class="ml-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#C4EE2C] px-1 text-[10px] font-bold text-[#0F1E36]"
          >
            {{ bookingsCount }}
          </span>
        </button>

        <button
          type="button"
          @click="emit('book-now')"
          class="group inline-flex items-center gap-1.5"
        >
          <span class="rounded-full bg-[#C4EE2C] px-5 py-2.5 text-sm font-bold text-[#0F1E36] shadow-sm transition-all group-hover:bg-[#b5df1e]">
            Book Now
          </span>
          <span
            :class="[
              'flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45',
              scrolled ? 'bg-[#0F1E36] text-white' : 'bg-white text-[#0F1E36]'
            ]"
          >
            <ArrowDownRight class="h-4 w-4" />
          </span>
        </button>
      </div>

      <div class="flex items-center gap-2 md:hidden">
        <button
          type="button"
          @click="emit('open-bookings')"
          aria-label="My Trips"
          :class="[
            'relative flex h-9 w-9 items-center justify-center rounded-full',
            scrolled ? 'bg-slate-100 text-[#0F1E36]' : 'bg-white/20 text-white backdrop-blur-md'
          ]"
        >
          <Ticket class="h-4 w-4" />
          <span
            v-if="bookingsCount > 0"
            class="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#C4EE2C] text-[10px] font-bold text-[#0F1E36]"
          >
            {{ bookingsCount }}
          </span>
        </button>
        <button
          type="button"
          @click="mobileOpen = !mobileOpen"
          aria-label="Toggle Menu"
          :class="[
            'flex h-9 w-9 items-center justify-center rounded-full',
            scrolled ? 'bg-[#0F1E36] text-white' : 'bg-white text-[#0F1E36]'
          ]"
        >
          <X v-if="mobileOpen" class="h-4 w-4" />
          <Menu v-else class="h-4 w-4" />
        </button>
      </div>
    </div>

    <div
      v-if="mobileOpen"
      class="md:hidden border-t border-slate-100 bg-white/[0.98] backdrop-blur-xl px-4 pb-6 pt-3 shadow-xl"
    >
      <nav class="flex flex-col gap-1">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          @click="mobileOpen = false"
          class="rounded-xl px-4 py-3 text-base font-semibold text-[#0F1E36] hover:bg-[#EFF9D3]"
        >
          {{ link.label }}
        </a>
      </nav>
      <button
        type="button"
        @click="mobileOpen = false; emit('book-now')"
        class="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#C4EE2C] px-5 py-3 text-sm font-bold text-[#0F1E36]"
      >
        Book a Karnataka Tour
        <ArrowDownRight class="h-4 w-4" />
      </button>
    </div>
  </header>
</template>
