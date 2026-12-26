<script setup>
import { reactive, ref } from 'vue';
import { ArrowDownRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-vue-next';
import { BRAND, TOUR_PACKAGES } from '../data/karnatakaData';
import { saveInquiry } from '../lib/supabase';

const emit = defineEmits(['notify']);

const form = reactive({
  name: '',
  phone: '',
  email: '',
  destination: 'Hampi Heritage Escape',
  guests: '4',
  message: ''
});
const submitted = ref(false);
const submitting = ref(false);
const errorMsg = ref('');

const handleSubmit = async () => {
  errorMsg.value = '';
  if (form.name.trim().length < 2) {
    errorMsg.value = 'Please enter your full name.';
    return;
  }
  if (form.phone.trim().length < 8) {
    errorMsg.value = 'Please enter a valid mobile number.';
    return;
  }

  submitting.value = true;
  try {
    await saveInquiry(form, 'vue');
    submitted.value = true;
    emit('notify', 'Inquiry saved! Our Bengaluru team will call you shortly.');
  } catch (err) {
    errorMsg.value =
      err?.message || 'Could not submit your inquiry right now. Please try again.';
  } finally {
    submitting.value = false;
  }
};
</script>

<template>
  <section id="contact" class="bg-slate-50/80 py-20 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
        <div class="lg:col-span-5 flex flex-col justify-between rounded-[2rem] bg-[#0F1E36] p-8 text-white sm:p-10">
          <div>
            <span class="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#C4EE2C]">
              Plan a Custom Trip
            </span>
            <h2 class="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Ready to explore Karnataka your way?
            </h2>
            <p class="mt-4 text-sm leading-relaxed text-white/75">
              Tell us your preferred dates, group size, and dream destinations. Our Indiranagar trip
              designers craft custom family tours, college treks, and corporate offsites within 4 hours.
            </p>
          </div>

          <div class="mt-10 space-y-4 text-sm">
            <div class="flex items-start gap-3">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#C4EE2C]">
                <Phone class="h-4 w-4" />
              </span>
              <div>
                <p class="text-xs text-white/60">Call / WhatsApp Desk</p>
                <p class="font-semibold">{{ BRAND.phone }} &bull; {{ BRAND.whatsapp }}</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#C4EE2C]">
                <Mail class="h-4 w-4" />
              </span>
              <div>
                <p class="text-xs text-white/60">Email Us</p>
                <p class="font-semibold">{{ BRAND.email }}</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#C4EE2C]">
                <MapPin class="h-4 w-4" />
              </span>
              <div>
                <p class="text-xs text-white/60">Bengaluru Studio</p>
                <p class="font-semibold text-white/90">{{ BRAND.address }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 rounded-[2rem] bg-white p-8 shadow-card border border-slate-100 sm:p-10">
          <div v-if="submitted" class="flex h-full flex-col items-center justify-center text-center py-10">
            <span class="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFF9D3] text-[#0F1E36]">
              <CheckCircle2 class="h-8 w-8" />
            </span>
            <h3 class="mt-5 text-2xl font-bold text-[#0F1E36]">
              Inquiry Received, {{ form.name }}!
            </h3>
            <p class="mt-2 max-w-md text-sm text-slate-600">
              Our Karnataka travel specialist will share a tailored INR quote for
              <strong>{{ form.destination }}</strong> on <strong>{{ form.phone }}</strong>.
            </p>
            <button
              type="button"
              @click="submitted = false; form.message = ''"
              class="mt-6 rounded-full bg-[#0F1E36] px-6 py-2.5 text-xs font-bold text-white"
            >
              Send Another Inquiry
            </button>
          </div>

          <form v-else @submit.prevent="handleSubmit" class="space-y-4">
            <h3 class="text-xl font-bold text-[#0F1E36]">
              Request a Free Callback &amp; Itinerary
            </h3>
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label class="mb-1.5 block text-xs font-semibold text-slate-600">Full Name *</label>
                <input
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="e.g., Arjun Rao"
                  class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                />
              </div>
              <div>
                <label class="mb-1.5 block text-xs font-semibold text-slate-600">Mobile Number (+91) *</label>
                <input
                  v-model="form.phone"
                  type="tel"
                  required
                  placeholder="+91 98XXX XXXXX"
                  class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label class="mb-1.5 block text-xs font-semibold text-slate-600">Email Address</label>
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="you@example.com"
                  class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                />
              </div>
              <div>
                <label class="mb-1.5 block text-xs font-semibold text-slate-600">Travelers Count</label>
                <input
                  v-model="form.guests"
                  type="number"
                  min="1"
                  max="60"
                  class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label class="mb-1.5 block text-xs font-semibold text-slate-600">Preferred Tour / Region</label>
              <select
                v-model="form.destination"
                class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none focus:border-[#0F1E36] focus:bg-white"
              >
                <option v-for="p in TOUR_PACKAGES" :key="p.id" :value="p.title">
                  {{ p.title }}
                </option>
                <option value="Custom Multi-City Karnataka Tour">
                  Custom Multi-City Karnataka Tour
                </option>
              </select>
            </div>

            <div>
              <label class="mb-1.5 block text-xs font-semibold text-slate-600">Dates &amp; Notes</label>
              <textarea
                v-model="form.message"
                rows="3"
                placeholder="Share travel month, pickup city, kids/senior requirements..."
                class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
              />
            </div>

            <div
              v-if="errorMsg"
              class="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700"
            >
              {{ errorMsg }}
            </div>

            <button
              type="submit"
              :disabled="submitting"
              class="group inline-flex items-center gap-1.5 pt-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span class="rounded-full bg-[#C4EE2C] px-7 py-3.5 text-sm font-bold text-[#0F1E36] transition group-hover:bg-[#b5df1e]">
                {{ submitting ? 'Saving Inquiry...' : 'Request Custom Quote' }}
              </span>
              <span class="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F1E36] text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowDownRight class="h-4 w-4" />
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
