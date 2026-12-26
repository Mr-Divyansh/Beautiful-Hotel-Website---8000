import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy, ExternalLink, Eye, MessageSquare } from 'lucide-react';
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

const ROOM_GALLERY = GALLERY_ITEMS.filter(
  (item) => item.category === 'rooms' || item.id === 'courtyard-lobby'
);

interface BookingErrors {
  dates?: string;
  phone?: string;
}

export function RoomsPage() {
  const [searchParams] = useSearchParams();
  const { scrollToId } = useSmoothScroll();

  const initialRoomParam = searchParams.get('room');
  const matchedInitial = ROOM_SHOWCASE_ITEMS.find((r) => r.id === initialRoomParam);

  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(
    matchedInitial ? matchedInitial.id : null
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Optional booking details (kept simple & optional so Book Now is zero-friction)
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('');
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<BookingErrors>({});

  // Generated booking message preview after clicking Book Now
  const [bookingPreview, setBookingPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const today = getTodayIsoDate();
  const selectedRoom = ROOM_SHOWCASE_ITEMS.find((room) => room.id === selectedRoomId) ?? null;

  useEffect(() => {
    if (matchedInitial) {
      setSelectedRoomId(matchedInitial.id);
    }
  }, [matchedInitial]);

  // Keep preview cleared when switching rooms so stale room names never remain shown
  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setBookingPreview(null);
    setErrors({});
    setCopied(false);
  };

  const handleBookNow = () => {
    if (!selectedRoom) {
      scrollToId('room-selection', -84);
      return;
    }

    const nextErrors: BookingErrors = {};
    if (checkIn && checkOut && checkOut < checkIn) {
      nextErrors.dates = 'Check-out date cannot be earlier than check-in date.';
    }
    if (phone.trim()) {
      const phoneError = validateIndianOrIntlPhone(phone);
      if (phoneError) {
        nextErrors.phone = phoneError;
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      scrollToId('booking-panel', -84);
      return;
    }

    const message = buildRoomBookingMessage({
      roomName: selectedRoom.roomName,
      checkIn: checkIn || undefined,
      checkOut: checkOut || undefined,
      guests: guests.trim() || undefined,
      guestName: guestName.trim() || undefined,
      phone: phone.trim() || undefined,
      notes: notes.trim() || undefined,
    });

    setBookingPreview(message);
    window.setTimeout(() => {
      scrollToId('booking-confirmation', -96);
    }, 60);
  };

  const handleCopyPreview = async () => {
    if (!bookingPreview) return;
    try {
      await navigator.clipboard.writeText(bookingPreview);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = bookingPreview;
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

  const liveWhatsAppUrl = selectedRoom
    ? getWhatsAppUrl(
        bookingPreview ??
          buildRoomBookingMessage({
            roomName: selectedRoom.roomName,
            checkIn: checkIn || undefined,
            checkOut: checkOut || undefined,
            guests: guests.trim() || undefined,
            guestName: guestName.trim() || undefined,
            phone: phone.trim() || undefined,
            notes: notes.trim() || undefined,
          })
      )
    : null;

  return (
    <div className={`page-enter ${selectedRoom ? 'pb-20 sm:pb-24' : ''}`}>
      <SeoHead
        title="Rooms & Amenities – Hotel Gulmarg, Aligarh"
        description="Explore room options, select your preferred stay, and send a direct WhatsApp booking enquiry to Hotel Gulmarg in Aligarh, Uttar Pradesh."
        path="/rooms"
        pageName="Rooms & Amenities"
      />

      {/* Deep Forest Editorial Header */}
      <section className="bg-[#12271D] text-[#FAF7F2]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] uppercase text-[#C8A96E]">
            <span className="inline-block h-px w-8 bg-[#C8A96E]" aria-hidden="true" />
            <span>Accommodation &amp; Enquiries</span>
          </div>
          <h1
            className="mt-4 max-w-3xl font-display font-medium leading-[1.08] text-[#FAF7F2]"
            style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.9rem)' }}
          >
            Select your room &amp; enquire via <em className="italic font-normal text-[#E8D8B9]">WhatsApp</em>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D8D1C3]">
            Choose a room presentation below, add optional travel dates if helpful, and tap{' '}
            <strong>Book Now</strong> to prepare a pre-filled WhatsApp booking enquiry with your
            exact room selection.
          </p>
        </div>
      </section>

      {/* Step 1 & Step 2: Interactive Room Selection Grid */}
      <section id="room-selection" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-24 scroll-mt-20">
        <Reveal variant="up">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
                Step 01 · Choose Your Option
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#12271D]">
                Available room presentations
              </h2>
              <p className="text-sm text-[#505E56]">
                No unverified tariffs or room counts are published. Select an option to highlight it
                and activate the direct WhatsApp booking enquiry panel.
              </p>
            </div>
            {selectedRoom && (
              <div className="text-sm text-[#12271D] shrink-0">
                Selected: <strong className="font-medium">{selectedRoom.roomName}</strong>
              </div>
            )}
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {ROOM_SHOWCASE_ITEMS.map((room, idx) => {
            const isSelected = selectedRoomId === room.id;
            const galleryIdx = ROOM_GALLERY.findIndex((g) => g.id === room.galleryId);

            return (
              <Reveal key={room.id} variant="up" delayMs={idx * 95}>
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-sm border transition-all duration-300 ${
                    isSelected
                      ? 'border-[#12271D] ring-2 ring-[#12271D] bg-[#F1EAE0] shadow-[0_18px_42px_-24px_rgba(18,39,29,0.45)]'
                      : 'border-[#DCD1BF] bg-[#FAF7F2] hover:border-[#8F6E34]/70 hover:shadow-[0_14px_32px_-24px_rgba(18,39,29,0.3)]'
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

                    {/* Subtle lightbox preview trigger */}
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(galleryIdx >= 0 ? galleryIdx : 0)}
                      aria-label={`View larger preview of ${room.roomName}`}
                      className="btn-press absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#12271D]/80 text-[#FAF7F2] hover:bg-[#12271D]"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {/* Clear functional selected state indicator */}
                    {isSelected && (
                      <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-sm bg-[#12271D] px-3 py-1.5 text-xs font-medium text-[#FAF7F2]">
                        <Check className="h-3.5 w-3.5 text-[#C8A96E]" aria-hidden="true" />
                        <span>Selected</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                    <div className="space-y-3">
                      <p className="text-[11px] tracking-wide text-[#8F6E34]">{room.label}</p>
                      <h3 className="font-display text-2xl font-medium text-[#12271D]">
                        {room.roomName}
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
                    </div>

                    <div className="space-y-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => handleSelectRoom(room.id)}
                        aria-pressed={isSelected}
                        className={`btn-press flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-sm font-medium ${
                          isSelected
                            ? 'bg-[#12271D] text-[#FAF7F2]'
                            : 'border border-[#12271D] bg-transparent text-[#12271D] hover:bg-[#12271D] hover:text-[#FAF7F2]'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-4 w-4 text-[#C8A96E]" aria-hidden="true" />
                            <span>Room Selected</span>
                          </>
                        ) : (
                          <span>Select Room</span>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-[#505E56]">
          Accuracy notice: Sample listings and illustrative visuals above are marked pending client
          confirmation of final room names, photography, and tariffs.
        </p>
      </section>

      {/* Step 3: Dynamic Booking Summary, Optional Details & Book Now CTA */}
      <section
        id="booking-panel"
        className="border-y border-[#DCD1BF] bg-[#F1EAE0] scroll-mt-20"
      >
        <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left column: Booking selection summary */}
            <Reveal variant="left" className="lg:col-span-5 space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
                  Step 02 · Review &amp; Book Now
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#12271D]">
                  WhatsApp booking enquiry
                </h2>
                <p className="text-sm leading-relaxed text-[#505E56]">
                  Clicking <strong>Book Now</strong> opens a WhatsApp enquiry message pre-filled
                  with your selected room. This is an enquiry-based booking flow — rooms are not
                  automatically reserved until the hotel confirms directly.
                </p>
              </div>

              <div className="rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] p-6 space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-[#E6DDD0] pb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#8F6E34]">
                      Selected Room
                    </p>
                    <p className="mt-1 font-display text-2xl font-medium text-[#12271D]">
                      {selectedRoom ? selectedRoom.roomName : 'No room selected yet'}
                    </p>
                  </div>
                  {selectedRoom && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRoomId(null);
                        setBookingPreview(null);
                        scrollToId('room-selection', -84);
                      }}
                      className="text-xs font-medium text-[#505E56] underline underline-offset-4 hover:text-[#12271D] shrink-0"
                    >
                      Change Room
                    </button>
                  )}
                </div>

                {selectedRoom ? (
                  <p className="text-sm text-[#505E56]">
                    Your enquiry will reference <strong>{HOTEL_CONFIG.name}</strong> and{' '}
                    <strong>{selectedRoom.roomName}</strong>. Optional dates and guest details on
                    the right will be included automatically.
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => scrollToId('room-selection', -84)}
                    className="btn-press inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#12271D] px-4 py-2 text-xs font-medium text-[#12271D] hover:bg-[#12271D] hover:text-[#FAF7F2]"
                  >
                    Choose a room above
                  </button>
                )}
              </div>
            </Reveal>

            {/* Right column: Compact optional fields + Book Now trigger */}
            <Reveal variant="right" delayMs={100} className="lg:col-span-7">
              <div className="rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] p-6 sm:p-8 space-y-5">
                <div className="space-y-1">
                  <h3 className="font-display text-2xl font-medium text-[#12271D]">
                    Optional stay details
                  </h3>
                  <p className="text-xs text-[#505E56]">
                    All fields below are optional — you can proceed directly to Book Now once a room
                    is selected.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="bk-checkin" className="block text-sm font-medium text-[#18211C]">
                      Check-In Date
                    </label>
                    <input
                      id="bk-checkin"
                      type="date"
                      min={today}
                      value={checkIn}
                      onChange={(e) => {
                        setCheckIn(e.target.value);
                        setBookingPreview(null);
                      }}
                      className="w-full min-h-[44px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] tabular-nums focus:border-[#12271D] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="bk-checkout" className="block text-sm font-medium text-[#18211C]">
                      Check-Out Date
                    </label>
                    <input
                      id="bk-checkout"
                      type="date"
                      min={checkIn || today}
                      value={checkOut}
                      onChange={(e) => {
                        setCheckOut(e.target.value);
                        setBookingPreview(null);
                      }}
                      className="w-full min-h-[44px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] tabular-nums focus:border-[#12271D] focus:outline-none"
                    />
                  </div>
                </div>
                {errors.dates && (
                  <p role="alert" className="text-xs text-[#8C2F2F]">
                    {errors.dates}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="space-y-1.5">
                    <label htmlFor="bk-guests" className="block text-sm font-medium text-[#18211C]">
                      Guests
                    </label>
                    <input
                      id="bk-guests"
                      type="number"
                      min={1}
                      max={30}
                      step={1}
                      value={guests}
                      onChange={(e) => {
                        setGuests(e.target.value);
                        setBookingPreview(null);
                      }}
                      placeholder="e.g. 2"
                      className="w-full min-h-[44px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] tabular-nums placeholder:text-[#505E56]/70 focus:border-[#12271D] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="bk-name" className="block text-sm font-medium text-[#18211C]">
                      Your Name
                    </label>
                    <input
                      id="bk-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        setBookingPreview(null);
                      }}
                      placeholder="Optional"
                      className="w-full min-h-[44px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] placeholder:text-[#505E56]/70 focus:border-[#12271D] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="bk-phone" className="block text-sm font-medium text-[#18211C]">
                      Phone Number
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setBookingPreview(null);
                      }}
                      placeholder="Optional"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] tabular-nums placeholder:text-[#505E56]/70 focus:border-[#12271D] focus:outline-none"
                    />
                  </div>
                </div>
                {errors.phone && (
                  <p role="alert" className="text-xs text-[#8C2F2F]">
                    {errors.phone}
                  </p>
                )}

                <div className="space-y-1.5">
                  <label htmlFor="bk-notes" className="block text-sm font-medium text-[#18211C]">
                    Additional Requirements
                  </label>
                  <textarea
                    id="bk-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      setBookingPreview(null);
                    }}
                    placeholder="e.g. Early check-in request, extra bedding enquiry, or parking question."
                    className="w-full rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] placeholder:text-[#505E56]/70 focus:border-[#12271D] focus:outline-none"
                  />
                </div>

                {/* Primary Book Now Action */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleBookNow}
                    className={`btn-press inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm px-8 py-3 text-sm font-medium ${
                      selectedRoom
                        ? 'bg-[#12271D] text-[#FAF7F2] hover:bg-[#1E4030]'
                        : 'bg-[#505E56]/30 text-[#18211C]/75 hover:bg-[#505E56]/40'
                    }`}
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {selectedRoom ? `Book Now — ${selectedRoom.roomName}` : 'Select a Room to Book'}
                    </span>
                  </button>
                </div>

                {/* Formatted WhatsApp Preview & Setup Notice */}
                {bookingPreview && selectedRoom && (
                  <div
                    id="booking-confirmation"
                    role="status"
                    aria-live="polite"
                    className="mt-6 scroll-mt-24 rounded-sm border border-[#12271D]/30 bg-[#F1EAE0] p-5 sm:p-6 space-y-4"
                  >
                    <div className="space-y-1">
                      <h4 className="font-display text-2xl font-medium text-[#12271D]">
                        WhatsApp booking message ready
                      </h4>
                      <p className="text-xs leading-relaxed text-[#505E56]">
                        Review your message below. Sending via WhatsApp requires you to press{' '}
                        <strong>Send</strong> manually inside WhatsApp — this does not confirm a
                        reservation automatically.
                      </p>
                    </div>

                    <pre className="whitespace-pre-wrap break-words rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] p-4 font-sans text-sm leading-relaxed text-[#18211C]">
                      {bookingPreview}
                    </pre>

                    {!hasVerifiedWhatsApp && (
                      <div className="rounded-sm border border-[#8F6E34]/40 bg-[#FAF7F2] px-4 py-3 text-xs leading-relaxed text-[#18211C]">
                        <strong>WhatsApp number not yet configured:</strong> To protect visitors
                        from broken or fake links, the direct WhatsApp launch stays disabled until
                        Hotel Gulmarg’s verified number is entered in{' '}
                        <code className="font-mono bg-[#F1EAE0] px-1.5 py-0.5 rounded-sm">
                          src/config/hotelConfig.ts
                        </code>
                        . Use <strong>Copy Message</strong> below to test your formatted booking
                        text.
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      {hasVerifiedWhatsApp && liveWhatsAppUrl ? (
                        <a
                          href={liveWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#12271D] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] hover:bg-[#1E4030]"
                        >
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          <span>Open WhatsApp &amp; Send</span>
                          <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-sm bg-[#505E56]/30 px-6 py-2.5 text-sm font-medium text-[#18211C]/60"
                        >
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          <span>WhatsApp Number Pending</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={handleCopyPreview}
                        className="btn-press inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#12271D] px-5 py-2.5 text-sm font-medium text-[#12271D] hover:bg-[#12271D] hover:text-[#FAF7F2]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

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
              priority requirement in the optional notes field before booking.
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

      {/* Compact Sticky Selection Bar (Appears ONLY when a room is selected; <=15% mobile height) */}
      {selectedRoom && (
        <div
          role="region"
          aria-label="Selected room booking bar"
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
              onClick={handleBookNow}
              className="btn-press inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-sm bg-[#FAF7F2] px-5 py-2 text-xs sm:text-sm font-medium text-[#12271D] hover:bg-[#E6DDD0] whitespace-nowrap"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Book Now</span>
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
