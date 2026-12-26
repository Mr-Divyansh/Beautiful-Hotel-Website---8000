import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Reveal } from '../components/Reveal';
import { ParallaxFrame } from '../components/ParallaxFrame';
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

      {/* Deep Forest Editorial Page Header */}
      <section className="bg-[#12271D] text-[#FAF7F2]">
        <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 lg:py-24">
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] uppercase text-[#C8A96E]">
            <span className="inline-block h-px w-8 bg-[#C8A96E]" aria-hidden="true" />
            <span>About {HOTEL_CONFIG.name}</span>
          </div>
          <h1
            className="mt-4 max-w-3xl font-display font-medium leading-[1.08] text-[#FAF7F2]"
            style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.9rem)' }}
          >
            Thoughtful hospitality built on <em className="italic font-normal text-[#E8D8B9]">clarity</em> and comfort
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D8D1C3]">
            Based in {HOTEL_CONFIG.locationLabel}, {HOTEL_CONFIG.name} welcomes travellers, families,
            and event guests with straightforward enquiry flows and calm hospitality presentation.
          </p>
        </div>
      </section>

      {/* Story & Hospitality Approach */}
      <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal variant="left" className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
              Our Story &amp; Welcome
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium leading-tight text-[#12271D]">
              Designed around practical, welcoming guest stays
            </h2>
            <p className="text-base leading-relaxed text-[#505E56]">
              This dedicated About page reserves a refined editorial home for {HOTEL_CONFIG.name}’s
              verified founding story, management welcome note, and local {HOTEL_CONFIG.shortCity}{' '}
              heritage details once approved by the hotel team.
            </p>
            <p className="text-base leading-relaxed text-[#505E56]">
              Every fact remains honestly labeled rather than publishing unverified founding years,
              awards, or review metrics.
            </p>
          </Reveal>

          <Reveal variant="clip" delayMs={100} className="lg:col-span-7">
            <figure className="space-y-3">
              <ParallaxFrame
                strength={20}
                className="aspect-[4/3] w-full rounded-sm border border-[#DCD1BF] bg-[#F1EAE0]"
              >
                <SafeImage
                  src={HOTEL_MEDIA.diningLounge}
                  alt="Illustrative morning dining and tea lounge interior in warm stone and forest green"
                  width={1200}
                  height={896}
                  className="h-full w-full object-cover"
                  wrapperClassName="h-full w-full"
                />
              </ParallaxFrame>
              <figcaption className="text-xs text-[#505E56]">
                Illustrative hospitality visual · Replace with verified hotel interior photograph
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="border-y border-[#DCD1BF] bg-[#F1EAE0]">
        <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-28">
          <Reveal variant="up">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
                Hotel Highlights
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#12271D]">
                What guides every guest interaction
              </h2>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            {[
              {
                num: '01.',
                title: 'Direct Room Selection & Booking Flow',
                body: 'Visitors can select a room option visually and launch a pre-formatted WhatsApp booking enquiry carrying that exact room name.',
              },
              {
                num: '02.',
                title: 'Calm, Uncluttered Spaces',
                body: 'Dedicated pages for rooms, amenities, and celebrations allow families and business visitors to review essential details smoothly.',
              },
              {
                num: '03.',
                title: 'Local Accessibility in Aligarh',
                body: 'Keyless Google Maps previews and directions links help guests navigate smoothly once the final street landmark is confirmed.',
              },
              {
                num: '04.',
                title: 'Separate Banquet & Event Desk',
                body: 'Dedicated event enquiry fields ensure celebration planners communicate event types, dates, and guest estimates accurately.',
              },
            ].map((item, idx) => (
              <Reveal
                key={item.num}
                variant="up"
                delayMs={idx * 90}
                className="border-t border-[#DCD1BF] pt-7 space-y-2.5"
              >
                <span className="text-xs font-medium tracking-wider text-[#8F6E34] tabular-nums">
                  {item.num}
                </span>
                <h3 className="font-display text-2xl font-medium text-[#12271D]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#505E56]">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Ledger */}
      <section className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">
              Facilities Overview
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#12271D]">
              Confirm exact amenities prior to your stay
            </h2>
            <p className="text-sm leading-relaxed text-[#505E56]">
              Common hospitality areas listed for enquiry. Exact availability, timings, and charges
              are confirmed directly by {HOTEL_CONFIG.name} management.
            </p>
            <div className="pt-2">
              <Link
                to="/rooms#room-selection"
                className="btn-press inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#12271D] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] hover:bg-[#1E4030]"
              >
                <span>Select a Room</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal variant="right" delayMs={100} className="lg:col-span-7">
            <div className="divide-y divide-[#DCD1BF] border-y border-[#DCD1BF]">
              {[
                { name: 'Guest Accommodation', note: 'Room categories & counts pending confirmation' },
                { name: 'Banquet & Gathering Space', note: 'Hall capacity & packages pending confirmation' },
                { name: 'Dining & Refreshments', note: 'Menu, timings & service pending confirmation' },
                { name: 'Parking & Arrival Assistance', note: 'On-site capacity pending confirmation' },
                { name: 'Front Desk & Guest Support', note: 'Check-in / check-out hours pending confirmation' },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-display text-xl text-[#12271D]">{row.name}</span>
                  <span className="text-xs text-[#505E56]">{row.note}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bottom CTA Band */}
      <section className="bg-[#12271D] text-[#FAF7F2]">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-3xl font-medium text-[#FAF7F2]">
              Planning a stay or gathering in {HOTEL_CONFIG.shortCity}?
            </h2>
            <p className="text-sm text-[#D8D1C3]">
              Select your preferred room or enquire about banquet dates directly through WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/banquet"
              className="btn-press inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#FAF7F2]/50 px-5 py-2.5 text-sm font-medium text-[#FAF7F2] hover:bg-[#FAF7F2]/10"
            >
              Banquet Enquiries
            </Link>
            <Link
              to="/contact"
              className="btn-press inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#FAF7F2] px-6 py-2.5 text-sm font-medium text-[#12271D] hover:bg-[#E6DDD0]"
            >
              Contact &amp; Directions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
