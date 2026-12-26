import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { SmoothScroll } from './SmoothScroll';

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#1A231E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#163024] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FAF7F2]"
      >
        Skip to main content
      </a>
      <SmoothScroll />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
