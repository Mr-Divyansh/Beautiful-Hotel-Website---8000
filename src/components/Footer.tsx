import { Link } from 'react-router-dom';
import {
  HOTEL_CONFIG,
  hasAnyVerifiedSocial,
  hasVerifiedAddress,
  hasVerifiedEmail,
  hasVerifiedPhone,
  hasVerifiedWhatsApp,
} from '../config/hotelConfig';
import { getWhatsAppUrl } from '../utils/whatsapp';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/rooms', label: 'Rooms & Amenities' },
  { to: '/banquet', label: 'Banquet & Events' },
  { to: '/contact', label: 'Contact & Gallery' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = getWhatsAppUrl(`Hello ${HOTEL_CONFIG.name}, I would like to make an enquiry.`);

  return (
    <footer className="bg-[#163024] text-[#FAF7F2] border-t border-[#2A5440]">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Column 1: Brand identity */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="font-display text-3xl font-medium tracking-tight text-[#FAF7F2] inline-block"
            >
              {HOTEL_CONFIG.name}
            </Link>
            <p className="text-sm text-[#C5A56A] tracking-wide">
              {HOTEL_CONFIG.locationLabel}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#D8D1C3]">
              A dedicated multi-page hotel website presenting rooms, hospitality overview, banquet
              enquiries, gallery visuals, and location directions.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-display text-lg font-medium text-[#FAF7F2]">Explore</h2>
            <ul className="space-y-2.5 text-sm text-[#D8D1C3]">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="transition-colors duration-200 hover:text-[#FAF7F2] underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Verified Contact / Pending Placeholders */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-display text-lg font-medium text-[#FAF7F2]">Contact &amp; Directions</h2>
            <div className="space-y-2.5 text-sm leading-relaxed text-[#D8D1C3]">
              <p>
                {hasVerifiedAddress
                  ? HOTEL_CONFIG.contact.streetAddress
                  : HOTEL_CONFIG.contact.addressPlaceholder}
              </p>

              <p className="tabular-nums">
                Phone:{' '}
                {hasVerifiedPhone ? (
                  <a
                    href={HOTEL_CONFIG.contact.phoneTel ?? undefined}
                    className="text-[#FAF7F2] underline underline-offset-4 hover:text-[#E5D4B3]"
                  >
                    {HOTEL_CONFIG.contact.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-[#B8C4BC]">Pending client confirmation</span>
                )}
              </p>

              <p>
                WhatsApp:{' '}
                {hasVerifiedWhatsApp && whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FAF7F2] underline underline-offset-4 hover:text-[#E5D4B3]"
                  >
                    Open WhatsApp chat
                  </a>
                ) : (
                  <span className="text-[#B8C4BC]">Pending client confirmation</span>
                )}
              </p>

              <p>
                Email:{' '}
                {hasVerifiedEmail ? (
                  <a
                    href={`mailto:${HOTEL_CONFIG.contact.email}`}
                    className="text-[#FAF7F2] underline underline-offset-4 hover:text-[#E5D4B3]"
                  >
                    {HOTEL_CONFIG.contact.email}
                  </a>
                ) : (
                  <span className="text-[#B8C4BC]">Pending client confirmation</span>
                )}
              </p>

              <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <a
                  href={HOTEL_CONFIG.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C5A56A] underline underline-offset-4 hover:text-[#FAF7F2]"
                >
                  Google Maps Directions
                </a>
                {hasAnyVerifiedSocial && HOTEL_CONFIG.socials.instagram && (
                  <a
                    href={HOTEL_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C5A56A] underline underline-offset-4 hover:text-[#FAF7F2]"
                  >
                    Instagram
                  </a>
                )}
                {hasAnyVerifiedSocial && HOTEL_CONFIG.socials.facebook && (
                  <a
                    href={HOTEL_CONFIG.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C5A56A] underline underline-offset-4 hover:text-[#FAF7F2]"
                  >
                    Facebook
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#2A5440] pt-6 text-xs text-[#B8C4BC] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © {year} {HOTEL_CONFIG.name}, {HOTEL_CONFIG.locationLabel}.
          </p>
          <p>
            Illustrative visuals &amp; sample listings are marked until verified client assets are supplied.
          </p>
        </div>
      </div>
    </footer>
  );
}
