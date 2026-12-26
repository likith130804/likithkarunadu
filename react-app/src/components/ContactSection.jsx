import React, { useState } from 'react';
import { ArrowDownRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, TOUR_PACKAGES } from '../data/karnatakaData';
import { saveInquiry } from '../lib/supabase';

export default function ContactSection({ onNotify }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    destination: 'Hampi Heritage Escape',
    guests: '4',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (form.name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (form.phone.trim().length < 8) {
      setErrorMsg('Please enter a valid mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      await saveInquiry(form, 'react');
      setSubmitted(true);
      onNotify?.('Inquiry saved! Our Bengaluru team will call you shortly.');
    } catch (err) {
      setErrorMsg(
        err?.message || 'Could not submit your inquiry right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-slate-50/80 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
          {/* Info Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-[2rem] bg-[#0F1E36] p-8 text-white sm:p-10">
            <div>
              <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#C4EE2C]">
                Plan a Custom Trip
              </span>
              <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Ready to explore Karnataka your way?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                Tell us your preferred dates, group size, and dream destinations. Our Indiranagar
                trip designers craft custom family tours, college treks, and corporate offsites
                within 4 hours.
              </p>
            </div>

            <div className="mt-10 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#C4EE2C]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-white/60">Call / WhatsApp Desk</p>
                  <p className="font-semibold">{BRAND.phone} &bull; {BRAND.whatsapp}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#C4EE2C]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-white/60">Email Us</p>
                  <p className="font-semibold">{BRAND.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#C4EE2C]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-white/60">Bengaluru Studio</p>
                  <p className="font-semibold text-white/90">{BRAND.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Panel */}
          <div className="lg:col-span-7 rounded-[2rem] bg-white p-8 shadow-card border border-slate-100 sm:p-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center text-center py-10">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFF9D3] text-[#0F1E36]">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-[#0F1E36]">
                  Inquiry Received, {form.name}!
                </h3>
                <p className="mt-2 max-w-md text-sm text-slate-600">
                  Our Karnataka travel specialist will share a tailored INR quote for{' '}
                  <strong>{form.destination}</strong> on <strong>{form.phone}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ ...form, message: '' });
                  }}
                  className="mt-6 rounded-full bg-[#0F1E36] px-6 py-2.5 text-xs font-bold text-white"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-[#0F1E36]">
                  Request a Free Callback &amp; Itinerary
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g., Arjun Rao"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Mobile Number (+91) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                      Travelers Count
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="60"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Preferred Tour / Region
                  </label>
                  <select
                    value={form.destination}
                    onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none focus:border-[#0F1E36] focus:bg-white"
                  >
                    {TOUR_PACKAGES.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                    <option value="Custom Multi-City Karnataka Tour">
                      Custom Multi-City Karnataka Tour
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Dates &amp; Notes
                  </label>
                  <textarea
                    rows="3"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share travel month, pickup city, kids/senior requirements..."
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-[#0F1E36] focus:bg-white"
                  />
                </div>

                {errorMsg && (
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex items-center gap-1.5 pt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span className="rounded-full bg-[#C4EE2C] px-7 py-3.5 text-sm font-bold text-[#0F1E36] transition group-hover:bg-[#b5df1e]">
                    {submitting ? 'Saving Inquiry...' : 'Request Custom Quote'}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F1E36] text-white transition-transform duration-300 group-hover:rotate-45">
                    <ArrowDownRight className="h-4 w-4" />
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
