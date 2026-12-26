import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { SafeImage } from '../components/SafeImage';
import { HOTEL_MEDIA } from '../data/gallery';
import { HOTEL_CONFIG } from '../config/hotelConfig';

export function AboutPage() {
  return (
    <div className="page-enter">
      <SeoHead
        title="About Us – Hotel Gulmarg, Aligarh"
        description="Learn about Hotel Gulmarg in Aligarh, Uttar Pradesh, our hospitality approach, guest facilities overview, and commitment to clear, direct communication."
        path="/about"
        pageName="About Us"
      />

      {/* Editorial Page Header */}
      <section className="border-b border-[#DDD3C2] bg-[#F3EDE2]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-20">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
            About {HOTEL_CONFIG.name}
          </p>
          <h1
            className="mt-3 max-w-3xl font-display font-medium leading-tight text-[#163024]"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
          >
            Thoughtful hospitality built on clarity and comfort
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#526058]">
            Based in {HOTEL_CONFIG.locationLabel}, {HOTEL_CONFIG.name} aims to welcome travellers,
            families, and event guests with straightforward communication and comfortable stays.
          </p>
        </div>
      </section>

      {/* Story & Hospitality Approach */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                Our Story &amp; Welcome
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
                Designed around practical, welcoming guest experiences
              </h2>
              <p className="text-base leading-relaxed text-[#526058]">
                This dedicated About page provides a permanent place for {HOTEL_CONFIG.name}’s
                verified founding story, heritage notes, management message, and local Aligarh
                connection once approved by the hotel team.
              </p>
              <p className="text-base leading-relaxed text-[#526058]">
                Rather than publishing unverified founding years, awards, or guest review scores,
                every section here stays honest and ready to be populated with real client details.
              </p>
            </div>
            <div className="lg:col-span-6">
              <figure className="space-y-2.5">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DDD3C2] bg-[#F3EDE2]">
                  <SafeImage
                    src={HOTEL_MEDIA.diningLounge}
                    alt="Illustrative morning dining and tea lounge interior in warm stone and forest green"
                    width={1200}
                    height={896}
                    className="h-full w-full object-cover"
                    wrapperClassName="h-full w-full"
                  />
                </div>
                <figcaption className="text-xs text-[#526058]">
                  Illustrative hospitality visual · Replace with verified hotel interior photograph
                </figcaption>
              </figure>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Guiding Principles */}
      <section className="border-y border-[#DDD3C2] bg-[#F3EDE2]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                Hotel Highlights
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
                What guides every guest interaction
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
              {[
                {
                  num: '01.',
                  title: 'Direct, Transparent Enquiries',
                  body: 'Every stay or event request goes straight to a structured WhatsApp enquiry message so guests can confirm live availability and exact pricing without intermediaries.',
                },
                {
                  num: '02.',
                  title: 'Comfortable, Practical Spaces',
                  body: 'Dedicated sections for rooms, amenities, and gatherings allow families and business visitors to review essential enquiry points before contacting the desk.',
                },
                {
                  num: '03.',
                  title: 'Local Accessibility in Aligarh',
                  body: 'Clear map links and Google Maps directions help arriving guests plan their journey smoothly once the final landmark address is verified.',
                },
                {
                  num: '04.',
                  title: 'Dedicated Event Support Flow',
                  body: 'Separate banquet enquiries ensure celebration planners can share dates, event types, and guest counts accurately in one step.',
                },
              ].map((item) => (
                <div key={item.num} className="border-t border-[#DDD3C2] pt-6 space-y-2.5">
                  <span className="text-xs font-medium tracking-wider text-[#8F6E34] tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="font-display text-2xl font-medium text-[#163024]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#526058]">{item.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Facilities Overview */}
      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-24">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8F6E34]">
                Facilities Overview
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#163024]">
                Confirm exact amenities prior to your stay
              </h2>
              <p className="text-sm leading-relaxed text-[#526058]">
                The items below outline common hospitality areas available for enquiry. Exact
                availability, service hours, and charges are subject to confirmation by Hotel
                Gulmarg management.
              </p>
              <div className="pt-2">
                <Link
                  to="/rooms"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#163024] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#1F4131]"
                >
                  <span>Explore Rooms &amp; Amenities</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#DDD3C2] border-y border-[#DDD3C2]">
              {[
                { name: 'Guest Accommodation', note: 'Room categories & counts pending confirmation' },
                { name: 'Banquet & Gathering Space', note: 'Hall capacity & packages pending confirmation' },
                { name: 'Dining & Refreshments', note: 'Menu, timings & service options pending confirmation' },
                { name: 'Parking & Arrival Assistance', note: 'On-site capacity pending confirmation' },
                { name: 'Front Desk & Guest Support', note: 'Check-in / check-out hours pending confirmation' },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-display text-xl text-[#163024]">{row.name}</span>
                  <span className="text-xs text-[#526058]">{row.note}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-[#163024] text-[#FAF7F2]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-3xl font-medium text-[#FAF7F2]">
              Planning a stay or gathering in Aligarh?
            </h2>
            <p className="text-sm text-[#D8D1C3]">
              Reach out through our dedicated room enquiry or banquet enquiry pages.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/banquet"
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#FAF7F2]/50 px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10"
            >
              Banquet Enquiries
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#FAF7F2] px-6 py-2.5 text-sm font-medium text-[#163024] transition-colors hover:bg-[#E7DFD0]"
            >
              Contact &amp; Directions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
