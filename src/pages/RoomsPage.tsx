import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  BedDouble,
  Building2,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Eye,
  MessageSquare,
  Users,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { Lightbox } from '../components/Lightbox';
import { useSmoothScroll } from '../components/SmoothScroll';
import { AMENITY_GROUPS, GALLERY_ITEMS, ROOM_SHOWCASE_ITEMS } from '../data/gallery';
import { HOTEL_CONFIG, hasVerifiedWhatsApp } from '../config/hotelConfig';
import {
  buildRoomBookingMessage,
  getTodayIsoDate,
  getWhatsAppUrl,
  validateIndianOrIntlPhone,
} from '../utils/whatsapp';

const STORAGE_KEY = 'hotel_gulmarg_selected_room';
const ROOM_GALLERY = GALLERY_ITEMS.filter(
  (item) => item.category === 'rooms' || item.id === 'courtyard-lobby'
);

interface OrderErrors {
  room?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  phone?: string;
}

export function RoomsPage() {
  const [searchParams] = useSearchParams();
  const { scrollToId } = useSmoothScroll();

  const roomParam = searchParams.get('room');
  const paramMatch = ROOM_SHOWCASE_ITEMS.find((r) => r.id === roomParam);

  // Selected room lives in React state (and persists across refresh in sessionStorage)
  // Confirmation section stays hidden until the visitor actively selects a room.
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(() => {
    if (paramMatch) return paramMatch.id;
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved && ROOM_SHOWCASE_ITEMS.some((r) => r.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors in restricted sandboxes
    }
    return null;
  });

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Order confirmation form state
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [specialRequest, setSpecialRequest] = useState('');
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<OrderErrors>({});

  // Final WhatsApp output state
  const [confirmedMessage, setConfirmedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const today = getTodayIsoDate();
  const selectedRoom = ROOM_SHOWCASE_ITEMS.find((room) => room.id === selectedRoomId) ?? null;

  useEffect(() => {
    if (paramMatch) {
      setSelectedRoomId(paramMatch.id);
      try {
        window.sessionStorage.setItem(STORAGE_KEY, paramMatch.id);
      } catch {
        // Ignore storage errors
      }
      window.setTimeout(() => {
        scrollToId('confirm-your-order', -84);
      }, 120);
    }
  }, [paramMatch, scrollToId]);

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setConfirmedMessage(null);
    setErrors({});
    setCopied(false);

    try {
      window.sessionStorage.setItem(STORAGE_KEY, roomId);
    } catch {
      // Ignore storage errors
    }

    // Smoothly scroll to the newly revealed CONFIRM YOUR ORDER section
    window.setTimeout(() => {
      scrollToId('confirm-your-order', -84);
    }, 90);
  };

  const handleClearSelection = () => {
    setSelectedRoomId(null);
    setConfirmedMessage(null);
    setErrors({});
    setCopied(false);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    scrollToId('room-selection', -84);
  };

  const handleConfirmOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: OrderErrors = {};

    if (!selectedRoom) {
      nextErrors.room = 'Please select a room before confirming your order.';
    }

    if (!checkIn) {
      nextErrors.checkIn = 'Please choose your check-in date.';
    } else if (checkIn < today) {
      nextErrors.checkIn = 'Check-in date cannot be in the past.';
    }

    if (!checkOut) {
      nextErrors.checkOut = 'Please choose your check-out date.';
    } else if (checkIn && checkOut <= checkIn) {
      nextErrors.checkOut = 'Check-out date must be after the check-in date.';
    }

    const guestCount = Number(guests);
    if (!guests.trim() || Number.isNaN(guestCount) || !Number.isInteger(guestCount) || guestCount < 1) {
      nextErrors.guests = 'Please enter a valid number of guests (1 or more).';
    }

    if (phone.trim()) {
      const phoneError = validateIndianOrIntlPhone(phone);
      if (phoneError) {
        nextErrors.phone = phoneError;
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !selectedRoom) {
      return;
    }

    const message = buildRoomBookingMessage({
      roomName: selectedRoom.roomName,
      checkIn,
      checkOut,
      guests: String(guestCount),
      guestName: guestName.trim() || undefined,
      phone: phone.trim() || undefined,
      notes: specialRequest.trim() || undefined,
    });

    setConfirmedMessage(message);

    // If a verified client WhatsApp number is configured, trigger direct navigation cleanly
    const whatsappHref = getWhatsAppUrl(message);
    if (hasVerifiedWhatsApp && whatsappHref) {
      const anchor = document.createElement('a');
      anchor.href = whatsappHref;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    }

    window.setTimeout(() => {
      scrollToId('order-whatsapp-result', -96);
    }, 60);
  };

  const handleCopyMessage = async () => {
    if (!confirmedMessage) return;
    try {
      await navigator.clipboard.writeText(confirmedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = confirmedMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const confirmedWhatsAppUrl = confirmedMessage ? getWhatsAppUrl(confirmedMessage) : null;

  return (
    <div className={`page-enter ${selectedRoom ? 'pb-20 sm:pb-24' : ''}`}>
      <SeoHead
        title="Rooms & Amenities – Hotel Gulmarg, Aligarh"
        description="Explore room options, select a room, review Confirm Your Order details, and send a direct WhatsApp booking enquiry to Hotel Gulmarg in Aligarh."
        path="/rooms"
        pageName="Rooms & Amenities"
      />

      {/* Deep Forest Editorial Header */}
      <section className="bg-[#12271D] text-[#FAF7F2]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] uppercase text-[#C8A96E]">
            <span className="inline-block h-px w-8 bg-[#C8A96E]" aria-hidden="true" />
            <span>Accommodation &amp; Booking Enquiries</span>
          </div>
          <h1
            className="mt-4 max-w-3xl font-display font-medium leading-[1.08] text-[#FAF7F2]"
            style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.9rem)' }}
          >
            Select a room &amp; confirm your <em className="italic font-normal text-[#E8D8B9]">enquiry</em>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D8D1C3]">
            Step 1: Choose your preferred room below. Step 2: Review and complete your stay details
            in <strong>Confirm Your Order</strong> to continue directly to WhatsApp.
          </p>
        </div>
      </section>

      {/* STEP 1 — SELECT ROOM */}
      <section
        id="room-selection"
        className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-24 scroll-mt-20"
      >
        <Reveal variant="up">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
                Step 01 · Select Room
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#12271D]">
                Available room presentations
              </h2>
              <p className="text-sm text-[#505E56]">
                Click <strong>Select Room</strong> on any card to reveal the{' '}
                <strong>Confirm Your Order</strong> section below. No unverified room tariffs or
                counts are published.
              </p>
            </div>
            {selectedRoom && (
              <div className="flex items-center gap-3 text-sm text-[#12271D] shrink-0">
                <span>
                  Selected: <strong className="font-medium">{selectedRoom.roomName}</strong>
                </span>
                <button
                  type="button"
                  onClick={handleClearSelection}
                  className="text-xs text-[#505E56] underline underline-offset-4 hover:text-[#12271D]"
                >
                  Clear
                </button>
              </div>
            )}
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {ROOM_SHOWCASE_ITEMS.map((room, idx) => {
            const isSelected = selectedRoomId === room.id;
            const galleryIdx = ROOM_GALLERY.findIndex((g) => g.id === room.galleryId);

            return (
              <Reveal key={room.id} variant="up" delayMs={idx * 90}>
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-sm border transition-all duration-300 ${
                    isSelected
                      ? 'border-[#12271D] ring-2 ring-[#12271D] bg-[#F1EAE0] shadow-[0_18px_42px_-24px_rgba(18,39,29,0.45)]'
                      : 'border-[#DCD1BF] bg-[#FAF7F2] hover:border-[#8F6E34]/75 hover:shadow-[0_14px_32px_-24px_rgba(18,39,29,0.3)]'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E6DDD0]">
                    <SafeImage
                      src={room.image}
                      alt={room.imageAlt}
                      width={1200}
                      height={896}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      wrapperClassName="h-full w-full"
                    />

                    <button
                      type="button"
                      onClick={() => setLightboxIndex(galleryIdx >= 0 ? galleryIdx : 0)}
                      aria-label={`View larger preview of ${room.roomName}`}
                      className="btn-press absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#12271D]/82 text-[#FAF7F2] hover:bg-[#12271D]"
                    >
                      <Eye className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </button>

                    {isSelected && (
                      <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-sm bg-[#12271D] px-3 py-1.5 text-xs font-medium text-[#FAF7F2]">
                        <Check className="h-3.5 w-3.5 text-[#C8A96E]" strokeWidth={2} aria-hidden="true" />
                        <span>Selected</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                    <div className="space-y-3">
                      <p className="text-[11px] tracking-wide text-[#8F6E34]">{room.label}</p>
                      <h3 className="flex items-center gap-2 font-display text-2xl font-medium text-[#12271D]">
                        <BedDouble className="h-5 w-5 shrink-0 text-[#8F6E34]" strokeWidth={1.6} aria-hidden="true" />
                        <span>{room.roomName}</span>
                      </h3>
                      <p className="text-sm leading-relaxed text-[#505E56]">{room.summary}</p>

                      <dl className="divide-y divide-[#DCD1BF]/80 border-t border-[#DCD1BF]/80 pt-3 text-xs">
                        {room.details.map((d) => (
                          <div key={d.label} className="flex items-center justify-between gap-2 py-2">
                            <dt className="text-[#505E56]">{d.label}</dt>
                            <dd className="font-medium text-[#18211C] text-right">{d.value}</dd>
                          </div>
                        ))}
                      </dl>

                      <p className="text-xs text-[#505E56] pt-1">
                        {room.amenityHighlights.join(' · ')}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectRoom(room.id)}
                      aria-pressed={isSelected}
                      className={`btn-press flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-sm font-medium ${
                        isSelected
                          ? 'bg-[#12271D] text-[#FAF7F2]'
                          : 'border border-[#12271D] bg-transparent text-[#12271D] hover:bg-[#12271D] hover:text-[#FAF7F2]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-4 w-4 text-[#C8A96E]" strokeWidth={2} aria-hidden="true" />
                          <span>Selected</span>
                        </>
                      ) : (
                        <span>Select Room</span>
                      )}
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-[#505E56]">
          Accuracy notice: Sample listings and illustrative visuals above are marked pending client
          confirmation of final room names, photography, and verified tariffs.
        </p>
      </section>

      {/* STEP 2 & 3 — CONFIRM YOUR ORDER (Hidden until a room is selected!) */}
      {selectedRoom && (
        <section
          id="confirm-your-order"
          aria-labelledby="confirm-order-heading"
          className="page-enter border-y border-[#12271D]/20 bg-[#F1EAE0] scroll-mt-20"
        >
          <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-24">
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#DCD1BF] pb-6">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#8F6E34]">
                  Step 02 · Review &amp; Submit Enquiry
                </p>
                <h2
                  id="confirm-order-heading"
                  className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#12271D]"
                >
                  Confirm Your Order
                </h2>
              </div>
              <button
                type="button"
                onClick={() => scrollToId('room-selection', -84)}
                className="btn-press self-start sm:self-auto text-sm font-medium text-[#12271D] underline underline-offset-4 hover:text-[#8F6E34]"
              >
                Change Selected Room
              </button>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Order Summary Card */}
              <aside className="lg:col-span-5 rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] overflow-hidden">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#E6DDD0]">
                  <SafeImage
                    src={selectedRoom.image}
                    alt={selectedRoom.imageAlt}
                    width={1200}
                    height={896}
                    className="h-full w-full object-cover"
                    wrapperClassName="h-full w-full"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <p className="flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#8F6E34]">
                      <Building2 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                      <span>{HOTEL_CONFIG.name}</span>
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#12271D]">
                      {selectedRoom.roomName}
                    </h3>
                    <p className="text-xs text-[#505E56]">{selectedRoom.rateNote}</p>
                  </div>

                  <dl className="divide-y divide-[#E6DDD0] border-t border-[#E6DDD0] text-sm pt-2">
                    <div className="flex items-center justify-between gap-2 py-2.5">
                      <dt className="flex items-center gap-2 text-[#505E56]">
                        <Calendar className="h-4 w-4 text-[#8F6E34]" strokeWidth={1.6} aria-hidden="true" />
                        <span>Check-in</span>
                      </dt>
                      <dd className="font-medium text-[#18211C] tabular-nums">
                        {checkIn || 'Select date'}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2 py-2.5">
                      <dt className="flex items-center gap-2 text-[#505E56]">
                        <Calendar className="h-4 w-4 text-[#8F6E34]" strokeWidth={1.6} aria-hidden="true" />
                        <span>Check-out</span>
                      </dt>
                      <dd className="font-medium text-[#18211C] tabular-nums">
                        {checkOut || 'Select date'}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2 py-2.5">
                      <dt className="flex items-center gap-2 text-[#505E56]">
                        <Users className="h-4 w-4 text-[#8F6E34]" strokeWidth={1.6} aria-hidden="true" />
                        <span>Guests</span>
                      </dt>
                      <dd className="font-medium text-[#18211C] tabular-nums">
                        {guests || '—'}
                      </dd>
                    </div>
                  </dl>

                  <p className="rounded-sm bg-[#F1EAE0] px-3.5 py-2.5 text-xs leading-relaxed text-[#505E56]">
                    This is a <strong className="text-[#18211C]">WhatsApp booking enquiry</strong>,
                    not a confirmed reservation. Availability and tariff are confirmed directly by{' '}
                    {HOTEL_CONFIG.name}.
                  </p>
                </div>
              </aside>

              {/* Editable Booking Details Form + Large CONFIRM ORDER Button */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleConfirmOrder}
                  noValidate
                  className="rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] p-6 sm:p-8 space-y-5"
                >
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-medium text-[#12271D]">
                      Booking details
                    </h3>
                    <p className="text-xs text-[#505E56]">
                      Enter your dates and guest count below, then click{' '}
                      <strong>Confirm Order</strong> to prepare your WhatsApp message.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="order-checkin" className="block text-sm font-medium text-[#18211C]">
                        Check-in Date <span className="text-[#8F6E34]">*</span>
                      </label>
                      <input
                        id="order-checkin"
                        type="date"
                        required
                        min={today}
                        value={checkIn}
                        onChange={(e) => {
                          setCheckIn(e.target.value);
                          setConfirmedMessage(null);
                          setErrors((prev) => ({ ...prev, checkIn: undefined, checkOut: undefined }));
                        }}
                        aria-invalid={Boolean(errors.checkIn)}
                        className="w-full min-h-[46px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] tabular-nums focus:border-[#12271D] focus:outline-none"
                      />
                      {errors.checkIn && (
                        <p role="alert" className="text-xs text-[#8C2F2F]">
                          {errors.checkIn}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="order-checkout" className="block text-sm font-medium text-[#18211C]">
                        Check-out Date <span className="text-[#8F6E34]">*</span>
                      </label>
                      <input
                        id="order-checkout"
                        type="date"
                        required
                        min={checkIn || today}
                        value={checkOut}
                        onChange={(e) => {
                          setCheckOut(e.target.value);
                          setConfirmedMessage(null);
                          setErrors((prev) => ({ ...prev, checkOut: undefined }));
                        }}
                        aria-invalid={Boolean(errors.checkOut)}
                        className="w-full min-h-[46px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] tabular-nums focus:border-[#12271D] focus:outline-none"
                      />
                      {errors.checkOut && (
                        <p role="alert" className="text-xs text-[#8C2F2F]">
                          {errors.checkOut}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div className="space-y-1.5">
                      <label htmlFor="order-guests" className="block text-sm font-medium text-[#18211C]">
                        Number of Guests <span className="text-[#8F6E34]">*</span>
                      </label>
                      <input
                        id="order-guests"
                        type="number"
                        required
                        min={1}
                        max={40}
                        step={1}
                        value={guests}
                        onChange={(e) => {
                          setGuests(e.target.value);
                          setConfirmedMessage(null);
                          setErrors((prev) => ({ ...prev, guests: undefined }));
                        }}
                        aria-invalid={Boolean(errors.guests)}
                        className="w-full min-h-[46px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] tabular-nums focus:border-[#12271D] focus:outline-none"
                      />
                      {errors.guests && (
                        <p role="alert" className="text-xs text-[#8C2F2F]">
                          {errors.guests}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="order-name" className="block text-sm font-medium text-[#18211C]">
                        Name (optional)
                      </label>
                      <input
                        id="order-name"
                        type="text"
                        value={guestName}
                        onChange={(e) => {
                          setGuestName(e.target.value);
                          setConfirmedMessage(null);
                        }}
                        placeholder="Your name"
                        className="w-full min-h-[46px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] placeholder:text-[#505E56]/70 focus:border-[#12271D] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="order-phone" className="block text-sm font-medium text-[#18211C]">
                        Phone (optional)
                      </label>
                      <input
                        id="order-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setConfirmedMessage(null);
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+91 98XXXXXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full min-h-[46px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] tabular-nums placeholder:text-[#505E56]/70 focus:border-[#12271D] focus:outline-none"
                      />
                    </div>
                  </div>
                  {errors.phone && (
                    <p role="alert" className="text-xs text-[#8C2F2F]">
                      {errors.phone}
                    </p>
                  )}

                  <div className="space-y-1.5">
                    <label htmlFor="order-request" className="block text-sm font-medium text-[#18211C]">
                      Special Request (optional)
                    </label>
                    <textarea
                      id="order-request"
                      rows={3}
                      value={specialRequest}
                      onChange={(e) => {
                        setSpecialRequest(e.target.value);
                        setConfirmedMessage(null);
                      }}
                      placeholder="e.g. Early check-in enquiry, extra bedding, parking request."
                      className="w-full rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] placeholder:text-[#505E56]/70 focus:border-[#12271D] focus:outline-none"
                    />
                  </div>

                  {/* STEP 4 — Large Premium CONFIRM ORDER Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="btn-press flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#12271D] px-8 py-3.5 text-sm font-semibold tracking-[0.1em] uppercase text-[#FAF7F2] hover:bg-[#1E4030]"
                    >
                      <MessageSquare className="h-4.5 w-4.5 text-[#C8A96E]" strokeWidth={1.8} aria-hidden="true" />
                      <span>Confirm Order</span>
                    </button>
                    <p className="mt-2.5 text-center text-xs text-[#505E56]">
                      Generates a pre-filled WhatsApp enquiry for{' '}
                      <strong className="text-[#18211C]">{selectedRoom.roomName}</strong>. You must
                      manually press Send inside WhatsApp.
                    </p>
                  </div>
                </form>

                {/* Result Panel with Dynamic WhatsApp Message & Setup Guard */}
                {confirmedMessage && (
                  <div
                    id="order-whatsapp-result"
                    role="status"
                    aria-live="polite"
                    className="page-enter mt-6 scroll-mt-24 rounded-sm border border-[#12271D]/30 bg-[#FAF7F2] p-6 sm:p-7 space-y-4"
                  >
                    <div className="space-y-1">
                      <h4 className="font-display text-2xl font-medium text-[#12271D]">
                        Enquiry message prepared
                      </h4>
                      <p className="text-xs leading-relaxed text-[#505E56]">
                        Messages are <strong>not delivered automatically</strong>. Review your
                        details below and press <strong>Send</strong> manually inside WhatsApp.
                      </p>
                    </div>

                    <pre className="whitespace-pre-wrap break-words rounded-sm border border-[#DCD1BF] bg-[#F1EAE0]/75 p-4 font-sans text-sm leading-relaxed text-[#18211C]">
                      {confirmedMessage}
                    </pre>

                    {!hasVerifiedWhatsApp && (
                      <div className="flex items-start gap-2.5 rounded-sm border border-[#8F6E34]/45 bg-[#F1EAE0] px-4 py-3 text-xs leading-relaxed text-[#18211C]">
                        <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-[#8F6E34]" strokeWidth={1.7} aria-hidden="true" />
                        <span>
                          <strong>Configuration required:</strong> Hotel Gulmarg’s official WhatsApp
                          number is not yet set. No fake link is generated. Add the verified number
                          in{' '}
                          <code className="font-mono bg-[#FAF7F2] px-1.5 py-0.5 rounded-sm">
                            src/config/hotelConfig.ts
                          </code>{' '}
                          (or <code className="font-mono">VITE_HOTEL_WHATSAPP</code>) to activate
                          direct WhatsApp redirection.
                        </span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      {hasVerifiedWhatsApp && confirmedWhatsAppUrl ? (
                        <a
                          href={confirmedWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#12271D] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] hover:bg-[#1E4030]"
                        >
                          <MessageSquare className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                          <span>Open WhatsApp</span>
                          <ExternalLink className="h-3.5 w-3.5 opacity-80" strokeWidth={1.7} aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="inline-flex min-h-[46px] cursor-not-allowed items-center justify-center gap-2 rounded-sm bg-[#505E56]/30 px-6 py-2.5 text-sm font-medium text-[#18211C]/60"
                        >
                          <MessageSquare className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                          <span>WhatsApp Number Pending</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="btn-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#12271D] px-5 py-2.5 text-sm font-medium text-[#12271D] hover:bg-[#12271D] hover:text-[#FAF7F2]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                            <span>Copied Message</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                            <span>Copy WhatsApp Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Amenities Confirmation Checklist */}
      <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-28">
        <Reveal variant="up">
          <div className="max-w-2xl space-y-3 mb-14">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
              Available Amenities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#12271D]">
              Amenity checklist to confirm with {HOTEL_CONFIG.name}
            </h2>
            <p className="text-sm leading-relaxed text-[#505E56]">
              Amenities vary by room type and await confirmation from management. Mention any
              priority requirement in your Special Request note above.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {AMENITY_GROUPS.map((group, idx) => (
            <Reveal key={group.number} variant="up" delayMs={idx * 90} className="space-y-4">
              <div className="border-b border-[#12271D] pb-3.5">
                <p className="text-xs font-medium text-[#8F6E34] tabular-nums">{group.number}.</p>
                <h3 className="mt-1 font-display text-2xl font-medium text-[#12271D]">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#505E56]">{group.note}</p>
              </div>
              <ul className="divide-y divide-[#E6DDD0] text-sm">
                {group.items.map((amenity) => (
                  <li key={amenity.name} className="py-3 space-y-0.5">
                    <p className="font-medium text-[#18211C]">{amenity.name}</p>
                    <p className="text-xs text-[#505E56]">{amenity.status}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Compact Sticky Selection Bar (Visible only when a room is selected; <=15% mobile height) */}
      {selectedRoom && (
        <div
          role="region"
          aria-label="Selected room quick action"
          className="booking-dock-enter fixed bottom-0 left-0 right-0 z-30 h-[66px] border-t border-[#28523E] bg-[#12271D]/96 backdrop-blur-md text-[#FAF7F2] shadow-[0_-8px_28px_-16px_rgba(12,29,21,0.6)]"
        >
          <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#C8A96E]">
                Selected Room
              </p>
              <p className="truncate font-display text-lg font-medium text-[#FAF7F2]">
                {selectedRoom.roomName}
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToId('confirm-your-order', -84)}
              className="btn-press inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-sm bg-[#FAF7F2] px-5 py-2 text-xs sm:text-sm font-medium text-[#12271D] hover:bg-[#E6DDD0] whitespace-nowrap"
            >
              <span>Confirm Order</span>
            </button>
          </div>
        </div>
      )}

      <Lightbox
        items={ROOM_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
