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

      {/* Page Header */}
      <section className="border-b border-[#DDD3C2] bg-[#F3EDE2]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-20">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
            Contact &amp; Gallery
          </p>
          <h1
            className="mt-3 max-w-3xl font-display font-medium leading-tight text-[#163024]"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
          >
            Reach {HOTEL_CONFIG.name} &amp; browse visuals
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#526058]">
            Find directions to Aligarh, review verified contact options, prepare a WhatsApp message,
            and explore our categorized photo gallery below.
          </p>
        </div>
      </section>

      {/* Contact Channels */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Phone */}
          <div className="rounded-sm border border-[#DDD3C2] bg-[#F3EDE2]/60 p-6 space-y-2.5">
            <Phone className="h-5 w-5 text-[#8F6E34]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-medium text-[#163024]">Phone</h2>
            {hasVerifiedPhone ? (
              <a
                href={HOTEL_CONFIG.contact.phoneTel ?? undefined}
                className="inline-block text-sm font-medium text-[#163024] underline underline-offset-4 tabular-nums hover:text-[#8F6E34]"
              >
                {HOTEL_CONFIG.contact.phoneDisplay}
              </a>
            ) : (
              <p className="text-sm text-[#526058]">
                Pending client confirmation. Click-to-call activates once confirmed.
              </p>
            )}
          </div>

          {/* WhatsApp */}
          <div className="rounded-sm border border-[#DDD3C2] bg-[#F3EDE2]/60 p-6 space-y-2.5">
            <MessageSquare className="h-5 w-5 text-[#8F6E34]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-medium text-[#163024]">WhatsApp</h2>
            {hasVerifiedWhatsApp && directWhatsappUrl ? (
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm font-medium text-[#163024] underline underline-offset-4 hover:text-[#8F6E34]"
              >
                Start WhatsApp chat
              </a>
            ) : (
              <p className="text-sm text-[#526058]">
                Pending client confirmation. Direct link activates once confirmed.
              </p>
            )}
          </div>

          {/* Email */}
          <div className="rounded-sm border border-[#DDD3C2] bg-[#F3EDE2]/60 p-6 space-y-2.5">
            <Mail className="h-5 w-5 text-[#8F6E34]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-medium text-[#163024]">Email</h2>
            {hasVerifiedEmail ? (
              <a
                href={`mailto:${HOTEL_CONFIG.contact.email}`}
                className="inline-block break-all text-sm font-medium text-[#163024] underline underline-offset-4 hover:text-[#8F6E34]"
              >
                {HOTEL_CONFIG.contact.email}
              </a>
            ) : (
              <p className="text-sm text-[#526058]">
                Pending client confirmation. Email link activates once confirmed.
              </p>
            )}
          </div>

          {/* Location */}
          <div className="rounded-sm border border-[#DDD3C2] bg-[#F3EDE2]/60 p-6 space-y-2.5">
            <MapPin className="h-5 w-5 text-[#8F6E34]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-medium text-[#163024]">Address</h2>
            <p className="text-sm leading-relaxed text-[#526058]">
              {hasVerifiedAddress
                ? `${HOTEL_CONFIG.contact.streetAddress}, ${HOTEL_CONFIG.contact.cityRegion}`
                : HOTEL_CONFIG.contact.addressPlaceholder}
            </p>
          </div>
        </div>
      </section>

      {/* Google Maps & Directions */}
      <section
        id="location"
        className="border-y border-[#DDD3C2] bg-[#F3EDE2] scroll-mt-20"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <MapSection />
          </Reveal>
        </div>
      </section>

      {/* Photo Gallery with Lightbox & Category Tabs */}
      <section id="gallery" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24 scroll-mt-20">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl space-y-2.5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                Photo Gallery
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
                Property, rooms, banquet &amp; dining visuals
              </h2>
              <p className="text-sm text-[#526058]">
                Click any photograph to open the lightbox. All images shown are illustrative visuals
                until Hotel Gulmarg provides verified property photography.
              </p>
            </div>

            {/* Functional segmented filter tabs */}
            <div
              role="tablist"
              aria-label="Filter gallery visuals by category"
              className="flex flex-wrap items-center gap-1 rounded-sm bg-[#F3EDE2] p-1 border border-[#DDD3C2]"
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
                    className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#163024] text-[#FAF7F2]'
                        : 'text-[#526058] hover:text-[#163024]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left focus-visible:outline-2 focus-visible:outline-[#8F6E34]"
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
                <div className="mt-3 space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#8F6E34]">
                    <span>{item.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#526058]">{item.disclosure}</span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#163024] group-hover:text-[#8F6E34] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* General Contact Enquiry Form */}
      <section
        id="contact-form"
        className="border-t border-[#DDD3C2] bg-[#F3EDE2] scroll-mt-20"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                General Enquiry
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
                Send a message to the desk
              </h2>
              <p className="text-base leading-relaxed text-[#526058]">
                Have a question about arrival directions, stay timings, or verified contact details?
                Prepare a formatted enquiry message below and send it manually via WhatsApp.
              </p>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#1A231E]">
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
                      className="w-full min-h-[44px] rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] placeholder:text-[#526058]/70 focus:border-[#163024] focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs text-[#8C2F2F]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#1A231E]">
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
                    <label htmlFor="contact-email" className="block text-sm font-medium text-[#1A231E]">
                      Email (optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] placeholder:text-[#526058]/70 focus:border-[#163024] focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs text-[#8C2F2F]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-[#1A231E]">
                      Subject <span className="text-[#8F6E34]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      className="w-full min-h-[44px] rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] focus:border-[#163024] focus:outline-none"
                    />
                    {errors.subject && (
                      <p role="alert" className="text-xs text-[#8C2F2F]">
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#1A231E]">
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
                    className="w-full rounded-sm border border-[#DDD3C2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A231E] placeholder:text-[#526058]/70 focus:border-[#163024] focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="text-xs text-[#8C2F2F]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#163024] px-7 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#1F4131]"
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
            </div>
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
