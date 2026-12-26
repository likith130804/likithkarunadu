import React from 'react';
import { Calendar, CheckCircle2, Ticket, Trash2, X } from 'lucide-react';
import { formatBatchDate, formatINR } from '../data/karnatakaData';

export default function MyBookingsDrawer({
  isOpen,
  bookings,
  onClose,
  onPayBalance,
  onCancelBooking
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex justify-end bg-slate-950/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EFF9D3] text-[#0F1E36]">
              <Ticket className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-[#0F1E36]">My Trips</h2>
              <p className="text-xs text-slate-500">{bookings.length} reservation(s) saved</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[#0F1E36] hover:bg-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {bookings.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
              <Ticket className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 text-sm font-bold text-[#0F1E36]">No reservations yet</p>
              <p className="mt-1 text-xs text-slate-500">
                Submit an inquiry for any Karnataka tour and it will appear right here.
              </p>
            </div>
          ) : (
            bookings.map((b) => (
              <div
                key={b.id}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="flex gap-3 p-4">
                  <img
                    src={b.image}
                    alt={b.packageTitle}
                    className="h-20 w-20 shrink-0 rounded-2xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        b.balanceAmount === 0
                          ? 'bg-[#EFF9D3] text-[#0F1E36]'
                          : 'bg-[#FBE1D4] text-[#0F1E36]'
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {b.status}
                    </span>
                    <h3 className="mt-1 truncate text-sm font-bold text-[#0F1E36]">
                      {b.packageTitle}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                      <Calendar className="h-3 w-3" />
                      {formatBatchDate(b.travelDate)} &bull; {b.adults + b.children} guests
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-slate-400">{b.id}</p>
                  </div>
                </div>

                <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-3 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="text-slate-500">Paid:</span>{' '}
                    <strong className="text-emerald-700">{formatINR(b.paidAmount)}</strong>
                    {b.balanceAmount > 0 && (
                      <>
                        <span className="mx-1.5 text-slate-300">|</span>
                        <span className="text-slate-500">Due:</span>{' '}
                        <strong className="text-[#0F1E36]">{formatINR(b.balanceAmount)}</strong>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {b.balanceAmount > 0 && (
                      <button
                        type="button"
                        onClick={() => onPayBalance(b.id)}
                        className="rounded-full bg-[#C4EE2C] px-3 py-1.5 text-[11px] font-bold text-[#0F1E36] hover:bg-[#b5df1e]"
                      >
                        Pay Due
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onCancelBooking(b.id)}
                      aria-label="Cancel booking"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-rose-500 border border-slate-200 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
