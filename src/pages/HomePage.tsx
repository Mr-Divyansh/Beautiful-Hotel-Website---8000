import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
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
        description="Discover Hotel Gulmarg in Aligarh, Uttar Pradesh. Explore accommodation highlights, banquet enquiry details, gallery visuals, and direct location directions."
        path="/"
        pageName="Home"
      />

      {/* 1. Full-Bleed Editorial Hero */}
      <section className="relative flex min-h-[76vh] max-h-[820px] items-end overflow-hidden bg-[#0E2018]">
        <SafeImage
          src={HOTEL_MEDIA.heroCourtyard}
          alt="Illustrative architectural courtyard and arrival lobby visual in warm ivory and forest green"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
          wrapperClassName="absolute inset-0 h-full w-full"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E2018]/88 via-[#0E2018]/45 to-[#0E2018]/20"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pb-14 pt-28 sm:px-8 sm:pb-20">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E5D4B3]">
              {HOTEL_CONFIG.locationLabel}
            </p>
            <h1
              className="font-display font-medium leading-[1.08] tracking-tight text-[#FAF7F2]"
              style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.25rem)' }}
            >
              Warm hospitality for restful stays and memorable gatherings
            </h1>
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#E7DFD0]">
              Explore {HOTEL_CONFIG.name}’s guest room presentations, banquet enquiry desk, gallery
              visuals, and directions across {HOTEL_CONFIG.shortCity}.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/rooms"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#FAF7F2] px-7 py-3 text-sm font-medium text-[#163024] transition-colors duration-200 hover:bg-[#E7DFD0]"
              >
                <span>Explore Rooms</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/banquet"
                className="inline-flex min-h-[46px] items-center justify-center rounded-sm border border-[#FAF7F2]/60 px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#FAF7F2]/10"
              >
                Banquet Enquiries
              </Link>
            </div>
            <p className="pt-2 text-xs text-[#D8D1C3]/90">
              Visual direction note: On-page photographs are illustrative placeholders until client photography is supplied.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Quick Architectural Summary Strip */}
      <section aria-label="Hotel overview" className="border-b border-[#DDD3C2] bg-[#F3EDE2]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-[#DDD3C2] px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 sm:px-8">
          <div className="py-6 sm:pr-6 lg:border-r lg:border-[#DDD3C2]">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">Location</p>
            <p className="mt-1.5 font-display text-xl text-[#163024]">{HOTEL_CONFIG.locationLabel}</p>
          </div>
          <div className="py-6 sm:pl-6 lg:px-6 lg:border-r lg:border-[#DDD3C2]">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">Accommodation</p>
            <p className="mt-1.5 font-display text-xl text-[#163024]">Direct Room Enquiries</p>
          </div>
          <div className="py-6 sm:pr-6 lg:px-6 lg:border-r lg:border-[#DDD3C2]">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">Celebrations</p>
            <p className="mt-1.5 font-display text-xl text-[#163024]">Banquet &amp; Event Desk</p>
          </div>
          <div className="py-6 sm:pl-6 lg:pl-6">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">Communication</p>
            <p className="mt-1.5 font-display text-xl text-[#163024]">WhatsApp Message Flow</p>
          </div>
        </div>
      </section>

      {/* 3. Hotel Introduction */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                Welcome to {HOTEL_CONFIG.name}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-tight text-[#163024]">
                A calm, welcoming base for visitors and family occasions in {HOTEL_CONFIG.shortCity}
              </h2>
              <p className="text-base leading-relaxed text-[#526058]">
                Whether you are visiting {HOTEL_CONFIG.shortCity} for personal travel, academic
                visits, business commitments, or planning an intimate celebration, our website
                provides a clear overview of accommodation options, facilities enquiry topics, and
                how to reach the hotel desk directly.
              </p>
              <p className="text-base leading-relaxed text-[#526058]">
                To preserve complete accuracy, final room categories, verified tariffs, banquet
                capacity, and official contact numbers are intentionally left pending client
                confirmation rather than estimated or assumed.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#163024] underline underline-offset-4 hover:text-[#8F6E34]"
                >
                  <span>Read more about {HOTEL_CONFIG.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="space-y-2.5">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DDD3C2] bg-[#F3EDE2]">
                  <SafeImage
                    src={HOTEL_MEDIA.hotelExterior}
                    alt="Illustrative twilight visual of a warm ivory boutique hotel facade"
                    width={1200}
                    height={896}
                    className="h-full w-full object-cover"
                    wrapperClassName="h-full w-full"
                  />
                </div>
                <figcaption className="text-xs text-[#526058]">
                  Illustrative visual · Replace with verified exterior photograph of Hotel Gulmarg
                </figcaption>
              </figure>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Accommodation Highlights */}
      <section className="border-t border-[#DDD3C2] bg-[#F3EDE2]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl space-y-3">
                <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                  Accommodation Highlights
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
                  Prepared room showcase &amp; direct enquiry flow
                </h2>
              </div>
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#163024] underline underline-offset-4 hover:text-[#8F6E34] shrink-0"
              >
                <span>View Rooms &amp; Amenities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {ROOM_SHOWCASE_ITEMS.map((room) => (
                <article
                  key={room.id}
                  className="flex flex-col overflow-hidden rounded-sm border border-[#DDD3C2] bg-[#FAF7F2]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E7DFD0]">
                    <SafeImage
                      src={room.image}
                      alt={room.imageAlt}
                      width={1200}
                      height={896}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      wrapperClassName="h-full w-full"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-8">
                    <div className="space-y-2.5">
                      <p className="text-xs text-[#8F6E34]">{room.label}</p>
                      <h3 className="font-display text-2xl font-medium text-[#163024]">
                        {room.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#526058]">{room.summary}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#E7DFD0] pt-4 text-sm">
                      <span className="text-[#526058]">Tariff on enquiry</span>
                      <Link
                        to="/rooms#room-enquiry"
                        className="font-medium text-[#163024] underline underline-offset-4 hover:text-[#8F6E34]"
                      >
                        Enquire for Room
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Facilities Overview */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                Hospitality &amp; Facilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
                Organized essentials for every enquiry
              </h2>
              <p className="text-sm leading-relaxed text-[#526058]">
                Specific inclusions and timings are confirmed directly with the hotel desk so guests
                always receive up-to-date information.
              </p>
            </div>
            <div className="lg:col-span-8 divide-y divide-[#DDD3C2] border-y border-[#DDD3C2]">
              {[
                {
                  num: '01',
                  title: 'Guest Room Enquiries',
                  desc: 'Dedicated form for room preferences, expected travel dates, and guest count with formatted WhatsApp message generation.',
                },
                {
                  num: '02',
                  title: 'Banquet & Celebration Desk',
                  desc: 'Separate event enquiry workflow tailored to weddings, receptions, family celebrations, and meetings.',
                },
                {
                  num: '03',
                  title: 'Dining & Refreshments',
                  desc: 'Dedicated space reserved for confirmed menu details, service hours, and dining photography once supplied.',
                },
                {
                  num: '04',
                  title: 'Google Maps & Local Directions',
                  desc: 'Embedded map view and one-tap directions link to help guests navigate toward Aligarh.',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="sm:col-span-2 text-sm font-medium text-[#8F6E34] tabular-nums">
                    {item.num}.
                  </span>
                  <div className="sm:col-span-10 space-y-1">
                    <h3 className="font-display text-2xl font-medium text-[#163024]">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#526058]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. Banquet & Events Preview (Forest Green Feature Band) */}
      <section className="bg-[#163024] text-[#FAF7F2]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <figure className="space-y-2.5">
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#2A5440] bg-[#0E2018]">
                    <SafeImage
                      src={HOTEL_MEDIA.banquetHall}
                      alt="Illustrative wide visual of a hotel banquet hall setup with ivory linens and warm lighting"
                      width={1408}
                      height={768}
                      className="h-full w-full object-cover"
                      wrapperClassName="h-full w-full"
                    />
                  </div>
                  <figcaption className="text-xs text-[#B8C4BC]">
                    Illustrative venue visual · Actual hall capacity and event photos pending client approval
                  </figcaption>
                </figure>
              </div>
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-medium tracking-wider uppercase text-[#C5A56A]">
                  Banquet &amp; Events
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium leading-tight text-[#FAF7F2]">
                  Plan family celebrations and formal gatherings with ease
                </h2>
                <p className="text-base leading-relaxed text-[#D8D1C3]">
                  Submit your event type, expected date, and estimated guest count using our
                  dedicated event enquiry page. Our desk reviews availability and confirms verified
                  capacity, seating, and catering options directly.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/banquet"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#FAF7F2] px-6 py-2.5 text-sm font-medium text-[#163024] transition-colors hover:bg-[#E7DFD0]"
                  >
                    <span>Explore Banquet &amp; Events</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Featured Gallery Strip */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2.5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                Featured Gallery
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
                Visual showcase &amp; preview slots
              </h2>
            </div>
            <Link
              to="/contact#gallery"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#163024] underline underline-offset-4 hover:text-[#8F6E34]"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {FEATURED_GALLERY.map((item, idx) => (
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
                <p className="mt-3 font-display text-xl text-[#163024] group-hover:text-[#8F6E34] transition-colors">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-[#526058]">{item.disclosure}</p>
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 8. Location Preview & Final CTA */}
      <section className="border-t border-[#DDD3C2] bg-[#F3EDE2]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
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
