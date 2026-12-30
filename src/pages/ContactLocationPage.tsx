import React, {useMemo, useState} from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import {RESTAURANT_INFO, SPLIT_HOURS} from '../data/restaurantData';
import {ReservationEntry, useRestaurant} from '../components/EditableContext';
import {SatelliteMapSection} from '../components/SatelliteMapSection';

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ContactLocationPage() {
  const {notices, reservations, addReservation} = useRestaurant();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState(getTodayDateString());
  const [shift, setShift] = useState<'Lunch' | 'Dinner'>('Dinner');
  const [guests, setGuests] = useState('4 Guests');
  const [timeSlot, setTimeSlot] = useState('7:30 PM');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ReservationEntry | null>(null);

  const selectedDayMeta = useMemo(() => {
    const parsed = date ? new Date(`${date}T12:00:00`) : new Date();
    const dayIdx = parsed.getDay(); // 0 = Sun, 1 = Mon
    if (dayIdx === 1) return {isMonday: true, isSunday: false};
    if (dayIdx === 0) return {isMonday: false, isSunday: true};
    return {isMonday: false, isSunday: false};
  }, [date]);

  const timeOptions = useMemo(() => {
    if (shift === 'Lunch') {
      return selectedDayMeta.isMonday
        ? ['12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM']
        : ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM'];
    }
    return selectedDayMeta.isSunday
      ? ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM']
      : ['7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM'];
  }, [shift, selectedDayMeta]);

  const handleShiftChange = (nextShift: 'Lunch' | 'Dinner') => {
    setShift(nextShift);
    if (nextShift === 'Lunch') {
      setTimeSlot(selectedDayMeta.isMonday ? '12:30 PM' : '12:30 PM');
    } else {
      setTimeSlot('7:30 PM');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError('Please enter your name for the reservation.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      setError('Please enter a valid phone number so the restaurant can confirm your table.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    const saved = addReservation({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      date,
      shift,
      timeSlot,
      guests,
      notes: notes.trim(),
    });
    setConfirmed(saved);
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
  };

  const buildWhatsAppSummary = (entry: ReservationEntry) => {
    const text = [
      `Hello ${RESTAURANT_INFO.name}, I would like to confirm a table request (${entry.id}):`,
      `Name: ${entry.name}`,
      `Phone: ${entry.phone}`,
      `Date: ${entry.date}`,
      `Shift: ${entry.shift} (${entry.timeSlot})`,
      `Party Size: ${entry.guests}`,
      entry.notes ? `Notes: ${entry.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD2C0] dark:border-[#2F2822]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#9E3A26] dark:text-[#D4AF63]">
            Contact &amp; Location · Verna, Goa
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
            Visit or Reserve a Table
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5A5147] dark:text-[#C4B8AA]">
            Reach us directly by phone or WhatsApp, review today’s split lunch and dinner hours, or
            send a table inquiry below.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-[#9E3A26] hover:bg-[#7F2D1D] dark:bg-[#C85A42] dark:hover:bg-[#D96B52] text-[#FAF5EE] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="h-4 w-4" />
            {RESTAURANT_INFO.phoneDisplay}
          </a>
          <a
            href={RESTAURANT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md border border-[#9E3A26] dark:border-[#D4AF63] text-[#9E3A26] dark:text-[#D4AF63] hover:bg-[#9E3A26]/10 dark:hover:bg-[#D4AF63]/10 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Address + Timing Cards + Reservation Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Address & Split Shift Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-lg border border-[#DFD2C0] dark:border-[#2F2822] bg-[#FFFDF9] dark:bg-[#1E1A17] p-6">
            <h2 className="text-xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
              Restaurant Address
            </h2>
            <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-[#4C433B] dark:text-[#CFC3B5]">
              <MapPin className="h-4 w-4 mt-1 shrink-0 text-[#9E3A26] dark:text-[#D4AF63]" />
              <span>{RESTAURANT_INFO.address}</span>
            </p>
            <p className="mt-2 pl-6 text-xs text-[#6B5F52] dark:text-[#B5A798] tabular-nums">
              Coordinates: {RESTAURANT_INFO.coordinates.label}
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md bg-[#9E3A26] hover:bg-[#7F2D1D] dark:bg-[#C85A42] text-[#FAF5EE] transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="h-3.5 w-3.5" />
                Get Directions
              </a>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md border border-[#C9B9A2] dark:border-[#423830] text-[#1E1B18] dark:text-[#F4EEE5] hover:bg-[#EFE6D8] dark:hover:bg-[#27221E] transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#9E3A26] dark:text-[#D4AF63]" />
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-[#DFD2C0] dark:border-[#2F2822] bg-[#F2EAE0] dark:bg-[#1B1714] p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-4 w-4 text-[#9E3A26] dark:text-[#D4AF63]" />
              <h2 className="text-xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                Lunch &amp; Dinner Timings
              </h2>
            </div>

            <div className="space-y-4">
              {SPLIT_HOURS.map((day) => (
                <div
                  key={day.id}
                  className="rounded-md border border-[#DED1BE] dark:border-[#342C25] bg-[#FFFDF9] dark:bg-[#221D19] p-4 tabular-nums"
                >
                  <p className="text-sm font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
                    {day.label}
                  </p>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#5A5147] dark:text-[#C4B8AA]">
                    <div>
                      <span className="font-semibold text-[#9E3A26] dark:text-[#D4AF63]">
                        Lunch
                      </span>
                      <p className="mt-0.5">{day.lunch}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-[#9E3A26] dark:text-[#D4AF63]">
                        Dinner
                      </span>
                      <p className="mt-0.5">{day.dinner}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#5A5147] dark:text-[#C4B8AA]">
              {notices.lunchNotice} {notices.dinnerNotice}
            </p>
          </div>
        </div>

        {/* Right column: Reservation & Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="rounded-lg border border-[#DFD2C0] dark:border-[#2F2822] bg-[#FFFDF9] dark:bg-[#1E1A17] p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#1E1B18] dark:text-[#F4EEE5]">
              Table Reservation &amp; Inquiry
            </h2>
            <p className="mt-2 text-sm text-[#5A5147] dark:text-[#C4B8AA]">
              Requests are saved locally for quick review and can be sent directly to our WhatsApp
              desk for instant confirmation.
            </p>

            {confirmed && (
              <div className="mt-6 rounded-md border border-[#B0873E]/50 bg-[#F6EFE2] dark:bg-[#2A231B] p-4 space-y-3">
                <div className="flex items-start gap-2.5 text-sm text-[#1E1B18] dark:text-[#F4EEE5]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#9E3A26] dark:text-[#D4AF63]" />
                  <div>
                    <p className="font-semibold">
                      Inquiry saved locally · Ref {confirmed.id}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5A5147] dark:text-[#C4B8AA] tabular-nums">
                      {confirmed.name} · {confirmed.guests} · {confirmed.date} ({confirmed.shift},{' '}
                      {confirmed.timeSlot})
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 pl-7">
                  <a
                    href={buildWhatsAppSummary(confirmed)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-[#9E3A26] hover:bg-[#7F2D1D] text-[#FAF5EE] transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Send Request on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmed(null)}
                    className="text-xs font-medium text-[#6B5F52] dark:text-[#C4B8AA] hover:underline cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-xs font-semibold text-[#3A332C] dark:text-[#E6DDD0] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Desai"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4C5B0] dark:border-[#3D342C] bg-[#FAF5EE] dark:bg-[#26211D] text-[#1E1B18] dark:text-[#F4EEE5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-xs font-semibold text-[#3A332C] dark:text-[#E6DDD0] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4C5B0] dark:border-[#3D342C] bg-[#FAF5EE] dark:bg-[#26211D] text-[#1E1B18] dark:text-[#F4EEE5] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-email"
                    className="block text-xs font-semibold text-[#3A332C] dark:text-[#E6DDD0] mb-1.5"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4C5B0] dark:border-[#3D342C] bg-[#FAF5EE] dark:bg-[#26211D] text-[#1E1B18] dark:text-[#F4EEE5]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-xs font-semibold text-[#3A332C] dark:text-[#E6DDD0] mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4C5B0] dark:border-[#3D342C] bg-[#FAF5EE] dark:bg-[#26211D] text-[#1E1B18] dark:text-[#F4EEE5] tabular-nums"
                  />
                </div>
              </div>

              {/* Shift selector */}
              <div>
                <p className="block text-xs font-semibold text-[#3A332C] dark:text-[#E6DDD0] mb-1.5">
                  Service Shift
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {(['Lunch', 'Dinner'] as const).map((s) => {
                    const active = shift === s;
                    const range =
                      s === 'Lunch'
                        ? selectedDayMeta.isMonday
                          ? '12:30 PM – 4:00 PM'
                          : '12:00 PM – 4:00 PM'
                        : selectedDayMeta.isSunday
                        ? '7:00 PM – 11:30 PM'
                        : '7:00 PM – 10:30 PM';
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleShiftChange(s)}
                        className={`rounded-md border px-4 py-3 text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#9E3A26] dark:border-[#D4AF63] bg-[#9E3A26]/10 dark:bg-[#D4AF63]/15 text-[#1E1B18] dark:text-[#F4EEE5]'
                            : 'border-[#D4C5B0] dark:border-[#3D342C] bg-[#FAF5EE] dark:bg-[#26211D] text-[#5A5147] dark:text-[#C4B8AA]'
                        }`}
                      >
                        <p className="text-sm font-semibold">{s} Shift</p>
                        <p className="text-xs mt-0.5 tabular-nums opacity-85">{range}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="res-time"
                    className="block text-xs font-semibold text-[#3A332C] dark:text-[#E6DDD0] mb-1.5"
                  >
                    Preferred Time
                  </label>
                  <select
                    id="res-time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4C5B0] dark:border-[#3D342C] bg-[#FAF5EE] dark:bg-[#26211D] text-[#1E1B18] dark:text-[#F4EEE5] tabular-nums"
                  >
                    {timeOptions.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="res-guests"
                    className="block text-xs font-semibold text-[#3A332C] dark:text-[#E6DDD0] mb-1.5"
                  >
                    Party Size
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4C5B0] dark:border-[#3D342C] bg-[#FAF5EE] dark:bg-[#26211D] text-[#1E1B18] dark:text-[#F4EEE5]"
                  >
                    {[
                      '2 Guests',
                      '3 Guests',
                      '4 Guests',
                      '6 Guests',
                      '8 Guests',
                      '10+ Guests (Group / Event)',
                    ].map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-notes"
                  className="block text-xs font-semibold text-[#3A332C] dark:text-[#E6DDD0] mb-1.5"
                >
                  Special Requests or Event Inquiry
                </label>
                <textarea
                  id="res-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="High chair, outdoor/veranda seating, birthday table, seafood pre-order..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#D4C5B0] dark:border-[#3D342C] bg-[#FAF5EE] dark:bg-[#26211D] text-[#1E1B18] dark:text-[#F4EEE5]"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-[#9E3A26] dark:text-[#E58670]">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-[#9E3A26] hover:bg-[#7F2D1D] dark:bg-[#C85A42] dark:hover:bg-[#D96B52] text-[#FAF5EE] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" />
                  Submit Reservation Request
                </button>
                <span className="text-xs text-[#6B5F52] dark:text-[#A99C8E]">
                  For same-hour seating, please call {RESTAURANT_INFO.phoneDisplay}.
                </span>
              </div>
            </form>

            {reservations.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#EAE0D2] dark:border-[#312A24]">
                <h3 className="text-xs font-semibold text-[#6B5F52] dark:text-[#B5A798] font-body">
                  Recent saved requests on this device ({reservations.length})
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-[#4C433B] dark:text-[#CFC3B5] tabular-nums">
                  {reservations.slice(0, 3).map((r) => (
                    <li
                      key={r.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-2 border-b last:border-b-0 border-[#EFE6D8] dark:border-[#2C2520]"
                    >
                      <span>
                        <strong className="text-[#1E1B18] dark:text-[#F4EEE5]">{r.id}</strong> ·{' '}
                        {r.name} · {r.guests} · {r.date} ({r.shift} {r.timeSlot})
                      </span>
                      <a
                        href={buildWhatsAppSummary(r)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#9E3A26] dark:text-[#D4AF63] font-semibold hover:underline"
                      >
                        WhatsApp →
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full-Width Zoomed-In Satellite Map */}
      <div className="pt-4">
        <SatelliteMapSection variant="full" />
      </div>
    </div>
  );
}
