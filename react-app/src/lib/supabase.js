import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://igjgiymwhosuarqjvyuo.supabase.co';
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_jFvVUeEVkLPMI4x-ISaiGA_YbciZxrB';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : null;

/**
 * Saves a contact / custom trip inquiry to public.inquiries.
 * Note: Uses insert without select() because RLS intentionally restricts
 * SELECT on inquiries so public visitors cannot read other customers' PII.
 */
export async function saveInquiry(payload, sourceApp = 'react') {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const row = {
    full_name: payload.name.trim(),
    phone: payload.phone.trim(),
    email: payload.email?.trim() || null,
    destination: payload.destination,
    travelers_count: Math.max(1, Number(payload.guests) || 1),
    message: payload.message?.trim() || null,
    source_app: sourceApp,
    status: 'new'
  };

  const { error } = await supabase.from('inquiries').insert(row);
  if (error) {
    throw error;
  }
  return { ok: true };
}

/**
 * Saves a tour reservation / booking to public.bookings.
 * Note: Uses insert without select() because RLS intentionally restricts
 * SELECT on bookings so public visitors cannot read other travelers' PII.
 */
export async function saveBooking(record, sourceApp = 'react') {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const row = {
    booking_ref: record.id,
    package_id: record.packageId,
    package_title: record.packageTitle,
    location: record.location,
    duration: record.duration,
    travel_date: record.travelDate,
    pickup_city: record.pickupCity,
    adults: record.adults,
    children: record.children,
    room_label: record.roomLabel,
    addons: record.addons || [],
    lead_name: record.traveler.fullName.trim(),
    lead_phone: record.traveler.phone.trim(),
    lead_email: record.traveler.email.trim(),
    lead_city: record.traveler.city?.trim() || null,
    special_requests: record.traveler.notes?.trim() || null,
    gst_required: Boolean(record.traveler.gstRequired),
    gst_number: record.traveler.gstRequired
      ? record.traveler.gstNumber?.trim() || null
      : null,
    promo_code: record.promoCode || null,
    payment_option: record.paymentOption,
    payment_method: record.paymentMethod,
    grand_total: record.grandTotal,
    paid_amount: record.paidAmount,
    balance_amount: record.balanceAmount,
    status: record.status,
    source_app: sourceApp
  };

  const { error } = await supabase.from('bookings').insert(row);
  if (error) {
    throw error;
  }
  return { ok: true };
}
