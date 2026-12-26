import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { ParallaxFrame } from '../components/ParallaxFrame';
import { SafeImage } from '../components/SafeImage';
import { MapSection } from '../components/MapSection';
import { Lightbox } from '../components/Lightbox';
import { GALLERY_ITEMS, HOTEL_MEDIA, ROOM_SHOWCASE_ITEMS } from '../data/gallery';
import { HOTEL_CONFIG } from '../config/hotelConfig';

const FEATURED_GALLERY = [
  GALLERY_ITEMS[0],
  GALLERY_ITEMS[2],
  GALLERY_ITEMS[4],
];

export function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="page-enter">
      <SeoHead
        title="Hotel Gulmarg – Comfortable Stays & Events in Aligarh"
        description="Discover Hotel Gulmarg in Aligarh, Uttar Pradesh. Explore accommodation highlights, dining & banquet enquiry details, gallery visuals, and location directions."
        path="/"
        pageName="Home"
      />

      {/* A. Cinematic Full-Bleed Hero */}
      <section className="relative flex min-h-[84vh] max-h-[880px] items-end overflow-hidden bg-[#0C1D15]">
        <div className="hero-bg-settle absolute inset-0 h-full w-full">
          <ParallaxFrame strength={26} className="h-full w-full">
            <SafeImage
              src={HOTEL_MEDIA.heroCourtyard}
              alt="Illustrative architectural courtyard and arrival lobby visual in warm ivory and forest green"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
              wrapperClassName="h-full w-full"
            />
          </ParallaxFrame>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C1D15]/92 via-[#0C1D15]/48 to-[#0C1D15]/22"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 pb-14 pt-32 sm:px-8 sm:pb-20">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-5">
              <div className="hero-rise hero-delay-1 flex items-center gap-3 text-xs font-medium tracking-[0.22em] uppercase text-[#E8D8B9]">
                <span className="inline-block h-px w-8 bg-[#C8A96E]" aria-hidden="true" />
                <span>{HOTEL_CONFIG.locationLabel}</span>
              </div>

              <h1
                className="hero-rise hero-delay-2 font-display font-medium leading-[1.05] tracking-tight text-[#FAF7F2]"
                style={{ fontSize: 'clamp(2.65rem, 5.2vw, 4.75rem)' }}
              >
                Warm hospitality for <em className="italic font-normal text-[#E8D8B9]">restful stays</em> and memorable gatherings
              </h1>

              <p className="hero-rise hero-delay-3 max-w-xl text-base sm:text-lg leading-relaxed text-[#E6DDD0]">
                Discover {HOTEL_CONFIG.name}’s rooms, dining lounge preview, banquet enquiry desk,
                and direct WhatsApp booking enquiries in {HOTEL_CONFIG.shortCity}.
              </p>

              <div className="hero-rise hero-delay-4 flex flex-wrap items-center gap-4 pt-3">
                <Link
                  to="/rooms#room-selection"
                  className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#FAF7F2] px-7 py-3 text-sm font-medium text-[#12271D] hover:bg-[#E6DDD0]"
                >
                  <span>Select &amp; Book Room</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/banquet"
                  className="btn-press inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#FAF7F2]/55 px-6 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-[#FAF7F2]/10"
                >
                  Banquet Enquiries
                </Link>
              </div>
            </div>

            <div className="hero-rise hero-delay-4 hidden lg:flex flex-col items-end gap-3 text-right shrink-0">
              <span className="text-[11px] tracking-[0.22em] uppercase text-[#E8D8B9]/85">
                Scroll to explore
              </span>
              <span className="scroll-cue-line block h-12 w-px bg-[#C8A96E]" aria-hidden="true" />
            </div>
          </div>

          <p className="hero-rise hero-delay-4 mt-8 text-xs text-[#D8D1C3]/80">
            Visual note: Illustrative architectural imagery is used until verified Hotel Gulmarg photography is supplied.
          </p>
        </div>
      </section>

      {/* Architectural Overview Strip */}
      <section aria-label="Hotel overview" className="border-b border-[#DCD1BF] bg-[#F1EAE0]">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 divide-y divide-[#DCD1BF] px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 sm:px-8">
          {[
            { label: 'Location', value: HOTEL_CONFIG.locationLabel },
            { label: 'Accommodation', value: 'Select & Book on WhatsApp' },
            { label: 'Celebrations', value: 'Banquet & Event Desk' },
            { label: 'Direct Guidance', value: 'Google Maps & Directions' },
          ].map((item, idx) => (
            <Reveal
              key={item.label}
              variant="fade"
              delayMs={idx * 70}
              className={`py-7 ${
                idx % 2 === 1 ? 'sm:pl-6' : 'sm:pr-6'
              } ${idx < 3 ? 'lg:border-r lg:border-[#DCD1BF]' : ''} ${
                idx > 0 ? 'lg:pl-6' : ''
              } ${idx < 3 ? 'lg:pr-6' : ''}`}
            >
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#8F6E34]">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-xl font-medium text-[#12271D]">
                {item.value}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* B. About Introduction */}
      <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal variant="left" className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
              <span className="inline-block h-px w-6 bg-[#8F6E34]" aria-hidden="true" />
              <span>Welcome to {HOTEL_CONFIG.name}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-medium leading-[1.12] text-[#12271D]">
              A poised, comfortable base in <em className="italic font-normal">{HOTEL_CONFIG.shortCity}</em>
            </h2>
            <p className="text-base leading-relaxed text-[#505E56]">
              Designed for travellers, visiting families, academic guests, and intimate family
              occasions, {HOTEL_CONFIG.name} brings clear room discovery, banquet enquiry tools,
              and local directions together in one calm experience.
            </p>
            <p className="text-base leading-relaxed text-[#505E56]">
              To maintain complete accuracy, verified room tariffs, capacities, and official contact
              details remain pending client confirmation rather than estimated.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="btn-press group inline-flex items-center gap-2 text-sm font-medium text-[#12271D] border-b border-[#12271D]/40 pb-1 hover:border-[#8F6E34] hover:text-[#8F6E34]"
              >
                <span>Read our story</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal variant="clip" delayMs={120} className="lg:col-span-7">
            <figure className="space-y-3">
              <ParallaxFrame
                strength={18}
                className="aspect-[4/3] w-full rounded-sm border border-[#DCD1BF] bg-[#F1EAE0]"
              >
                <SafeImage
                  src={HOTEL_MEDIA.hotelExterior}
                  alt="Illustrative twilight visual of a warm ivory boutique hotel facade"
                  width={1200}
                  height={896}
                  className="h-full w-full object-cover"
                  wrapperClassName="h-full w-full"
                />
              </ParallaxFrame>
              <figcaption className="text-xs text-[#505E56]">
                Illustrative exterior visual · Replace with verified photograph of Hotel Gulmarg
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* C. Accommodation Highlights (Staggered Cards + Direct Selection Link) */}
      <section className="border-t border-[#DCD1BF] bg-[#F1EAE0]">
        <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
          <Reveal variant="up">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl space-y-3">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
                  Accommodation
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-tight text-[#12271D]">
                  Explore rooms &amp; request <em className="italic font-normal">direct booking</em>
                </h2>
              </div>
              <Link
                to="/rooms#room-selection"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#12271D] border-b border-[#12271D]/40 pb-1 hover:border-[#8F6E34] hover:text-[#8F6E34] shrink-0"
              >
                <span>Open Room Selection</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {ROOM_SHOWCASE_ITEMS.map((room, idx) => (
              <Reveal key={room.id} variant="up" delayMs={idx * 100}>
                <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#DCD1BF] bg-[#FAF7F2] transition-all duration-300 hover:border-[#163024]/45 hover:shadow-[0_16px_38px_-24px_rgba(18,39,29,0.35)]">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E6DDD0]">
                    <SafeImage
                      src={room.image}
                      alt={room.imageAlt}
                      width={1200}
                      height={896}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      wrapperClassName="h-full w-full"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                    <div className="space-y-2.5">
                      <p className="text-[11px] tracking-wide text-[#8F6E34]">{room.label}</p>
                      <h3 className="font-display text-2xl font-medium text-[#12271D]">
                        {room.roomName}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#505E56]">{room.summary}</p>
                    </div>

                    <div className="space-y-4 border-t border-[#E6DDD0] pt-4">
                      <p className="text-xs text-[#505E56]">{room.amenityHighlights.join(' · ')}</p>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[#505E56]">{room.rateNote}</span>
                        <Link
                          to={`/rooms?room=${encodeURIComponent(room.id)}#room-selection`}
                          className="btn-press inline-flex items-center gap-1.5 text-sm font-medium text-[#12271D] underline underline-offset-4 hover:text-[#8F6E34] whitespace-nowrap shrink-0"
                        >
                          <span>Select Room</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* D. Editorial Dining & Refreshments Section */}
      <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal variant="clip" className="lg:col-span-7">
            <figure className="space-y-3">
              <ParallaxFrame
                strength={22}
                className="aspect-[4/3] w-full rounded-sm border border-[#DCD1BF] bg-[#F1EAE0]"
              >
                <SafeImage
                  src={HOTEL_MEDIA.diningLounge}
                  alt="Illustrative morning dining lounge interior with warm stone tables and forest-green chairs"
                  width={1200}
                  height={896}
                  className="h-full w-full object-cover"
                  wrapperClassName="h-full w-full"
                />
              </ParallaxFrame>
              <figcaption className="text-xs text-[#505E56]">
                Illustrative dining visual · On-site menu and dining hours pending client confirmation
              </figcaption>
            </figure>
          </Reveal>

          <Reveal variant="right" delayMs={120} className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
              <span className="inline-block h-px w-6 bg-[#8F6E34]" aria-hidden="true" />
              <span>Dining &amp; Refreshments</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] text-[#12271D]">
              Unrushed mornings &amp; thoughtful <em className="italic font-normal">hospitality</em>
            </h2>
            <p className="text-base leading-relaxed text-[#505E56]">
              Dedicated editorial presentation prepared for {HOTEL_CONFIG.name}’s confirmed dining
              offerings, tea and breakfast service timings, and catering options for resident guests
              and event gatherings.
            </p>
            <div className="border-t border-[#DCD1BF] pt-5 grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#8F6E34]">Service Hours</p>
                <p className="mt-1 text-[#18211C]">Confirm with desk</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#8F6E34]">Event Catering</p>
                <p className="mt-1 text-[#18211C]">Enquire on Banquet page</p>
              </div>
            </div>
            <div className="pt-1">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#12271D] border-b border-[#12271D]/40 pb-1 hover:border-[#8F6E34] hover:text-[#8F6E34]"
              >
                <span>View hospitality overview</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* E. Banquet & Events Showcase (Deep Pine Night Band) */}
      <section className="bg-[#12271D] text-[#FAF7F2]">
        <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal variant="left" className="lg:col-span-5 space-y-6 order-2 lg:order-1">
              <div className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-[#C8A96E]">
                <span className="inline-block h-px w-6 bg-[#C8A96E]" aria-hidden="true" />
                <span>Banquet &amp; Celebrations</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.8rem] font-medium leading-[1.12] text-[#FAF7F2]">
                Spaces shaped for family <em className="italic font-normal text-[#E8D8B9]">milestones</em>
              </h2>
              <p className="text-base leading-relaxed text-[#D8D1C3]">
                From wedding receptions and engagements to institutional meetings, share your
                expected date and guest count through our dedicated banquet enquiry desk to receive
                confirmed venue capacity and details.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to="/banquet"
                  className="btn-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#FAF7F2] px-7 py-3 text-sm font-medium text-[#12271D] hover:bg-[#E6DDD0]"
                >
                  <span>Explore Banquet &amp; Events</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal variant="clip" delayMs={100} className="lg:col-span-7 order-1 lg:order-2">
              <figure className="space-y-3">
                <ParallaxFrame
                  strength={20}
                  className="aspect-[16/9] w-full rounded-sm border border-[#28523E] bg-[#0C1D15]"
                >
                  <SafeImage
                    src={HOTEL_MEDIA.banquetHall}
                    alt="Illustrative wide visual of a hotel banquet hall setup with ivory linens and brass chandeliers"
                    width={1408}
                    height={768}
                    className="h-full w-full object-cover"
                    wrapperClassName="h-full w-full"
                  />
                </ParallaxFrame>
                <figcaption className="text-xs text-[#B8C4BC]">
                  Illustrative venue visual · Hall capacity and actual event photography pending client confirmation
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* F. Featured Gallery Preview */}
      <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
        <Reveal variant="up">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2.5">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
                Visual Gallery
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#12271D]">
                Selected atmosphere previews
              </h2>
            </div>
            <Link
              to="/contact#gallery"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#12271D] border-b border-[#12271D]/40 pb-1 hover:border-[#8F6E34] hover:text-[#8F6E34]"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-3">
          {FEATURED_GALLERY.map((item, idx) => (
            <Reveal key={item.id} variant="up" delayMs={idx * 100}>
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
                <p className="mt-3.5 font-display text-xl font-medium text-[#12271D] transition-colors group-hover:text-[#8F6E34]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-[#505E56]">{item.disclosure}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Location Preview */}
      <section className="border-t border-[#DCD1BF] bg-[#F1EAE0]">
        <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-28">
          <Reveal variant="up">
            <MapSection compact />
          </Reveal>
        </div>
      </section>

      <Lightbox
        items={FEATURED_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
