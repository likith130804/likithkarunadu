<script setup>
import { Calendar, CheckCircle2, Ticket, Trash2, X } from 'lucide-vue-next';
import { formatBatchDate, formatINR } from '../data/karnatakaData';

defineProps({
  isOpen: { type: Boolean, default: false },
  bookings: { type: Array, default: () => [] }
});

const emit = defineEmits(['close', 'pay-balance', 'cancel-booking']);
</script>

<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-[120] flex justify-end bg-slate-950/60 backdrop-blur-sm"
    @click="emit('close')"
  >
    <div
      @click.stop
      class="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
    >
      <div class="flex items-center justify-between border-b border-slate-100 px-6 py-5">
        <div class="flex items-center gap-2.5">
          <span class="flex h-9 w-9 items-center justify-center rounded-full bg-[#EFF9D3] text-[#0F1E36]">
            <Ticket class="h-4 w-4" />
          </span>
          <div>
            <h2 class="text-lg font-bold text-[#0F1E36]">My Trips</h2>
            <p class="text-xs text-slate-500">{{ bookings.length }} reservation(s) saved</p>
          </div>
        </div>
        <button
          type="button"
          @click="emit('close')"
          aria-label="Close drawer"
          class="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[#0F1E36] hover:bg-slate-200"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <div class="flex-1 overflow-y-auto p-6 space-y-4">
        <div
          v-if="bookings.length === 0"
          class="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center"
        >
          <Ticket class="mx-auto h-10 w-10 text-slate-300" />
          <p class="mt-3 text-sm font-bold text-[#0F1E36]">No reservations yet</p>
          <p class="mt-1 text-xs text-slate-500">
            Book any Karnataka tour with a 25% token and it will appear right here.
          </p>
        </div>

        <div
          v-for="b in bookings"
          :key="b.id"
          class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
        >
          <div class="flex gap-3 p-4">
            <img :src="b.image" :alt="b.packageTitle" class="h-20 w-20 shrink-0 rounded-2xl object-cover" />
            <div class="min-w-0 flex-1">
              <span
                :class="[
                  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold',
                  b.balanceAmount === 0 ? 'bg-[#EFF9D3] text-[#0F1E36]' : 'bg-[#FBE1D4] text-[#0F1E36]'
                ]"
              >
                <CheckCircle2 class="h-3 w-3" />
                {{ b.status }}
              </span>
              <h3 class="mt-1 truncate text-sm font-bold text-[#0F1E36]">{{ b.packageTitle }}</h3>
              <p class="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                <Calendar class="h-3 w-3" />
                {{ formatBatchDate(b.travelDate) }} &bull; {{ b.adults + b.children }} guests
              </p>
              <p class="mt-0.5 font-mono text-[10px] text-slate-400">{{ b.id }}</p>
            </div>
          </div>

          <div class="border-t border-slate-100 bg-slate-50/70 px-4 py-3 flex items-center justify-between gap-2 text-xs">
            <div>
              <span class="text-slate-500">Paid:</span>
              <strong class="ml-1 text-emerald-700">{{ formatINR(b.paidAmount) }}</strong>
              <template v-if="b.balanceAmount > 0">
                <span class="mx-1.5 text-slate-300">|</span>
                <span class="text-slate-500">Due:</span>
                <strong class="ml-1 text-[#0F1E36]">{{ formatINR(b.balanceAmount) }}</strong>
              </template>
            </div>

            <div class="flex items-center gap-1.5">
              <button
                v-if="b.balanceAmount > 0"
                type="button"
                @click="emit('pay-balance', b.id)"
                class="rounded-full bg-[#C4EE2C] px-3 py-1.5 text-[11px] font-bold text-[#0F1E36] hover:bg-[#b5df1e]"
              >
                Pay Due
              </button>
              <button
                type="button"
                @click="emit('cancel-booking', b.id)"
                aria-label="Cancel booking"
                class="flex h-7 w-7 items-center justify-center rounded-full bg-white text-rose-500 border border-slate-200 hover:bg-rose-50"
              >
                <Trash2 class="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
