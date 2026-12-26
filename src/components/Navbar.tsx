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
    <header className="site-header sticky top-0 z-40 h-[72px] w-full bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#E6DDD0] transition-all duration-300">
      <div className="mx-auto flex h-full max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <Link
          to="/"
          className="font-display text-[1.6rem] font-medium tracking-tight text-[#12271D] whitespace-nowrap shrink-0 transition-colors hover:text-[#1E4030]"
        >
          {HOTEL_CONFIG.name}
        </Link>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13.5px] font-medium tracking-[0.015em] text-[#505E56]"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link-rule whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive ? 'text-[#12271D]' : 'hover:text-[#12271D]'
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
            to="/rooms#room-selection"
            className="btn-press hidden md:inline-flex items-center justify-center rounded-sm bg-[#12271D] px-5 py-2.5 text-[13.5px] font-medium tracking-[0.01em] text-[#FAF7F2] hover:bg-[#1E4030] whitespace-nowrap shrink-0"
          >
            Book Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-press inline-flex md:hidden h-11 w-11 items-center justify-center rounded-sm border border-[#DCD1BF] text-[#12271D] hover:bg-[#F1EAE0]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated mobile slide-down navigation drawer */}
      <div
        id="mobile-navigation-menu"
        aria-hidden={!mobileOpen}
        className={`mobile-drawer md:hidden border-b border-[#DCD1BF] bg-[#FAF7F2] shadow-lg ${
          mobileOpen ? 'is-open pointer-events-auto' : 'pointer-events-none border-b-0'
        }`}
      >
        <div className="mobile-drawer-inner">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-[1240px] flex-col px-5 py-5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                tabIndex={mobileOpen ? 0 : -1}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-[#E6DDD0] py-3.5 text-base font-medium transition-colors last:border-b-0 ${
                    isActive ? 'text-[#12271D]' : 'text-[#505E56]'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
            <Link
              to="/rooms#room-selection"
              tabIndex={mobileOpen ? 0 : -1}
              className="btn-press mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#12271D] px-5 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-[#1E4030]"
            >
              Book Now
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
