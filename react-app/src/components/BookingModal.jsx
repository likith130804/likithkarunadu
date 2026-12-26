import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Printer,
  ShieldCheck,
  Tag,
  X
} from 'lucide-react';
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

export default function BookingModal({
  isOpen,
  initialPackageId,
  initialDate,
  onClose,
  onConfirmBooking
}) {
  const [step, setStep] = useState(1);
  const [packageId, setPackageId] = useState(initialPackageId || TOUR_PACKAGES[0].id);
  const [travelDate, setTravelDate] = useState(initialDate || TOUR_PACKAGES[0].nextBatches[0]);
  const [pickupCity, setPickupCity] = useState('Bengaluru');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomId, setRoomId] = useState('twin');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoMessage, setPromoMessage] = useState('');
  const [paymentOption, setPaymentOption] = useState('token'); // token (25%) | full
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [traveler, setTraveler] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: 'Bengaluru',
    emergencyContact: '',
    notes: '',
    gstRequired: false,
    gstNumber: ''
  });
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState('');

  const selectedPkg = useMemo(
    () => TOUR_PACKAGES.find((p) => p.id === packageId) || TOUR_PACKAGES[0],
    [packageId]
  );

  useEffect(() => {
    if (isOpen) {
      const nextId = initialPackageId || TOUR_PACKAGES[0].id;
      const pkg = TOUR_PACKAGES.find((p) => p.id === nextId) || TOUR_PACKAGES[0];
      setPackageId(pkg.id);
      setTravelDate(initialDate || pkg.nextBatches[0]);
      setPickupCity(pkg.pickupCities?.[0] || 'Bengaluru');
      setStep(1);
      setConfirmedBooking(null);
      setPromoMessage('');
      setBookingError('');
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialPackageId, initialDate]);

  const totalGuests = adults + children;

  const pricing = useMemo(() => {
    const roomObj = ROOM_OPTIONS.find((r) => r.id === roomId) || ROOM_OPTIONS[0];
    const pickupObj = PICKUP_CITIES.find((c) => c.id === pickupCity) || PICKUP_CITIES[0];

    const adultFare = adults * selectedPkg.price;
    const childFare = children * Math.round(selectedPkg.price * 0.7);
    const roomUpgrade = totalGuests * roomObj.perPersonDelta;
    const pickupAdjustment = totalGuests * pickupObj.fee;
    const addonsTotal = selectedAddons.reduce((sum, id) => {
      const found = ADDONS.find((a) => a.id === id);
      return sum + (found ? found.price * totalGuests : 0);
    }, 0);

    const subtotal = Math.max(0, adultFare + childFare + roomUpgrade + pickupAdjustment + addonsTotal);

    let discount = 0;
    if (appliedPromo) {
      if (appliedPromo.type === 'percent') {
        discount = Math.round(((adultFare + childFare) * appliedPromo.value) / 100);
      } else {
        discount = appliedPromo.value;
      }
    }

    const taxable = Math.max(0, subtotal - discount);
    const gst = Math.round(taxable * 0.05);
    const grandTotal = taxable + gst;
    const dueNow = paymentOption === 'token' ? Math.round(grandTotal * 0.25) : grandTotal;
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
  }, [selectedPkg, adults, children, totalGuests, roomId, pickupCity, selectedAddons, appliedPromo, paymentOption]);

  if (!isOpen) return null;

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    const found = PROMO_CODES[code];
    if (!found) {
      setAppliedPromo(null);
      setPromoMessage('Invalid code. Try KARUNADU10, FIRSTTRIP, or GROUP5.');
      return;
    }
    if (found.minGuests && totalGuests < found.minGuests) {
      setAppliedPromo(null);
      setPromoMessage(`Code ${code} requires at least ${found.minGuests} travelers.`);
      return;
    }
    setAppliedPromo({ code, ...found });
    setPromoMessage(`Applied ${code}: ${found.label}`);
  };

  const canProceedStep2 =
    traveler.fullName.trim().length >= 2 &&
    traveler.phone.trim().length >= 8 &&
    traveler.email.includes('@');

  const handleCompleteBooking = async () => {
    if (submitting) return;
    setBookingError('');
    const refNumber = `KRN-2027-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      id: refNumber,
      createdAt: new Date().toISOString(),
      packageId: selectedPkg.id,
      packageTitle: selectedPkg.title,
      location: selectedPkg.location,
      image: selectedPkg.image,
      duration: selectedPkg.duration,
      travelDate,
      pickupCity,
      adults,
      children,
      roomLabel: ROOM_OPTIONS.find((r) => r.id === roomId)?.label || 'Twin Sharing',
      addons: selectedAddons.map((id) => ADDONS.find((a) => a.id === id)?.name).filter(Boolean),
      traveler,
      paymentOption,
      paymentMethod,
      promoCode: appliedPromo?.code || null,
      grandTotal: pricing.grandTotal,
      paidAmount: pricing.dueNow,
      balanceAmount: pricing.balanceLater,
      status: paymentOption === 'token' ? 'Reserved (25% Paid)' : 'Confirmed (Paid)'
    };

    setSubmitting(true);
    try {
      await saveBooking(record, 'react');
      setConfirmedBooking(record);
      onConfirmBooking(record);
      setStep(4);
    } catch (err) {
      setBookingError(
        err?.message || 'Could not save your booking right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center bg-slate-950/75 p-0 sm:p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[2rem] sm:rounded-[2rem] bg-white shadow-2xl ${
          step === 4 ? 'printable-receipt' : ''
        }`}
      >
        {/* Modal Top Header */}
        <div className="no-print flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-[#0F1E36] sm:text-xl">
              {step === 4 ? 'Booking Confirmation' : 'Reserve Your Karnataka Tour'}
            </h2>
            {step < 4 && (
              <p className="text-xs text-slate-500">
                Step {step} of 3 &bull;{' '}
                {step === 1
                  ? 'Trip Preferences'
                  : step === 2
                  ? 'Traveler Details'
                  : 'Review & Reserve'}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[#0F1E36] transition hover:bg-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Stepper Bar */}
        {step < 4 && (
          <div className="no-print grid grid-cols-3 gap-1 bg-slate-50 px-6 py-2.5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className={`h-1.5 rounded-full transition-all ${
                  n <= step ? 'bg-[#0F1E36]' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
        )}

        {/* Modal Body */}
        <div className="overflow-y-auto px-6 py-6 space-y-6">
          {/* STEP 1 */}
          {step === 1 && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Tour Package
                  </label>
                  <select
                    value={packageId}
                    onChange={(e) => {
                      const next = TOUR_PACKAGES.find((p) => p.id === e.target.value);
                      setPackageId(e.target.value);
                      if (next) {
                        setTravelDate(next.nextBatches[0]);
                        setPickupCity(next.pickupCities[0] || 'Bengaluru');
                      }
                    }}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0F1E36] outline-none focus:border-[#0F1E36]"
                  >
                    {TOUR_PACKAGES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} ({formatINR(p.price)})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Departure Date / Batch
                  </label>
                  <select
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0F1E36] outline-none focus:border-[#0F1E36]"
                  >
                    {selectedPkg.nextBatches.map((iso) => (
                      <option key={iso} value={iso}>
                        {formatBatchDate(iso)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guests & Pickup */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 p-3.5">
                  <p className="text-xs font-semibold text-slate-600">Adults (12+ yrs)</p>
                  <div className="mt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setAdults((v) => Math.max(1, v - 1))}
                      className="h-8 w-8 rounded-full bg-slate-100 text-lg font-bold text-[#0F1E36]"
                    >
                      −
                    </button>
                    <span className="text-base font-extrabold text-[#0F1E36]">{adults}</span>
                    <button
                      type="button"
                      onClick={() => setAdults((v) => Math.min(16, v + 1))}
                      className="h-8 w-8 rounded-full bg-[#C4EE2C] text-lg font-bold text-[#0F1E36]"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-3.5">
                  <p className="text-xs font-semibold text-slate-600">Children (30% off)</p>
                  <div className="mt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setChildren((v) => Math.max(0, v - 1))}
                      className="h-8 w-8 rounded-full bg-slate-100 text-lg font-bold text-[#0F1E36]"
                    >
                      −
                    </button>
                    <span className="text-base font-extrabold text-[#0F1E36]">{children}</span>
                    <button
                      type="button"
                      onClick={() => setChildren((v) => Math.min(10, v + 1))}
                      className="h-8 w-8 rounded-full bg-[#C4EE2C] text-lg font-bold text-[#0F1E36]"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 p-3.5">
                  <label className="text-xs font-semibold text-slate-600">Pickup Hub</label>
                  <select
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    className="mt-2 w-full rounded-xl bg-slate-50 px-2.5 py-2 text-xs font-semibold text-[#0F1E36] outline-none"
                  >
                    {PICKUP_CITIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.id} {c.fee > 0 ? `(+₹${c.fee})` : c.fee < 0 ? `(−₹${Math.abs(c.fee)})` : '(Included)'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Room Options */}
              <div>
                <p className="mb-2 text-xs font-semibold text-slate-600">Room Sharing Preference</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {ROOM_OPTIONS.map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setRoomId(room.id)}
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        roomId === room.id
                          ? 'border-[#0F1E36] bg-[#EFF9D3]'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <p className="text-sm font-bold text-[#0F1E36]">{room.label}</p>
                      <p className="mt-0.5 text-[11px] text-slate-600">{room.desc}</p>
                      <p className="mt-2 text-xs font-bold text-[#0F1E36]">
                        {room.perPersonDelta === 0 ? 'Included' : `+${formatINR(room.perPersonDelta)} / person`}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional Add-ons */}
              <div>
                <p className="mb-2 text-xs font-semibold text-slate-600">Optional Add-ons</p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex items-center justify-between rounded-2xl border p-3.5 text-left transition ${
                          active
                            ? 'border-[#0F1E36] bg-[#E3EBFE]'
                            : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold text-[#0F1E36]">{addon.name}</p>
                          <p className="text-[11px] text-slate-600">{addon.desc}</p>
                        </div>
                        <span className="shrink-0 ml-2 text-xs font-bold text-[#0F1E36]">
                          +{formatINR(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Lead Traveler Full Name *
                  </label>
                  <input
                    type="text"
                    value={traveler.fullName}
                    onChange={(e) => setTraveler({ ...traveler, fullName: e.target.value })}
                    placeholder="e.g., Priya Nair"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Mobile Number (+91) *
                  </label>
                  <input
                    type="tel"
                    value={traveler.phone}
                    onChange={(e) => setTraveler({ ...traveler, phone: e.target.value })}
                    placeholder="+91 98450 XXXXX"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={traveler.email}
                    onChange={(e) => setTraveler({ ...traveler, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Home City / State
                  </label>
                  <input
                    type="text"
                    value={traveler.city}
                    onChange={(e) => setTraveler({ ...traveler, city: e.target.value })}
                    placeholder="e.g., Hyderabad, Telangana"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Special Requests (Food preference, senior citizen, anniversary...)
                </label>
                <textarea
                  rows="2"
                  value={traveler.notes}
                  onChange={(e) => setTraveler({ ...traveler, notes: e.target.value })}
                  placeholder="Jain / pure veg meal preference, lower berth, birthday cake..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={traveler.gstRequired}
                  onChange={(e) => setTraveler({ ...traveler, gstRequired: e.target.checked })}
                  className="h-4 w-4 accent-[#0F1E36]"
                />
                <span>Need a GST Tax Invoice for corporate / business claim</span>
              </label>

              {traveler.gstRequired && (
                <input
                  type="text"
                  value={traveler.gstNumber}
                  onChange={(e) => setTraveler({ ...traveler, gstNumber: e.target.value.toUpperCase() })}
                  placeholder="Enter 15-character GSTIN (e.g., 29ABCDE1234F1Z5)"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm uppercase outline-none focus:border-[#0F1E36] focus:bg-white"
                />
              )}
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-5">
              {/* Summary Card */}
              <div className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4 border border-slate-100">
                <img
                  src={selectedPkg.image}
                  alt={selectedPkg.title}
                  className="h-20 w-24 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0F1E36] truncate">{selectedPkg.title}</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {formatBatchDate(travelDate)} &bull; {totalGuests} Traveler(s) &bull;{' '}
                    {ROOM_OPTIONS.find((r) => r.id === roomId)?.label}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Pickup: {pickupCity}</p>
                </div>
              </div>

              {/* Promo Code */}
              <div>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try KARUNADU10)"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3 text-xs font-semibold uppercase outline-none focus:border-[#0F1E36]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={applyPromo}
                    className="rounded-2xl bg-[#0F1E36] px-5 py-2.5 text-xs font-bold text-white"
                  >
                    Apply
                  </button>
                </div>
                {promoMessage && (
                  <p className={`mt-1.5 text-xs font-medium ${appliedPromo ? 'text-emerald-700' : 'text-rose-600'}`}>
                    {promoMessage}
                  </p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="rounded-2xl border border-slate-200 p-4 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Adults ({adults} &times; {formatINR(selectedPkg.price)})</span>
                  <span className="font-semibold text-[#0F1E36]">{formatINR(pricing.adultFare)}</span>
                </div>
                {children > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Children ({children})</span>
                    <span className="font-semibold text-[#0F1E36]">{formatINR(pricing.childFare)}</span>
                  </div>
                )}
                {pricing.roomUpgrade > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Room Upgrade</span>
                    <span className="font-semibold text-[#0F1E36]">{formatINR(pricing.roomUpgrade)}</span>
                  </div>
                )}
                {pricing.pickupAdjustment !== 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Pickup Adjustment ({pickupCity})</span>
                    <span className="font-semibold text-[#0F1E36]">
                      {pricing.pickupAdjustment > 0 ? `+${formatINR(pricing.pickupAdjustment)}` : `−${formatINR(Math.abs(pricing.pickupAdjustment))}`}
                    </span>
                  </div>
                )}
                {pricing.addonsTotal > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Optional Add-ons</span>
                    <span className="font-semibold text-[#0F1E36]">{formatINR(pricing.addonsTotal)}</span>
                  </div>
                )}
                {pricing.discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount ({appliedPromo.code})</span>
                    <span>−{formatINR(pricing.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>GST (5%)</span>
                  <span className="font-semibold text-[#0F1E36]">{formatINR(pricing.gst)}</span>
                </div>
                <div className="border-t border-slate-200 pt-2.5 flex justify-between text-base font-extrabold text-[#0F1E36]">
                  <span>Total Package Fare</span>
                  <span>{formatINR(pricing.grandTotal)}</span>
                </div>
              </div>

              {/* Payment Plan */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPaymentOption('token')}
                  className={`rounded-2xl border p-4 text-left transition ${
                    paymentOption === 'token'
                      ? 'border-[#0F1E36] bg-[#EFF9D3]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    Most Popular
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F1E36]">Reserve with 25% Token</p>
                  <p className="mt-0.5 text-lg font-extrabold text-[#0F1E36]">
                    {formatINR(Math.round(pricing.grandTotal * 0.25))} now
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentOption('full')}
                  className={`rounded-2xl border p-4 text-left transition ${
                    paymentOption === 'full'
                      ? 'border-[#0F1E36] bg-[#E3EBFE]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Zero Dues Later
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F1E36]">Pay Full Amount</p>
                  <p className="mt-0.5 text-lg font-extrabold text-[#0F1E36]">
                    {formatINR(pricing.grandTotal)} now
                  </p>
                </button>
              </div>

              {/* Method */}
              <div>
                <p className="mb-2 text-xs font-semibold text-slate-600">Payment Method (Simulated Demo)</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'upi', label: 'UPI (GPay / PhonePe)' },
                    { id: 'card', label: 'Credit / Debit Card' },
                    { id: 'netbanking', label: 'Net Banking' }
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                        paymentMethod === m.id
                          ? 'bg-[#0F1E36] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Demo payment simulator — reservation details are securely saved to our Supabase backend &amp; My Trips.</span>
              </div>

              {bookingError && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                  {bookingError}
                </div>
              )}
            </div>
          )}

          {/* STEP 4: CONFIRMATION RECEIPT */}
          {step === 4 && confirmedBooking && (
            <div className="space-y-5 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-4 rounded-3xl bg-[#EFF9D3] p-6">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0F1E36] text-[#C4EE2C]">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    {confirmedBooking.status}
                  </p>
                  <h3 className="text-2xl font-extrabold text-[#0F1E36]">
                    You&apos;re going to {confirmedBooking.location.split(',')[0]}!
                  </h3>
                  <p className="text-xs text-slate-700 mt-1">
                    Reservation ID: <strong className="font-mono text-[#0F1E36]">{confirmedBooking.id}</strong>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-2xl border border-slate-200 p-5 text-xs sm:text-sm">
                <div>
                  <p className="text-slate-400">Package</p>
                  <p className="font-bold text-[#0F1E36]">{confirmedBooking.packageTitle}</p>
                </div>
                <div>
                  <p className="text-slate-400">Departure Date</p>
                  <p className="font-bold text-[#0F1E36]">{formatBatchDate(confirmedBooking.travelDate)}</p>
                </div>
                <div>
                  <p className="text-slate-400">Lead Traveler</p>
                  <p className="font-bold text-[#0F1E36]">{confirmedBooking.traveler.fullName}</p>
                </div>
                <div>
                  <p className="text-slate-400">Travelers &amp; Stay</p>
                  <p className="font-bold text-[#0F1E36]">
                    {confirmedBooking.adults}A {confirmedBooking.children > 0 ? `${confirmedBooking.children}C` : ''} &bull; {confirmedBooking.roomLabel}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">Paid Today</p>
                  <p className="font-bold text-emerald-700">{formatINR(confirmedBooking.paidAmount)}</p>
                </div>
                <div>
                  <p className="text-slate-400">Balance Due</p>
                  <p className="font-bold text-[#0F1E36]">{formatINR(confirmedBooking.balanceAmount)}</p>
                </div>
              </div>

              <div className="no-print flex flex-wrap items-center justify-center sm:justify-between gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-xs font-bold text-[#0F1E36] hover:bg-slate-50"
                >
                  <Printer className="h-4 w-4" />
                  Print / Save Receipt
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full bg-[#C4EE2C] px-7 py-2.5 text-xs font-bold text-[#0F1E36] hover:bg-[#b5df1e]"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer Bar */}
        {step < 4 && (
          <div className="no-print flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-white px-6 py-4">
            <div>
              <p className="text-[11px] text-slate-500">
                {step === 3 && paymentOption === 'token' ? 'Token payable now' : 'Estimated total (incl. GST)'}
              </p>
              <p className="text-xl font-extrabold text-[#0F1E36] sm:text-2xl">
                {formatINR(step === 3 ? pricing.dueNow : pricing.grandTotal)}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-4 py-2.5 text-xs font-bold text-[#0F1E36] hover:bg-slate-100"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </button>
              )}

              {step === 1 && (
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#0F1E36] px-6 py-3 text-xs font-bold text-white hover:bg-[#192E50]"
                >
                  Traveler Details
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}

              {step === 2 && (
                <button
                  type="button"
                  disabled={!canProceedStep2}
                  onClick={() => setStep(3)}
                  className={`inline-flex items-center gap-1 rounded-full px-6 py-3 text-xs font-bold transition ${
                    canProceedStep2
                      ? 'bg-[#0F1E36] text-white hover:bg-[#192E50]'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Review &amp; Pay
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}

              {step === 3 && (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleCompleteBooking}
                  className="rounded-full bg-[#C4EE2C] px-7 py-3 text-xs font-bold text-[#0F1E36] shadow-md transition hover:bg-[#b5df1e] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Saving Reservation...' : `Confirm & Pay ${formatINR(pricing.dueNow)}`}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
