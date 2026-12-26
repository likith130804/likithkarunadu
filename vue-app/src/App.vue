<script setup>
import { computed, reactive, ref, watch } from 'vue';
import { CheckCircle2 } from 'lucide-vue-next';
import Navbar from './components/Navbar.vue';
import Hero from './components/Hero.vue';
import StorySection from './components/StorySection.vue';
import DestinationStrip from './components/DestinationStrip.vue';
import PackageDeck from './components/PackageDeck.vue';
import WhyChooseUs from './components/WhyChooseUs.vue';
import PackageCatalog from './components/PackageCatalog.vue';
import TestimonialsAndFaq from './components/TestimonialsAndFaq.vue';
import ContactSection from './components/ContactSection.vue';
import Footer from './components/Footer.vue';
import PackageDetailModal from './components/PackageDetailModal.vue';
import BookingModal from './components/BookingModal.vue';
import MyBookingsDrawer from './components/MyBookingsDrawer.vue';
import { TOUR_PACKAGES } from './data/karnatakaData';

const STORAGE_KEY = 'karunadu_bookings_vue_v1';

const loadSaved = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const bookings = ref(loadSaved());
const activePackageId = ref(null);
const drawerOpen = ref(false);
const toast = ref('');

const bookingState = reactive({
  open: false,
  packageId: null,
  date: null
});

watch(
  bookings,
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  },
  { deep: true }
);

const showToast = (msg) => {
  toast.value = msg;
  setTimeout(() => {
    toast.value = '';
  }, 3600);
};

const activePackage = computed(
  () => TOUR_PACKAGES.find((p) => p.id === activePackageId.value) || null
);

const openPackageDetails = (id) => {
  activePackageId.value = id;
};

const openBooking = (id = TOUR_PACKAGES[0].id, date = null) => {
  activePackageId.value = null;
  bookingState.packageId = id;
  bookingState.date = date;
  bookingState.open = true;
};

const handleConfirmBooking = (record) => {
  bookings.value = [record, ...bookings.value];
  showToast(`Reservation ${record.id} saved to My Trips!`);
};

const handlePayBalance = (id) => {
  bookings.value = bookings.value.map((b) =>
    b.id === id
      ? { ...b, paidAmount: b.grandTotal, balanceAmount: 0, status: 'Confirmed (Paid)' }
      : b
  );
  showToast(`Full balance cleared for ${id}.`);
};

const handleCancelBooking = (id) => {
  bookings.value = bookings.value.filter((b) => b.id !== id);
  showToast(`Booking ${id} cancelled.`);
};
</script>

<template>
  <div class="min-h-screen bg-white text-[#0F1E36]">
    <Navbar
      :bookings-count="bookings.length"
      @book-now="openBooking(TOUR_PACKAGES[0].id)"
      @open-bookings="drawerOpen = true"
    />

    <main>
      <Hero @open-package="openPackageDetails" />
      <StorySection />
      <DestinationStrip @open-package="openPackageDetails" />
      <PackageDeck
        @book-package="(id) => openBooking(id)"
        @open-package="openPackageDetails"
      />
      <WhyChooseUs />
      <PackageCatalog
        @open-package="openPackageDetails"
        @book-package="(id) => openBooking(id)"
      />
      <TestimonialsAndFaq />
      <ContactSection @notify="showToast" />
    </main>

    <Footer @book-now="openBooking(TOUR_PACKAGES[0].id)" />

    <PackageDetailModal
      :pkg="activePackage"
      @close="activePackageId = null"
      @book="(id, date) => openBooking(id, date)"
    />

    <BookingModal
      :is-open="bookingState.open"
      :initial-package-id="bookingState.packageId"
      :initial-date="bookingState.date"
      @close="bookingState.open = false"
      @confirm-booking="handleConfirmBooking"
    />

    <MyBookingsDrawer
      :is-open="drawerOpen"
      :bookings="bookings"
      @close="drawerOpen = false"
      @pay-balance="handlePayBalance"
      @cancel-booking="handleCancelBooking"
    />

    <div
      v-if="toast"
      class="fixed bottom-5 right-5 z-[150] flex items-center gap-2 rounded-full bg-[#0F1E36] px-5 py-3 text-xs font-bold text-white shadow-2xl"
    >
      <CheckCircle2 class="h-4 w-4 text-[#C4EE2C]" />
      <span>{{ toast }}</span>
    </div>
  </div>
</template>
