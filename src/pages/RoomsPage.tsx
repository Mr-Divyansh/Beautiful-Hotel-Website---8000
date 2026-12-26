import { useState, type FormEvent } from 'react';
import { MessageSquare } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { Lightbox } from '../components/Lightbox';
import { EnquiryResultPanel } from '../components/EnquiryResultPanel';
import { AMENITY_GROUPS, GALLERY_ITEMS, ROOM_SHOWCASE_ITEMS } from '../data/gallery';
import {
  buildRoomEnquiryMessage,
  getTodayIsoDate,
  validateIndianOrIntlPhone,
} from '../utils/whatsapp';
import { HOTEL_CONFIG } from '../config/hotelConfig';

const ROOM_GALLERY = GALLERY_ITEMS.filter((item) => item.category === 'rooms' || item.id === 'courtyard-lobby');

interface FormErrors {
  name?: string;
  phone?: string;
  dates?: string;
  message?: string;
}

export function RoomsPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [roomPreference, setRoomPreference] = useState('General Room Enquiry');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [formattedMessage, setFormattedMessage] = useState<string | null>(null);

  const today = getTodayIsoDate();

  const handleSelectRoomEnquiry = (preset: string) => {
    setRoomPreference(preset);
    const el = document.getElementById('room-enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const phoneError = validateIndianOrIntlPhone(phone);
    if (phoneError) {
      nextErrors.phone = phoneError;
    }

    if (checkIn && checkOut && checkOut < checkIn) {
      nextErrors.dates = 'Check-out date cannot be earlier than the check-in date.';
    }

    if (message.trim().length < 8) {
      nextErrors.message = 'Please add a short note about your enquiry (at least 8 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const text = buildRoomEnquiryMessage({
      name,
      phone,
      roomPreference,
      checkIn: checkIn || undefined,
      checkOut: checkOut || undefined,
      guests: guests.trim() || undefined,
      message,
    });

    setFormattedMessage(text);
  };

  return (
    <div className="page-enter">
      <SeoHead
        title="Rooms & Amenities – Hotel Gulmarg, Aligarh"
        description="View room presentation highlights, amenity confirmation topics, and send a direct WhatsApp room enquiry to Hotel Gulmarg in Aligarh, Uttar Pradesh."
        path="/rooms"
        pageName="Rooms & Amenities"
      />

      {/* Page Header */}
      <section className="border-b border-[#DDD3C2] bg-[#F3EDE2]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-20">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
            Accommodation
          </p>
          <h1
            className="mt-3 max-w-3xl font-display font-medium leading-tight text-[#163024]"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
          >
            Rooms &amp; amenities
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#526058]">
            Browse our accommodation presentation layouts and submit a room enquiry through
            WhatsApp to receive verified room types, current availability, and tariff directly from
            the hotel desk.
          </p>
        </div>
      </section>

      {/* Transparent Client Verification Notice */}
      <section className="mx-auto max-w-[1200px] px-5 pt-12 sm:px-8">
        <div className="rounded-sm border border-[#DDD3C2] bg-[#F3EDE2] px-5 py-4 text-sm leading-relaxed text-[#1A231E]">
          <strong>Important accuracy note:</strong> No room counts, prices, or unverified room
          categories are published on this page. The listings and photographs below are sample
          presentations prepared for client approval and real photography replacement.
        </div>
      </section>

      {/* Detailed Room Highlights */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-20 space-y-16">
        {ROOM_SHOWCASE_ITEMS.map((room, index) => {
          const galleryPos = ROOM_GALLERY.findIndex((item) => item.id === room.galleryId);
          const isReversed = index % 2 === 1;

          return (
            <Reveal key={room.id}>
              <article className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(galleryPos >= 0 ? galleryPos : 0)}
                    className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-[#8F6E34]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DDD3C2] bg-[#F3EDE2]">
                      <SafeImage
                        src={room.image}
                        alt={room.imageAlt}
                        width={1200}
                        height={896}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        wrapperClassName="h-full w-full"
                      />
                    </div>
                    <p className="mt-2.5 text-xs text-[#526058]">
                      Click image to inspect larger preview · Illustrative visual (replace with client photo)
                    </p>
                  </button>
                </div>

                <div className={`lg:col-span-6 space-y-5 ${isReversed ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                    {room.label}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
                    {room.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[#526058]">{room.summary}</p>

                  <dl className="divide-y divide-[#DDD3C2] border-y border-[#DDD3C2] text-sm">
                    {room.details.map((detail) => (
                      <div
                        key={detail.label}
                        className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <dt className="font-medium text-[#1A231E]">{detail.label}</dt>
                        <dd className="text-[#526058]">{detail.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectRoomEnquiry(room.inquiryPreset)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#163024] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#1F4131]"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      <span>Enquire for This Room</span>
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      {/* Room Gallery Strip */}
      <section className="border-y border-[#DDD3C2] bg-[#F3EDE2]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-20">
          <div className="space-y-2 mb-8">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
              Room Visual Gallery
            </p>
            <h2 className="font-display text-3xl font-medium text-[#163024]">
              Click any visual to open full view
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {ROOM_GALLERY.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DDD3C2] bg-[#FAF7F2]">
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    wrapperClassName="h-full w-full"
                  />
                </div>
                <p className="mt-2.5 text-sm font-medium text-[#163024] group-hover:text-[#8F6E34] transition-colors">
                  {item.title}
                </p>
                <p className="text-xs text-[#526058]">{item.disclosure}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Checklist */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
              Available Amenities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
              Amenity topics to confirm with {HOTEL_CONFIG.name}
            </h2>
            <p className="text-sm leading-relaxed text-[#526058]">
              Final amenities vary by room and require hotel confirmation. Please mention any
              specific requirement in the enquiry form below.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {AMENITY_GROUPS.map((group) => (
              <div key={group.number} className="space-y-4">
                <div className="border-b border-[#163024] pb-3">
                  <p className="text-xs font-medium text-[#8F6E34] tabular-nums">{group.number}.</p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-[#163024]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#526058]">{group.note}</p>
                </div>
                <ul className="divide-y divide-[#E7DFD0] text-sm">
                  {group.items.map((amenity) => (
                    <li key={amenity.name} className="py-3 space-y-0.5">
                      <p className="font-medium text-[#1A231E]">{amenity.name}</p>
                      <p className="text-xs text-[#526058]">{amenity.status}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Dedicated Room Enquiry Form */}
      <section
        id="room-enquiry"
        className="border-t border-[#DDD3C2] bg-[#FAF7F2] scroll-mt-20"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                Direct WhatsApp Enquiry
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
                Send a room enquiry
              </h2>
              <p className="text-base leading-relaxed text-[#526058]">
                Fill in your stay details below. Submitting prepares a clean, pre-formatted WhatsApp
                message with your name, phone number, and requirements.
              </p>

              <div className="border-t border-[#DDD3C2] pt-5 space-y-3 text-sm text-[#526058]">
                <h3 className="font-display text-xl font-medium text-[#163024]">
                  How enquiries work
                </h3>
                <ol className="list-decimal list-inside space-y-2 leading-relaxed">
                  <li>Enter your name, phone number, and enquiry details.</li>
                  <li>Click “Prepare WhatsApp Enquiry” to validate and format your message.</li>
                  <li>Review the message preview and open WhatsApp to send it manually.</li>
                </ol>
                <p className="pt-1 text-xs">
                  This website does not store your form submission on a server and does not process
                  online payments or instant bookings.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-sm border border-[#DDD3C2] bg-[#F3EDE2]/60 p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="room-name" className="block text-sm font-medium text-[#1A231E]">
                      Full Name <span className="text-[#8F6E34]">*</span>
                    </label>
                    <input
                      id="room-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] placeholder:text-[#526058]/70 focus:border-[#163024] focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs text-[#8C2F2F]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="room-phone" className="block text-sm font-medium text-[#1A231E]">
                      Phone Number <span className="text-[#8F6E34]">*</span>
                    </label>
                    <input
                      id="room-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98XXXXXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] tabular-nums placeholder:text-[#526058]/70 focus:border-[#163024] focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="text-xs text-[#8C2F2F]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="room-type" className="block text-sm font-medium text-[#1A231E]">
                      Enquiry Subject
                    </label>
                    <select
                      id="room-type"
                      value={roomPreference}
                      onChange={(e) => setRoomPreference(e.target.value)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] focus:border-[#163024] focus:outline-none"
                    >
                      <option value="General Room Enquiry">General Room Enquiry</option>
                      <option value="Double Room Enquiry">Double Room Enquiry</option>
                      <option value="Twin Room Enquiry">Twin Room Enquiry</option>
                      <option value="Family or Group Stay">Family or Group Stay</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="room-guests" className="block text-sm font-medium text-[#1A231E]">
                      Approximate Guests (optional)
                    </label>
                    <input
                      id="room-guests"
                      type="text"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      placeholder="e.g. 2 Adults"
                      className="w-full min-h-[44px] rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] placeholder:text-[#526058]/70 focus:border-[#163024] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="room-checkin" className="block text-sm font-medium text-[#1A231E]">
                      Preferred Check-In (optional)
                    </label>
                    <input
                      id="room-checkin"
                      type="date"
                      min={today}
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] tabular-nums focus:border-[#163024] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="room-checkout" className="block text-sm font-medium text-[#1A231E]">
                      Preferred Check-Out (optional)
                    </label>
                    <input
                      id="room-checkout"
                      type="date"
                      min={checkIn || today}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] tabular-nums focus:border-[#163024] focus:outline-none"
                    />
                  </div>
                </div>
                {errors.dates && (
                  <p role="alert" className="text-xs text-[#8C2F2F]">
                    {errors.dates}
                  </p>
                )}

                <div className="space-y-1.5">
                  <label htmlFor="room-message" className="block text-sm font-medium text-[#1A231E]">
                    Enquiry Details <span className="text-[#8F6E34]">*</span>
                  </label>
                  <textarea
                    id="room-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your stay dates, number of rooms needed, or questions about AC / facilities."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] placeholder:text-[#526058]/70 focus:border-[#163024] focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs text-[#8C2F2F]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#163024] px-7 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#1F4131]"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare WhatsApp Enquiry</span>
                  </button>
                </div>
              </form>

              {formattedMessage && (
                <EnquiryResultPanel
                  heading="Room enquiry ready for WhatsApp"
                  message={formattedMessage}
                  onReset={() => setFormattedMessage(null)}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        items={ROOM_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
