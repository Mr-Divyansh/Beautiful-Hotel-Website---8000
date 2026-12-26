import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { SmoothScrollProvider } from './SmoothScroll';

export function Layout() {
  return (
    <SmoothScrollProvider>
      <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#18211C]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#12271D] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FAF7F2]"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
