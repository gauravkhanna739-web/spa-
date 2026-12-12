import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  AlertCircle,
} from 'lucide-react';
import type { BusinessProfile, ServiceLocation, SpaService } from '../data/spaContent';
import { SpaMap } from './SpaMap';

interface BookingSectionProps {
  business: BusinessProfile;
  services: SpaService[];
  locations: ServiceLocation[];
  selectedServiceName: string;
  onSelectServiceName: (name: string) => void;
  selectedLocationName: string;
  onSelectLocationName: (name: string) => void;
}

interface BookingFormErrors {
  name?: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
}

const PRESSURE_OPTIONS = ['Gentle', 'Medium', 'Firm'] as const;

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60_000);
  return local.toISOString().split('T')[0] ?? '';
}

export function BookingSection({
  business,
  services,
  locations,
  selectedServiceName,
  onSelectServiceName,
  selectedLocationName,
  onSelectLocationName,
}: BookingSectionProps) {
  const todayIso = useMemo(() => getTodayIso(), []);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayIso);
  const [time, setTime] = useState('19:00');
  const [pressure, setPressure] = useState<(typeof PRESSURE_OPTIONS)[number]>('Medium');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [confirmedBooking, setConfirmedBooking] = useState<{
    name: string;
    phone: string;
    service: string;
    locationArea: string;
    date: string;
    time: string;
    pressure: string;
    notes: string;
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (!selectedServiceName && services[0]) {
      onSelectServiceName(services[0].name);
    }
  }, [selectedServiceName, services, onSelectServiceName]);

  const buildWhatsAppUrl = (details: {
    guestName: string;
    guestPhone: string;
    serviceName: string;
    locationArea: string;
    preferredDate: string;
    preferredTime: string;
    pressurePref: string;
    extraNotes: string;
  }) => {
    const lines = [
      `Namaste ${business.name},`,
      `I would like to book an appointment:`,
      `• Guest Name: ${details.guestName}`,
      `• Phone: ${details.guestPhone}`,
      `• Treatment: ${details.serviceName}`,
      `• Bengaluru Area: ${details.locationArea}`,
      `• Preferred Date: ${details.preferredDate}`,
      `• Preferred Time: ${details.preferredTime}`,
      `• Pressure Preference: ${details.pressurePref}`,
    ];
    if (details.extraNotes.trim()) {
      lines.push(`• Notes: ${details.extraNotes.trim()}`);
    }
    return `https://wa.me/${business.whatsappDigits}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const validate = (): boolean => {
    const nextErrors: BookingFormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (minimum 2 characters).';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!selectedServiceName) {
      nextErrors.service = 'Please select a spa treatment.';
    }
    if (!date) {
      nextErrors.date = 'Please select a preferred date.';
    }
    if (!time) {
      nextErrors.time = 'Please select a preferred time.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const selectedLocationObj = useMemo(
    () => locations.find((l) => l.name === selectedLocationName),
    [locations, selectedLocationName]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const areaWithPin = selectedLocationObj
      ? `${selectedLocationObj.name} (PIN ${selectedLocationObj.pinCode})`
      : selectedLocationName;

    const whatsappUrl = buildWhatsAppUrl({
      guestName: name.trim(),
      guestPhone: phone.trim(),
      serviceName: selectedServiceName,
      locationArea: areaWithPin,
      preferredDate: date,
      preferredTime: time,
      pressurePref: pressure,
      extraNotes: notes,
    });

    setConfirmedBooking({
      name: name.trim(),
      phone: phone.trim(),
      service: selectedServiceName,
      locationArea: areaWithPin,
      date,
      time,
      pressure,
      notes: notes.trim(),
      whatsappUrl,
    });
  };

  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${business.name}, ${business.address}`
  )}`;

  const quickWhatsAppUrl = `https://wa.me/${business.whatsappDigits}?text=${encodeURIComponent(
    `Hello ${business.name}, I would like to inquire about booking a massage session.`
  )}`;

  return (
    <section
      id="booking"
      className="bg-[#0B0A08] border-t border-[#C9A45C]/15 py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.22em] text-[#C9A45C] font-medium mb-3">
            Reservations &amp; Sanctuary Visit
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F7F2E8] leading-[1.12] text-balance">
            Reserve Your Private Suite — Day or Night
          </h2>
          <p className="text-[#A99E8D] text-base mt-4 leading-relaxed">
            Schedule your treatment online and confirm instantly with our 24-hour concierge via WhatsApp, or call us directly for immediate suite availability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Booking Form */}
          <div className="lg:col-span-6 bg-[#15120E] border border-[#C9A45C]/25 p-6 sm:p-8 flex flex-col justify-between">
            {confirmedBooking ? (
              <div className="flex flex-col justify-between h-full space-y-6">
                <div>
                  <div className="flex items-center gap-3 text-[#C9A45C] mb-4">
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <span className="text-xs tracking-[0.2em] font-semibold">
                      Reservation Ready for WhatsApp Confirmation
                    </span>
                  </div>
                  <h3 className="font-display text-3xl text-[#F7F2E8] mb-2">
                    Thank You, {confirmedBooking.name}
                  </h3>
                  <p className="text-sm text-[#A99E8D] leading-relaxed mb-6">
                    Your preferred ritual details have been prepared. Tap below to send this reservation directly to our 24-hour concierge on WhatsApp for instant suite confirmation.
                  </p>

                  <dl className="border-t border-b border-[#C9A45C]/15 divide-y divide-[#C9A45C]/10 text-sm">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#A99E8D]">Treatment</dt>
                      <dd className="text-[#F7F2E8] font-medium text-right">
                        {confirmedBooking.service}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#A99E8D]">Bengaluru Location</dt>
                      <dd className="text-[#F7F2E8] font-medium text-right">
                        {confirmedBooking.locationArea}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#A99E8D]">Date &amp; Time</dt>
                      <dd className="text-[#F7F2E8] font-medium tabular-nums text-right">
                        {confirmedBooking.date} · {confirmedBooking.time}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#A99E8D]">Pressure</dt>
                      <dd className="text-[#F7F2E8] font-medium text-right">
                        {confirmedBooking.pressure}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#A99E8D]">Guest Contact</dt>
                      <dd className="text-[#F7F2E8] font-medium tabular-nums text-right">
                        {confirmedBooking.phone}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={confirmedBooking.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#C9A45C] text-[#0B0A08] text-sm font-semibold hover:bg-[#E2C585] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    Send Booking on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmedBooking(null)}
                    className="px-5 py-3.5 border border-[#C9A45C]/40 text-[#E2C585] text-sm font-medium hover:bg-[#C9A45C]/10 transition-colors whitespace-nowrap"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#C9A45C]/15 pb-4">
                  <h3 className="font-display text-2xl text-[#F7F2E8]">
                    Book Your Appointment
                  </h3>
                  <span className="text-xs text-[#C9A45C] tabular-nums">
                    Open 24 Hours
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium text-[#E7DCCB] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="e.g., Arjun Mehta"
                      className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3.5 py-2.5 text-sm text-[#F7F2E8] placeholder:text-[#6E6558] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E29578]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-medium text-[#E7DCCB] mb-1.5"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3.5 py-2.5 text-sm text-[#F7F2E8] placeholder:text-[#6E6558] tabular-nums focus:outline-none focus:border-[#C9A45C] transition-colors"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E29578]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-medium text-[#E7DCCB] mb-1.5"
                    >
                      Select Ritual / Service
                    </label>
                    <select
                      id="booking-service"
                      value={selectedServiceName}
                      onChange={(e) => onSelectServiceName(e.target.value)}
                      className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3.5 py-2.5 text-sm text-[#F7F2E8] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    >
                      {services.map((svc) => (
                        <option key={svc.id} value={svc.name}>
                          {svc.name} ({svc.duration} · {svc.priceInr})
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E29578]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-location"
                      className="block text-xs font-medium text-[#E7DCCB] mb-1.5"
                    >
                      Your Bengaluru Locality
                    </label>
                    <select
                      id="booking-location"
                      value={selectedLocationName}
                      onChange={(e) => onSelectLocationName(e.target.value)}
                      className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3.5 py-2.5 text-sm text-[#F7F2E8] focus:outline-none focus:border-[#C9A45C] transition-colors"
                    >
                      {locations.map((loc) => (
                        <option key={loc.id} value={loc.name}>
                          {loc.name} — PIN {loc.pinCode}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium text-[#E7DCCB] mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-[#C9A45C] pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 pl-10 pr-3.5 py-2.5 text-sm text-[#F7F2E8] tabular-nums focus:outline-none focus:border-[#C9A45C] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-xs font-medium text-[#E7DCCB] mb-1.5"
                    >
                      Preferred Time (24-Hour Service)
                    </label>
                    <div className="relative">
                      <Clock className="w-4 h-4 text-[#C9A45C] pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="booking-time"
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 pl-10 pr-3.5 py-2.5 text-sm text-[#F7F2E8] tabular-nums focus:outline-none focus:border-[#C9A45C] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#E7DCCB] mb-2">
                    Therapist Pressure Preference
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {PRESSURE_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setPressure(option)}
                        className={`py-2 px-3 text-xs font-medium border transition-colors whitespace-nowrap ${
                          pressure === option
                            ? 'bg-[#C9A45C] text-[#0B0A08] border-[#C9A45C]'
                            : 'bg-[#0B0A08] text-[#E7DCCB] border-[#C9A45C]/25 hover:border-[#C9A45C]/60'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-medium text-[#E7DCCB] mb-1.5"
                  >
                    Special Focus Areas (Optional)
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Lower back tension, warm oil preference"
                    className="w-full bg-[#0B0A08] border border-[#C9A45C]/25 px-3.5 py-2.5 text-sm text-[#F7F2E8] placeholder:text-[#6E6558] focus:outline-none focus:border-[#C9A45C] transition-colors"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C9A45C] text-[#0B0A08] text-sm font-semibold tracking-wide hover:bg-[#E2C585] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    Confirm via WhatsApp
                  </button>
                  <a
                    href={business.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#C9A45C]/40 text-[#E2C585] text-sm font-medium hover:bg-[#C9A45C]/10 transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    Call Concierge
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Interactive Google Map & Business Contact Card */}
          <div
            id="location"
            className="lg:col-span-6 bg-[#15120E] border border-[#C9A45C]/25 p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#C9A45C]/15 pb-4 mb-5">
                <h3 className="font-display text-2xl text-[#F7F2E8]">
                  Visit Our Bengaluru Sanctuary
                </h3>
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9A45C] hover:text-[#E2C585] transition-colors whitespace-nowrap shrink-0"
                >
                  Directions
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <SpaMap
                businessName={business.name}
                address={business.address}
                timing={business.timing}
                phoneDisplay={business.phoneDisplay}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#C9A45C]/15">
              <div className="space-y-1.5">
                <p className="text-xs tracking-[0.16em] text-[#C9A45C] font-medium flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  Address
                </p>
                <p className="text-sm text-[#E7DCCB] leading-relaxed">
                  {business.address}
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs tracking-[0.16em] text-[#C9A45C] font-medium flex items-center gap-1.5 mb-1">
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    24-Hour Desk
                  </p>
                  <a
                    href={business.phoneHref}
                    className="text-base font-semibold text-[#F7F2E8] hover:text-[#C9A45C] transition-colors tabular-nums"
                  >
                    {business.phoneDisplay}
                  </a>
                </div>

                <div>
                  <p className="text-xs tracking-[0.16em] text-[#C9A45C] font-medium flex items-center gap-1.5 mb-1">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    Hours &amp; Walk-Ins
                  </p>
                  <p className="text-sm text-[#E7DCCB]">
                    {business.timing} · Monday – Sunday
                  </p>
                </div>

                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9A45C] hover:text-[#E2C585] underline underline-offset-4 transition-colors"
                >
                  Chat with reception on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
