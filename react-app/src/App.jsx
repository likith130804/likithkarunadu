import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import StorySection from './components/StorySection.jsx';
import DestinationStrip from './components/DestinationStrip.jsx';
import PackageDeck from './components/PackageDeck.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import PackageCatalog from './components/PackageCatalog.jsx';
import TestimonialsAndFaq from './components/TestimonialsAndFaq.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import PackageDetailModal from './components/PackageDetailModal.jsx';
import BookingModal from './components/BookingModal.jsx';
import MyBookingsDrawer from './components/MyBookingsDrawer.jsx';
import { TOUR_PACKAGES } from './data/karnatakaData';

const STORAGE_KEY = 'karunadu_bookings_react_v1';

export default function App() {
  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [activePackageId, setActivePackageId] = useState(null);
  const [bookingState, setBookingState] = useState({
    open: false,
    packageId: null,
    date: null
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3600);
  };

  const openPackageDetails = (packageId) => {
    setActivePackageId(packageId);
  };

  const openBooking = (packageId = TOUR_PACKAGES[0].id, date = null) => {
    setActivePackageId(null);
    setBookingState({ open: true, packageId, date });
  };

  const handleConfirmBooking = (record) => {
    setBookings((prev) => [record, ...prev]);
    showToast(`Reservation ${record.id} saved to My Trips!`);
  };

  const handlePayBalance = (id) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              paidAmount: b.grandTotal,
              balanceAmount: 0,
              status: 'Confirmed (Paid)'
            }
          : b
      )
    );
    showToast(`Full balance cleared for ${id}.`);
  };

  const handleCancelBooking = (id) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    showToast(`Booking ${id} cancelled.`);
  };

  const activePackage = TOUR_PACKAGES.find((p) => p.id === activePackageId) || null;

  return (
    <div className="min-h-screen bg-white text-[#0F1E36]">
      <Navbar
        bookingsCount={bookings.length}
        onBookNow={() => openBooking(TOUR_PACKAGES[0].id)}
        onOpenBookings={() => setDrawerOpen(true)}
      />

      <main>
        <Hero onOpenPackage={openPackageDetails} />
        <StorySection />
        <DestinationStrip onOpenPackage={openPackageDetails} />
        <PackageDeck
          onBookPackage={(id) => openBooking(id)}
          onOpenPackage={openPackageDetails}
        />
        <WhyChooseUs />
        <PackageCatalog
          onOpenPackage={openPackageDetails}
          onBookPackage={(id) => openBooking(id)}
        />
        <TestimonialsAndFaq />
        <ContactSection onNotify={showToast} />
      </main>

      <Footer onBookNow={() => openBooking(TOUR_PACKAGES[0].id)} />

      <PackageDetailModal
        pkg={activePackage}
        onClose={() => setActivePackageId(null)}
        onBook={(id, date) => openBooking(id, date)}
      />

      <BookingModal
        isOpen={bookingState.open}
        initialPackageId={bookingState.packageId}
        initialDate={bookingState.date}
        onClose={() => setBookingState({ open: false, packageId: null, date: null })}
        onConfirmBooking={handleConfirmBooking}
      />

      <MyBookingsDrawer
        isOpen={drawerOpen}
        bookings={bookings}
        onClose={() => setDrawerOpen(false)}
        onPayBalance={handlePayBalance}
        onCancelBooking={handleCancelBooking}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-[150] flex items-center gap-2 rounded-full bg-[#0F1E36] px-5 py-3 text-xs font-bold text-white shadow-2xl">
          <CheckCircle2 className="h-4 w-4 text-[#C4EE2C]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
