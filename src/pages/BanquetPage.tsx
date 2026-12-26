import { useState, type FormEvent } from 'react';
import { MessageSquare } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { Lightbox } from '../components/Lightbox';
import { EnquiryResultPanel } from '../components/EnquiryResultPanel';
import {
  BANQUET_EVENT_TYPES,
  BANQUET_SPEC_ROWS,
  GALLERY_ITEMS,
} from '../data/gallery';
import {
  buildEventEnquiryMessage,
  getTodayIsoDate,
  validateIndianOrIntlPhone,
} from '../utils/whatsapp';
import { HOTEL_CONFIG } from '../config/hotelConfig';

const BANQUET_GALLERY = [
  GALLERY_ITEMS[4],
  GALLERY_ITEMS[5],
  GALLERY_ITEMS[0],
];

interface EventFormErrors {
  name?: string;
  phone?: string;
  eventType?: string;
  eventDate?: string;
  guests?: string;
}

export function BanquetPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState<string>(BANQUET_EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState('');
  const [guests, setGuests] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<EventFormErrors>({});
  const [formattedMessage, setFormattedMessage] = useState<string | null>(null);

  const today = getTodayIsoDate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: EventFormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const phoneError = validateIndianOrIntlPhone(phone);
    if (phoneError) {
      nextErrors.phone = phoneError;
    }

    if (!eventType.trim()) {
      nextErrors.eventType = 'Please choose an event type.';
    }

    if (!eventDate) {
      nextErrors.eventDate = 'Please select your expected event date.';
    } else if (eventDate < today) {
      nextErrors.eventDate = 'Please select today or a future date.';
    }

    const guestNum = Number(guests);
    if (!guests.trim() || Number.isNaN(guestNum) || !Number.isInteger(guestNum) || guestNum < 1) {
      nextErrors.guests = 'Please enter a valid estimated number of guests (whole number).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const text = buildEventEnquiryMessage({
      name,
      phone,
      eventType,
      eventDate,
      guests,
      message,
    });
    setFormattedMessage(text);
  };

  return (
    <div className="page-enter">
      <SeoHead
        title="Banquet & Events – Hotel Gulmarg, Aligarh"
        description="Enquire about weddings, receptions, family gatherings, and meetings at Hotel Gulmarg in Aligarh. Send a formatted event enquiry directly via WhatsApp."
        path="/banquet"
        pageName="Banquet & Events"
      />

      {/* Forest Green Editorial Hero */}
      <section className="bg-[#163024] text-[#FAF7F2]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C5A56A]">
                Banquet &amp; Events
              </p>
              <h1
                className="font-display font-medium leading-tight text-[#FAF7F2]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Host meaningful gatherings in {HOTEL_CONFIG.shortCity}
              </h1>
              <p className="text-base leading-relaxed text-[#D8D1C3]">
                Submit your expected event date, type of occasion, and estimated guest count to
                request confirmed venue capacity, availability, and custom package details from{' '}
                {HOTEL_CONFIG.name}.
              </p>
              <div className="pt-2">
                <a
                  href="#event-enquiry"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#FAF7F2] px-6 py-2.5 text-sm font-medium text-[#163024] transition-colors hover:bg-[#E7DFD0]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Start Event Enquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="space-y-2">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#2A5440] bg-[#0E2018]">
                  <SafeImage
                    src={BANQUET_GALLERY[0].src}
                    alt={BANQUET_GALLERY[0].alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                    wrapperClassName="h-full w-full"
                  />
                </div>
                <figcaption className="text-xs text-[#B8C4BC]">
                  Illustrative banquet setup · Actual venue photographs pending client approval
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Celebration Categories */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
              Occasions &amp; Enquiries
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
              Events you can enquire about
            </h2>
            <p className="text-sm leading-relaxed text-[#526058]">
              Final suitability, seating arrangements, and catering permissions are confirmed
              directly by Hotel Gulmarg based on your event date and guest count.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: '01.',
                title: 'Weddings & Receptions',
                desc: 'Share dates early to enquire about hall availability and optional guest accommodation blocks.',
              },
              {
                num: '02.',
                title: 'Engagement Functions',
                desc: 'Intimate family ceremonies, ring exchanges, and pre-wedding gatherings tailored on enquiry.',
              },
              {
                num: '03.',
                title: 'Family Celebrations',
                desc: 'Anniversaries, birthdays, farewell dinners, and community get-togethers.',
              },
              {
                num: '04.',
                title: 'Meetings & Conferences',
                desc: 'Enquire regarding institutional discussions, workshops, or formal group sessions.',
              },
            ].map((item) => (
              <div key={item.num} className="border-t border-[#DDD3C2] pt-5 space-y-2">
                <p className="text-xs font-medium text-[#8F6E34] tabular-nums">{item.num}</p>
                <h3 className="font-display text-2xl font-medium text-[#163024]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#526058]">{item.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Banquet Specifications (Honest Unconfirmed Matrix) */}
      <section className="border-y border-[#DDD3C2] bg-[#F3EDE2]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                  Venue Details
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
                  Banquet specifications awaiting client confirmation
                </h2>
                <p className="text-sm leading-relaxed text-[#526058]">
                  We intentionally avoid inventing guest capacities, square footage, catering rates,
                  or package prices. Each line below will be finalized directly with Hotel Gulmarg
                  management.
                </p>
              </div>

              <div className="lg:col-span-7">
                <dl className="divide-y divide-[#DDD3C2] border-y border-[#DDD3C2] text-sm">
                  {BANQUET_SPEC_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <dt className="font-medium text-[#1A231E]">{row.label}</dt>
                      <dd className="text-[#526058]">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visual Gallery Preview */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <div className="space-y-2 mb-8">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
              Event Gallery Preview
            </p>
            <h2 className="font-display text-3xl font-medium text-[#163024]">
              Illustrative venue &amp; dining visuals
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {BANQUET_GALLERY.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DDD3C2] bg-[#F3EDE2]">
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
        </Reveal>
      </section>

      {/* Dedicated Event Enquiry Form */}
      <section
        id="event-enquiry"
        className="border-t border-[#DDD3C2] bg-[#FAF7F2] scroll-mt-20"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                Banquet Enquiry Form
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
                Request event availability &amp; details
              </h2>
              <p className="text-base leading-relaxed text-[#526058]">
                Complete the required fields to generate a structured event enquiry message. Nothing
                is submitted to an automated backend — you send the final message yourself through
                WhatsApp.
              </p>
              <p className="text-xs leading-relaxed text-[#526058] border-t border-[#DDD3C2] pt-4">
                Note: After opening WhatsApp, review your formatted details and press Send inside
                the app so the hotel desk receives your enquiry.
              </p>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-sm border border-[#DDD3C2] bg-[#F3EDE2]/60 p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="event-name" className="block text-sm font-medium text-[#1A231E]">
                      Full Name <span className="text-[#8F6E34]">*</span>
                    </label>
                    <input
                      id="event-name"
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
                    <label htmlFor="event-phone" className="block text-sm font-medium text-[#1A231E]">
                      Phone Number <span className="text-[#8F6E34]">*</span>
                    </label>
                    <input
                      id="event-phone"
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

                <div className="space-y-1.5">
                  <label htmlFor="event-type" className="block text-sm font-medium text-[#1A231E]">
                    Event Type <span className="text-[#8F6E34]">*</span>
                  </label>
                  <select
                    id="event-type"
                    required
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    aria-invalid={Boolean(errors.eventType)}
                    className="w-full min-h-[44px] rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] focus:border-[#163024] focus:outline-none"
                  >
                    {BANQUET_EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.eventType && (
                    <p role="alert" className="text-xs text-[#8C2F2F]">
                      {errors.eventType}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="event-date" className="block text-sm font-medium text-[#1A231E]">
                      Expected Event Date <span className="text-[#8F6E34]">*</span>
                    </label>
                    <input
                      id="event-date"
                      type="date"
                      min={today}
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      aria-invalid={Boolean(errors.eventDate)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] tabular-nums focus:border-[#163024] focus:outline-none"
                    />
                    {errors.eventDate && (
                      <p role="alert" className="text-xs text-[#8C2F2F]">
                        {errors.eventDate}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="event-guests" className="block text-sm font-medium text-[#1A231E]">
                      Estimated Number of Guests <span className="text-[#8F6E34]">*</span>
                    </label>
                    <input
                      id="event-guests"
                      type="number"
                      min={1}
                      step={1}
                      required
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      placeholder="e.g. 120"
                      aria-invalid={Boolean(errors.guests)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] tabular-nums placeholder:text-[#526058]/70 focus:border-[#163024] focus:outline-none"
                    />
                    {errors.guests && (
                      <p role="alert" className="text-xs text-[#8C2F2F]">
                        {errors.guests}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="event-notes" className="block text-sm font-medium text-[#1A231E]">
                    Additional Message (optional)
                  </label>
                  <textarea
                    id="event-notes"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share timing preferences, catering questions, seating notes, or room requirements for guests."
                    className="w-full rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] placeholder:text-[#526058]/70 focus:border-[#163024] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#163024] px-7 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#1F4131]"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Event WhatsApp Enquiry</span>
                  </button>
                </div>
              </form>

              {formattedMessage && (
                <EnquiryResultPanel
                  heading="Event enquiry ready for WhatsApp"
                  message={formattedMessage}
                  onReset={() => setFormattedMessage(null)}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        items={BANQUET_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
