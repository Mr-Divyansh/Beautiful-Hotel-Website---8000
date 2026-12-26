import { useState, type FormEvent } from 'react';
import { Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { Lightbox } from '../components/Lightbox';
import { MapSection } from '../components/MapSection';
import { EnquiryResultPanel } from '../components/EnquiryResultPanel';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/gallery';
import {
  HOTEL_CONFIG,
  hasVerifiedAddress,
  hasVerifiedEmail,
  hasVerifiedPhone,
  hasVerifiedWhatsApp,
} from '../config/hotelConfig';
import {
  buildContactEnquiryMessage,
  getWhatsAppUrl,
  validateEmailOptional,
  validateIndianOrIntlPhone,
} from '../utils/whatsapp';

interface ContactErrors {
  name?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Enquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [formattedMessage, setFormattedMessage] = useState<string | null>(null);

  const filteredGallery =
    selectedCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const directWhatsappUrl = getWhatsAppUrl(
    `Hello ${HOTEL_CONFIG.name}, I would like to get in touch.`
  );

  const handleFilterChange = (category: GalleryCategory) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ContactErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const phoneError = validateIndianOrIntlPhone(phone);
    if (phoneError) {
      nextErrors.phone = phoneError;
    }

    const emailError = validateEmailOptional(email);
    if (emailError) {
      nextErrors.email = emailError;
    }

    if (subject.trim().length < 2) {
      nextErrors.subject = 'Please specify a short subject.';
    }

    if (message.trim().length < 8) {
      nextErrors.message = 'Please enter your message (at least 8 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setFormattedMessage(
      buildContactEnquiryMessage({
        name,
        phone,
        email: email.trim() || undefined,
        subject,
        message,
      })
    );
  };

  return (
    <div className="page-enter">
      <SeoHead
        title="Contact & Gallery – Hotel Gulmarg, Aligarh"
        description="View Hotel Gulmarg contact channels, Google Maps directions, general enquiry form, and categorized gallery preview in Aligarh, Uttar Pradesh."
        path="/contact"
        pageName="Contact & Gallery"
      />

      {/* Deep Forest Editorial Header */}
      <section className="bg-[#12271D] text-[#FAF7F2]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] uppercase text-[#C8A96E]">
            <span className="inline-block h-px w-8 bg-[#C8A96E]" aria-hidden="true" />
            <span>Contact &amp; Gallery</span>
          </div>
          <h1
            className="mt-4 max-w-3xl font-display font-medium leading-[1.08] text-[#FAF7F2]"
            style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.9rem)' }}
          >
            Reach {HOTEL_CONFIG.name} &amp; browse <em className="italic font-normal text-[#E8D8B9]">visuals</em>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D8D1C3]">
            Find Google Maps directions to Aligarh, inspect verified contact details, prepare a
            WhatsApp message, and explore our full categorized gallery.
          </p>
        </div>
      </section>

      {/* Contact Channels */}
      <section className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              key: 'phone',
              icon: Phone,
              title: 'Phone',
              content: hasVerifiedPhone ? (
                <a
                  href={HOTEL_CONFIG.contact.phoneTel ?? undefined}
                  className="inline-block text-sm font-medium text-[#12271D] underline underline-offset-4 tabular-nums hover:text-[#8F6E34]"
                >
                  {HOTEL_CONFIG.contact.phoneDisplay}
                </a>
              ) : (
                <p className="text-sm text-[#505E56]">
                  Pending client confirmation. Click-to-call activates once confirmed.
                </p>
              ),
            },
            {
              key: 'whatsapp',
              icon: MessageSquare,
              title: 'WhatsApp',
              content:
                hasVerifiedWhatsApp && directWhatsappUrl ? (
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm font-medium text-[#12271D] underline underline-offset-4 hover:text-[#8F6E34]"
                  >
                    Start WhatsApp chat
                  </a>
                ) : (
                  <p className="text-sm text-[#505E56]">
                    Pending client confirmation. Direct link activates once confirmed.
                  </p>
                ),
            },
            {
              key: 'email',
              icon: Mail,
              title: 'Email',
              content: hasVerifiedEmail ? (
                <a
                  href={`mailto:${HOTEL_CONFIG.contact.email}`}
                  className="inline-block break-all text-sm font-medium text-[#12271D] underline underline-offset-4 hover:text-[#8F6E34]"
                >
                  {HOTEL_CONFIG.contact.email}
                </a>
              ) : (
                <p className="text-sm text-[#505E56]">
                  Pending client confirmation. Email link activates once confirmed.
                </p>
              ),
            },
            {
              key: 'address',
              icon: MapPin,
              title: 'Address',
              content: (
                <p className="text-sm leading-relaxed text-[#505E56]">
                  {hasVerifiedAddress
                    ? `${HOTEL_CONFIG.contact.streetAddress}, ${HOTEL_CONFIG.contact.cityRegion}`
                    : HOTEL_CONFIG.contact.addressPlaceholder}
                </p>
              ),
            },
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.key} variant="up" delayMs={idx * 80}>
                <div className="h-full rounded-sm border border-[#DCD1BF] bg-[#F1EAE0]/70 p-6 space-y-3 transition-colors duration-200 hover:border-[#8F6E34]/60">
                  <Icon className="h-5 w-5 text-[#8F6E34]" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-medium text-[#12271D]">{card.title}</h2>
                  {card.content}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Google Maps & Directions */}
      <section
        id="location"
        className="border-y border-[#DCD1BF] bg-[#F1EAE0] scroll-mt-20"
      >
        <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-28">
          <Reveal variant="up">
            <MapSection />
          </Reveal>
        </div>
      </section>

      {/* Photo Gallery with Lightbox & Category Tabs */}
      <section id="gallery" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-28 scroll-mt-20">
        <Reveal variant="up">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl space-y-2.5">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
                Photo Gallery
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#12271D]">
                Property, rooms, banquet &amp; dining visuals
              </h2>
              <p className="text-sm text-[#505E56]">
                Click any photograph to open the lightbox. All images shown are illustrative visuals
                until Hotel Gulmarg provides verified property photography.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter gallery visuals by category"
              className="flex flex-wrap items-center gap-1 rounded-sm bg-[#F1EAE0] p-1 border border-[#DCD1BF]"
            >
              {GALLERY_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(cat.id)}
                    className={`btn-press min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#12271D] text-[#FAF7F2]'
                        : 'text-[#505E56] hover:text-[#12271D]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGallery.map((item, idx) => (
            <Reveal key={`${selectedCategory}-${item.id}`} variant="up" delayMs={idx * 75}>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-[#8F6E34]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DCD1BF] bg-[#F1EAE0]">
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    wrapperClassName="h-full w-full"
                  />
                </div>
                <div className="mt-3.5 space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#8F6E34]">
                    <span>{item.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#505E56]">{item.disclosure}</span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#12271D] transition-colors group-hover:text-[#8F6E34]">
                    {item.title}
                  </h3>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* General Contact Enquiry Form */}
      <section
        id="contact-form"
        className="border-t border-[#DCD1BF] bg-[#F1EAE0] scroll-mt-20"
      >
        <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal variant="left" className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
                General Enquiry
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#12271D]">
                Send a message to the desk
              </h2>
              <p className="text-base leading-relaxed text-[#505E56]">
                Questions about arrival directions, stay timings, or verified contact details?
                Prepare a formatted enquiry message below and send it manually via WhatsApp.
              </p>
            </Reveal>

            <Reveal variant="right" delayMs={100} className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#18211C]">
                      Full Name <span className="text-[#8F6E34]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] placeholder:text-[#505E56]/70 focus:border-[#12271D] focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs text-[#8C2F2F]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#18211C]">
                      Phone Number <span className="text-[#8F6E34]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98XXXXXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] tabular-nums placeholder:text-[#505E56]/70 focus:border-[#12271D] focus:outline-none"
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
                    <label htmlFor="contact-email" className="block text-sm font-medium text-[#18211C]">
                      Email (optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] placeholder:text-[#505E56]/70 focus:border-[#12271D] focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs text-[#8C2F2F]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-[#18211C]">
                      Subject <span className="text-[#8F6E34]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] focus:border-[#12271D] focus:outline-none"
                    />
                    {errors.subject && (
                      <p role="alert" className="text-xs text-[#8C2F2F]">
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#18211C]">
                    Message <span className="text-[#8F6E34]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question or enquiry details here."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#18211C] placeholder:text-[#505E56]/70 focus:border-[#12271D] focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs text-[#8C2F2F]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-press inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#12271D] px-8 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-[#1E4030]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare WhatsApp Message</span>
                </button>
              </form>

              {formattedMessage && (
                <EnquiryResultPanel
                  heading="Contact enquiry ready for WhatsApp"
                  message={formattedMessage}
                  onReset={() => setFormattedMessage(null)}
                />
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <Lightbox
        items={filteredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
