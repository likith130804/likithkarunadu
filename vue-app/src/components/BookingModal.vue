<script setup>
import { computed, onUnmounted, reactive, ref, watch } from 'vue';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Printer,
  ShieldCheck,
  Tag,
  X
} from 'lucide-vue-next';
import {
  ADDONS,
  PICKUP_CITIES,
  PROMO_CODES,
  ROOM_OPTIONS,
  TOUR_PACKAGES,
  formatBatchDate,
  formatINR
} from '../data/karnatakaData';
import { saveBooking } from '../lib/supabase';

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  initialPackageId: { type: String, default: null },
  initialDate: { type: String, default: null }
});

const emit = defineEmits(['close', 'confirm-booking']);

const step = ref(1);
const packageId = ref(TOUR_PACKAGES[0].id);
const travelDate = ref(TOUR_PACKAGES[0].nextBatches[0]);
const pickupCity = ref('Bengaluru');
const adults = ref(2);
const children = ref(0);
const roomId = ref('twin');
const selectedAddons = ref([]);
const promoInput = ref('');
const appliedPromo = ref(null);
const promoMessage = ref('');
const paymentOption = ref('token');
const paymentMethod = ref('upi');
const confirmedBooking = ref(null);
const submitting = ref(false);
const bookingError = ref('');

const traveler = reactive({
  fullName: '',
  email: '',
  phone: '',
  city: 'Bengaluru',
  notes: '',
  gstRequired: false,
  gstNumber: ''
});

const selectedPkg = computed(
  () => TOUR_PACKAGES.find((p) => p.id === packageId.value) || TOUR_PACKAGES[0]
);

