import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { HOTEL_CONFIG } from '../config/hotelConfig';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/rooms', label: 'Rooms', end: false },
  { to: '/banquet', label: 'Banquet', end: false },
  { to: '/contact', label: 'Contact', end: false },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 h-[72px] w-full bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#DDD3C2]">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <Link
          to="/"
          className="font-display text-2xl font-medium tracking-tight text-[#163024] whitespace-nowrap shrink-0"
        >
          {HOTEL_CONFIG.name}
        </Link>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#526058]"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link-rule whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive ? 'text-[#163024]' : 'hover:text-[#163024]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/rooms#room-enquiry"
            className="hidden md:inline-flex items-center justify-center rounded-sm bg-[#163024] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#1F4131] whitespace-nowrap shrink-0"
          >
            Enquire Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-sm border border-[#DDD3C2] text-[#163024] transition-colors hover:bg-[#F3EDE2]"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-menu"
          className="md:hidden border-b border-[#DDD3C2] bg-[#FAF7F2] shadow-md"
        >
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-[1200px] flex-col px-5 py-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-[#E7DFD0] py-3.5 text-base font-medium last:border-b-0 ${
                    isActive ? 'text-[#163024]' : 'text-[#526058]'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
            <Link
              to="/rooms#room-enquiry"
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#163024] px-5 py-3 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#1F4131]"
            >
              Enquire Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