watch(
  () => props.isOpen,
  (open) => {
    if (open) {
      const nextId = props.initialPackageId || TOUR_PACKAGES[0].id;
      const pkg = TOUR_PACKAGES.find((p) => p.id === nextId) || TOUR_PACKAGES[0];
      packageId.value = pkg.id;
      travelDate.value = props.initialDate || pkg.nextBatches[0];
      pickupCity.value = pkg.pickupCities?.[0] || 'Bengaluru';
      step.value = 1;
      confirmedBooking.value = null;
      promoMessage.value = '';
      bookingError.value = '';
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }
);

onUnmounted(() => {
  document.body.style.overflow = '';
});

const onPackageChange = () => {
  const next = TOUR_PACKAGES.find((p) => p.id === packageId.value);
  if (next) {
    travelDate.value = next.nextBatches[0];
    pickupCity.value = next.pickupCities[0] || 'Bengaluru';
  }
};

const totalGuests = computed(() => adults.value + children.value);

const pricing = computed(() => {
  const roomObj = ROOM_OPTIONS.find((r) => r.id === roomId.value) || ROOM_OPTIONS[0];
  const pickupObj = PICKUP_CITIES.find((c) => c.id === pickupCity.value) || PICKUP_CITIES[0];

  const adultFare = adults.value * selectedPkg.value.price;
  const childFare = children.value * Math.round(selectedPkg.value.price * 0.7);
  const roomUpgrade = totalGuests.value * roomObj.perPersonDelta;
  const pickupAdjustment = totalGuests.value * pickupObj.fee;
  const addonsTotal = selectedAddons.value.reduce((sum, id) => {
    const found = ADDONS.find((a) => a.id === id);
    return sum + (found ? found.price * totalGuests.value : 0);
  }, 0);

  const subtotal = Math.max(0, adultFare + childFare + roomUpgrade + pickupAdjustment + addonsTotal);
  let discount = 0;
  if (appliedPromo.value) {
    discount =
      appliedPromo.value.type === 'percent'
        ? Math.round(((adultFare + childFare) * appliedPromo.value.value) / 100)
        : appliedPromo.value.value;
  }

  const taxable = Math.max(0, subtotal - discount);
  const gst = Math.round(taxable * 0.05);
  const grandTotal = taxable + gst;
  const dueNow = paymentOption.value === 'token' ? Math.round(grandTotal * 0.25) : grandTotal;
  const balanceLater = grandTotal - dueNow;

  return {
    adultFare,
    childFare,
    roomUpgrade,
    pickupAdjustment,
    addonsTotal,
    subtotal,
    discount,
    gst,
    grandTotal,
    dueNow,
    balanceLater
  };
});

const toggleAddon = (id) => {
  const idx = selectedAddons.value.indexOf(id);
  if (idx >= 0) selectedAddons.value.splice(idx, 1);
  else selectedAddons.value.push(id);
};

const applyPromo = () => {
  const code = promoInput.value.trim().toUpperCase();
  const found = PROMO_CODES[code];
  if (!found) {
    appliedPromo.value = null;
    promoMessage.value = 'Invalid code. Try KARUNADU10, FIRSTTRIP, or GROUP5.';
    return;
  }
  if (found.minGuests && totalGuests.value < found.minGuests) {
    appliedPromo.value = null;
    promoMessage.value = `Code ${code} requires at least ${found.minGuests} travelers.`;
    return;
  }
  appliedPromo.value = { code, ...found };
  promoMessage.value = `Applied ${code}: ${found.label}`;
};

const canProceedStep2 = computed(
  () =>
    traveler.fullName.trim().length >= 2 &&
    traveler.phone.trim().length >= 8 &&
    traveler.email.includes('@')
);

const completeBooking = async () => {
  if (submitting.value) return;
  bookingError.value = '';
  const refNumber = `KRN-2027-${Math.floor(1000 + Math.random() * 9000)}`;
  const record = {
    id: refNumber,
    createdAt: new Date().toISOString(),
    packageId: selectedPkg.value.id,
    packageTitle: selectedPkg.value.title,
    location: selectedPkg.value.location,
    image: selectedPkg.value.image,
    duration: selectedPkg.value.duration,
    travelDate: travelDate.value,
    pickupCity: pickupCity.value,
    adults: adults.value,
    children: children.value,
    roomLabel: ROOM_OPTIONS.find((r) => r.id === roomId.value)?.label || 'Twin Sharing',
    addons: selectedAddons.value
      .map((id) => ADDONS.find((a) => a.id === id)?.name)
      .filter(Boolean),
    traveler: { ...traveler },
    paymentOption: paymentOption.value,
    paymentMethod: paymentMethod.value,
    promoCode: appliedPromo.value?.code || null,
    grandTotal: pricing.value.grandTotal,
    paidAmount: pricing.value.dueNow,
    balanceAmount: pricing.value.balanceLater,
    status: paymentOption.value === 'token' ? 'Reserved (25% Paid)' : 'Confirmed (Paid)'
  };

  submitting.value = true;
  try {
    await saveBooking(record, 'vue');
    confirmedBooking.value = record;
    emit('confirm-booking', record);
    step.value = 4;
  } catch (err) {
    bookingError.value =
      err?.message || 'Could not save your booking right now. Please try again.';
  } finally {
    submitting.value = false;
  }
};

const printReceipt = () => window.print();
</script>

<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-[110] flex items-end sm:items-center justify-center bg-slate-950/75 p-0 sm:p-4 backdrop-blur-sm"
    @click="emit('close')"
  >
    <div
      @click.stop
      :class="[
        'relative flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[2rem] sm:rounded-[2rem] bg-white shadow-2xl',
        step === 4 ? 'printable-receipt' : ''
      ]"
    >
      <div class="no-print flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div>
          <h2 class="text-lg font-bold text-[#0F1E36] sm:text-xl">
            {{ step === 4 ? 'Booking Confirmation' : 'Reserve Your Karnataka Tour' }}
          </h2>
          <p v-if="step < 4" class="text-xs text-slate-500">
            Step {{ step }} of 3 &bull;
            {{ step === 1 ? 'Trip Preferences' : step === 2 ? 'Traveler Details' : 'Review & Reserve' }}
          </p>
        </div>
        <button
          type="button"
          @click="emit('close')"
          aria-label="Close booking modal"
          class="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[#0F1E36] transition hover:bg-slate-200"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <div v-if="step < 4" class="no-print grid grid-cols-3 gap-1 bg-slate-50 px-6 py-2.5">
        <div
          v-for="n in 3"
          :key="n"
          :class="['h-1.5 rounded-full transition-all', n <= step ? 'bg-[#0F1E36]' : 'bg-slate-200']"
        />
      </div>

      <div class="overflow-y-auto px-6 py-6 space-y-6">
        <!-- STEP 1 -->
        <template v-if="step === 1">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-slate-600">Tour Package</label>
              <select
                v-model="packageId"
                @change="onPackageChange"
                class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0F1E36] outline-none focus:border-[#0F1E36]"
              >
                <option v-for="p in TOUR_PACKAGES" :key="p.id" :value="p.id">
                  {{ p.title }} ({{ formatINR(p.price) }})
                </option>
              </select>
            </div>
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-slate-600">Departure Date / Batch</label>
              <select
                v-model="travelDate"
                class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0F1E36] outline-none focus:border-[#0F1E36]"
              >
                <option v-for="iso in selectedPkg.nextBatches" :key="iso" :value="iso">
                  {{ formatBatchDate(iso) }}
                </option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div class="rounded-2xl border border-slate-200 p-3.5">
              <p class="text-xs font-semibold text-slate-600">Adults (12+ yrs)</p>
              <div class="mt-2 flex items-center justify-between">
                <button type="button" @click="adults = Math.max(1, adults - 1)" class="h-8 w-8 rounded-full bg-slate-100 text-lg font-bold text-[#0F1E36]">−</button>
                <span class="text-base font-extrabold text-[#0F1E36]">{{ adults }}</span>
                <button type="button" @click="adults = Math.min(16, adults + 1)" class="h-8 w-8 rounded-full bg-[#C4EE2C] text-lg font-bold text-[#0F1E36]">+</button>
              </div>
            </div>
            <div class="rounded-2xl border border-slate-200 p-3.5">
              <p class="text-xs font-semibold text-slate-600">Children (30% off)</p>
              <div class="mt-2 flex items-center justify-between">
                <button type="button" @click="children = Math.max(0, children - 1)" class="h-8 w-8 rounded-full bg-slate-100 text-lg font-bold text-[#0F1E36]">−</button>
                <span class="text-base font-extrabold text-[#0F1E36]">{{ children }}</span>
                <button type="button" @click="children = Math.min(10, children + 1)" class="h-8 w-8 rounded-full bg-[#C4EE2C] text-lg font-bold text-[#0F1E36]">+</button>
              </div>
            </div>
            <div class="rounded-2xl border border-slate-200 p-3.5">
              <label class="text-xs font-semibold text-slate-600">Pickup Hub</label>
              <select v-model="pickupCity" class="mt-2 w-full rounded-xl bg-slate-50 px-2.5 py-2 text-xs font-semibold text-[#0F1E36] outline-none">
                <option v-for="c in PICKUP_CITIES" :key="c.id" :value="c.id">
                  {{ c.id }} {{ c.fee > 0 ? `(+₹${c.fee})` : c.fee < 0 ? `(−₹${Math.abs(c.fee)})` : '(Included)' }}
                </option>
              </select>
            </div>
          </div>

          <div>
            <p class="mb-2 text-xs font-semibold text-slate-600">Room Sharing Preference</p>
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <button
                v-for="room in ROOM_OPTIONS"
                :key="room.id"
                type="button"
                @click="roomId = room.id"
                :class="[
                  'rounded-2xl border p-3.5 text-left transition',
                  roomId === room.id ? 'border-[#0F1E36] bg-[#EFF9D3]' : 'border-slate-200 bg-white hover:border-slate-300'
                ]"
              >
                <p class="text-sm font-bold text-[#0F1E36]">{{ room.label }}</p>
                <p class="mt-0.5 text-[11px] text-slate-600">{{ room.desc }}</p>
                <p class="mt-2 text-xs font-bold text-[#0F1E36]">
                  {{ room.perPersonDelta === 0 ? 'Included' : `+${formatINR(room.perPersonDelta)} / person` }}
                </p>
              </button>
            </div>
          </div>

          <div>
            <p class="mb-2 text-xs font-semibold text-slate-600">Optional Add-ons</p>
            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                v-for="addon in ADDONS"
                :key="addon.id"
                type="button"
                @click="toggleAddon(addon.id)"
                :class="[
                  'flex items-center justify-between rounded-2xl border p-3.5 text-left transition',
                  selectedAddons.includes(addon.id) ? 'border-[#0F1E36] bg-[#E3EBFE]' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                ]"
              >
                <div>
                  <p class="text-xs font-bold text-[#0F1E36]">{{ addon.name }}</p>
                  <p class="text-[11px] text-slate-600">{{ addon.desc }}</p>
                </div>
                <span class="shrink-0 ml-2 text-xs font-bold text-[#0F1E36]">+{{ formatINR(addon.price) }}</span>
              </button>
            </div>
          </div>
        </template>

        <!-- STEP 2 -->
        <div v-else-if="step === 2" class="space-y-4">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-slate-600">Lead Traveler Full Name *</label>
              <input v-model="traveler.fullName" type="text" placeholder="e.g., Priya Nair" class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white" />
            </div>
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-slate-600">Mobile Number (+91) *</label>
              <input v-model="traveler.phone" type="tel" placeholder="+91 98450 XXXXX" class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white" />
            </div>
          </div>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-slate-600">Email Address *</label>
              <input v-model="traveler.email" type="email" placeholder="name@example.com" class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white" />
            </div>
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-slate-600">Home City / State</label>
              <input v-model="traveler.city" type="text" placeholder="e.g., Hyderabad, Telangana" class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white" />
            </div>
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-slate-600">Special Requests</label>
            <textarea v-model="traveler.notes" rows="2" placeholder="Jain / pure veg meal preference, lower berth..." class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white" />
          </div>
          <label class="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer">
            <input v-model="traveler.gstRequired" type="checkbox" class="h-4 w-4 accent-[#0F1E36]" />
            <span>Need a GST Tax Invoice for corporate / business claim</span>
          </label>
          <input
            v-if="traveler.gstRequired"
            v-model="traveler.gstNumber"
            type="text"
            placeholder="Enter 15-character GSTIN"
            class="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm uppercase outline-none focus:border-[#0F1E36] focus:bg-white"
          />
        </div>

        <!-- STEP 3 -->
        <div v-else-if="step === 3" class="space-y-5">
          <div class="flex items-center gap-4 rounded-2xl bg-slate-50 p-4 border border-slate-100">
            <img :src="selectedPkg.image" :alt="selectedPkg.title" class="h-20 w-24 shrink-0 rounded-xl object-cover" />
            <div class="min-w-0">
              <p class="text-sm font-bold text-[#0F1E36] truncate">{{ selectedPkg.title }}</p>
              <p class="text-xs text-slate-600 mt-0.5">
                {{ formatBatchDate(travelDate) }} &bull; {{ totalGuests }} Traveler(s) &bull;
                {{ ROOM_OPTIONS.find((r) => r.id === roomId)?.label }}
              </p>
              <p class="text-xs text-slate-500 mt-0.5">Pickup: {{ pickupCity }}</p>
            </div>
          </div>

          <div>
            <div class="flex gap-2">
              <div class="relative flex-1">
                <Tag class="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  v-model="promoInput"
                  type="text"
                  placeholder="Promo code (try KARUNADU10)"
                  class="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-xs font-semibold uppercase outline-none focus:border-[#0F1E36]"
                />
              </div>
              <button type="button" @click="applyPromo" class="rounded-2xl bg-[#0F1E36] px-5 py-2.5 text-xs font-bold text-white">Apply</button>
            </div>
            <p v-if="promoMessage" :class="['mt-1.5 text-xs font-medium', appliedPromo ? 'text-emerald-700' : 'text-rose-600']">
              {{ promoMessage }}
            </p>
          </div>

          <div class="rounded-2xl border border-slate-200 p-4 space-y-2 text-xs sm:text-sm">
            <div class="flex justify-between text-slate-600">
              <span>Adults ({{ adults }} &times; {{ formatINR(selectedPkg.price) }})</span>
              <span class="font-semibold text-[#0F1E36]">{{ formatINR(pricing.adultFare) }}</span>
            </div>
            <div v-if="children > 0" class="flex justify-between text-slate-600">
              <span>Children ({{ children }})</span>
              <span class="font-semibold text-[#0F1E36]">{{ formatINR(pricing.childFare) }}</span>
            </div>
            <div v-if="pricing.roomUpgrade > 0" class="flex justify-between text-slate-600">
              <span>Room Upgrade</span>
              <span class="font-semibold text-[#0F1E36]">{{ formatINR(pricing.roomUpgrade) }}</span>
            </div>
            <div v-if="pricing.pickupAdjustment !== 0" class="flex justify-between text-slate-600">
              <span>Pickup Adjustment ({{ pickupCity }})</span>
              <span class="font-semibold text-[#0F1E36]">
                {{ pricing.pickupAdjustment > 0 ? `+${formatINR(pricing.pickupAdjustment)}` : `−${formatINR(Math.abs(pricing.pickupAdjustment))}` }}
              </span>
            </div>
            <div v-if="pricing.addonsTotal > 0" class="flex justify-between text-slate-600">
              <span>Optional Add-ons</span>
              <span class="font-semibold text-[#0F1E36]">{{ formatINR(pricing.addonsTotal) }}</span>
            </div>
            <div v-if="pricing.discount > 0" class="flex justify-between text-emerald-700 font-semibold">
              <span>Discount ({{ appliedPromo.code }})</span>
              <span>−{{ formatINR(pricing.discount) }}</span>
            </div>
            <div class="flex justify-between text-slate-600">
              <span>GST (5%)</span>
              <span class="font-semibold text-[#0F1E36]">{{ formatINR(pricing.gst) }}</span>
            </div>
            <div class="border-t border-slate-200 pt-2.5 flex justify-between text-base font-extrabold text-[#0F1E36]">
              <span>Total Package Fare</span>
              <span>{{ formatINR(pricing.grandTotal) }}</span>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              @click="paymentOption = 'token'"
              :class="[
                'rounded-2xl border p-4 text-left transition',
                paymentOption === 'token' ? 'border-[#0F1E36] bg-[#EFF9D3]' : 'border-slate-200 bg-white'
              ]"
            >
              <p class="text-xs font-bold uppercase tracking-wider text-emerald-800">Most Popular</p>
              <p class="mt-1 text-sm font-bold text-[#0F1E36]">Reserve with 25% Token</p>
              <p class="mt-0.5 text-lg font-extrabold text-[#0F1E36]">{{ formatINR(Math.round(pricing.grandTotal * 0.25)) }} now</p>
            </button>
            <button
              type="button"
              @click="paymentOption = 'full'"
              :class="[
                'rounded-2xl border p-4 text-left transition',
                paymentOption === 'full' ? 'border-[#0F1E36] bg-[#E3EBFE]' : 'border-slate-200 bg-white'
              ]"
            >
              <p class="text-xs font-bold uppercase tracking-wider text-slate-500">Zero Dues Later</p>
              <p class="mt-1 text-sm font-bold text-[#0F1E36]">Pay Full Amount</p>
              <p class="mt-0.5 text-lg font-extrabold text-[#0F1E36]">{{ formatINR(pricing.grandTotal) }} now</p>
            </button>
          </div>

          <div>
            <p class="mb-2 text-xs font-semibold text-slate-600">Payment Method (Simulated Demo)</p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="m in [{ id: 'upi', label: 'UPI (GPay / PhonePe)' }, { id: 'card', label: 'Credit / Debit Card' }, { id: 'netbanking', label: 'Net Banking' }]"
                :key="m.id"
                type="button"
                @click="paymentMethod = m.id"
                :class="[
                  'rounded-full px-4 py-2 text-xs font-semibold transition',
                  paymentMethod === m.id ? 'bg-[#0F1E36] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                ]"
              >
                {{ m.label }}
              </button>
            </div>
          </div>

          <div class="flex items-center gap-2 text-[11px] text-slate-500">
            <ShieldCheck class="h-4 w-4 text-emerald-600 shrink-0" />
            <span>Demo payment simulator — reservation details are securely saved to our Supabase backend &amp; My Trips.</span>
          </div>

          <div
            v-if="bookingError"
            class="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700"
          >
            {{ bookingError }}
          </div>
        </div>

        <!-- STEP 4 -->
        <div v-else-if="step === 4 && confirmedBooking" class="space-y-5 text-center sm:text-left">
          <div class="flex flex-col sm:flex-row items-center gap-4 rounded-3xl bg-[#EFF9D3] p-6">
            <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0F1E36] text-[#C4EE2C]">
              <CheckCircle2 class="h-8 w-8" />
            </span>
            <div>
              <p class="text-xs font-bold uppercase tracking-wider text-emerald-800">{{ confirmedBooking.status }}</p>
              <h3 class="text-2xl font-extrabold text-[#0F1E36]">
                You're going to {{ confirmedBooking.location.split(',')[0] }}!
              </h3>
              <p class="text-xs text-slate-700 mt-1">
                Reservation ID: <strong class="font-mono text-[#0F1E36]">{{ confirmedBooking.id }}</strong>
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-2xl border border-slate-200 p-5 text-xs sm:text-sm">
            <div>
              <p class="text-slate-400">Package</p>
              <p class="font-bold text-[#0F1E36]">{{ confirmedBooking.packageTitle }}</p>
            </div>
            <div>
              <p class="text-slate-400">Departure Date</p>
              <p class="font-bold text-[#0F1E36]">{{ formatBatchDate(confirmedBooking.travelDate) }}</p>
            </div>
            <div>
              <p class="text-slate-400">Lead Traveler</p>
              <p class="font-bold text-[#0F1E36]">{{ confirmedBooking.traveler.fullName }}</p>
            </div>
            <div>
              <p class="text-slate-400">Travelers &amp; Stay</p>
              <p class="font-bold text-[#0F1E36]">
                {{ confirmedBooking.adults }}A
                <template v-if="confirmedBooking.children > 0"> {{ confirmedBooking.children }}C</template>
                &bull; {{ confirmedBooking.roomLabel }}
              </p>
            </div>
            <div>
              <p class="text-slate-400">Paid Today</p>
              <p class="font-bold text-emerald-700">{{ formatINR(confirmedBooking.paidAmount) }}</p>
            </div>
            <div>
              <p class="text-slate-400">Balance Due</p>
              <p class="font-bold text-[#0F1E36]">{{ formatINR(confirmedBooking.balanceAmount) }}</p>
            </div>
          </div>

          <div class="no-print flex flex-wrap items-center justify-center sm:justify-between gap-3">
            <button
              type="button"
              @click="printReceipt"
              class="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-xs font-bold text-[#0F1E36] hover:bg-slate-50"
            >
              <Printer class="h-4 w-4" />
              Print / Save Receipt
            </button>
            <button
              type="button"
              @click="emit('close')"
              class="rounded-full bg-[#C4EE2C] px-7 py-2.5 text-xs font-bold text-[#0F1E36] hover:bg-[#b5df1e]"
            >
              Done
            </button>
          </div>
        </div>
      </div>

      <div
        v-if="step < 4"
        class="no-print flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-white px-6 py-4"
      >
        <div>
          <p class="text-[11px] text-slate-500">
            {{ step === 3 && paymentOption === 'token' ? 'Token payable now' : 'Estimated total (incl. GST)' }}
          </p>
          <p class="text-xl font-extrabold text-[#0F1E36] sm:text-2xl">
            {{ formatINR(step === 3 ? pricing.dueNow : pricing.grandTotal) }}
          </p>
        </div>

        <div class="flex items-center gap-2">
          <button
            v-if="step > 1"
            type="button"
            @click="step -= 1"
            class="inline-flex items-center gap-1 rounded-full border border-slate-200 px-4 py-2.5 text-xs font-bold text-[#0F1E36] hover:bg-slate-100"
          >
            <ChevronLeft class="h-4 w-4" />
            Back
          </button>

          <button
            v-if="step === 1"
            type="button"
            @click="step = 2"
            class="inline-flex items-center gap-1 rounded-full bg-[#0F1E36] px-6 py-3 text-xs font-bold text-white hover:bg-[#192E50]"
          >
            Traveler Details
            <ChevronRight class="h-4 w-4" />
          </button>

          <button
            v-else-if="step === 2"
            type="button"
            :disabled="!canProceedStep2"
            @click="step = 3"
            :class="[
              'inline-flex items-center gap-1 rounded-full px-6 py-3 text-xs font-bold transition',
              canProceedStep2 ? 'bg-[#0F1E36] text-white hover:bg-[#192E50]' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            ]"
          >
            Review &amp; Pay
            <ChevronRight class="h-4 w-4" />
          </button>

          <button
            v-else-if="step === 3"
            type="button"
            :disabled="submitting"
            @click="completeBooking"
            class="rounded-full bg-[#C4EE2C] px-7 py-3 text-xs font-bold text-[#0F1E36] shadow-md transition hover:bg-[#b5df1e] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {{ submitting ? 'Saving Reservation...' : `Confirm & Pay ${formatINR(pricing.dueNow)}` }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
