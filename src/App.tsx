import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { RoomsPage } from './pages/RoomsPage';
import { BanquetPage } from './pages/BanquetPage';
import { ContactPage } from './pages/ContactPage';
import { SeoHead } from './components/SeoHead';

function NotFoundPage() {
  return (
    <div className="page-enter mx-auto flex min-h-[60vh] max-w-[1200px] flex-col items-start justify-center gap-5 px-5 py-24 sm:px-8">
      <SeoHead
        title="Page Not Found – Hotel Gulmarg"
        description="The page you requested could not be found on the Hotel Gulmarg website."
        path="/404"
        pageName="Page Not Found"
      />
      <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8F6E34]">404</p>
      <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#163024]">
        This page could not be found
      </h1>
      <p className="max-w-lg text-base text-[#526058]">
        Please return to the home page or use the navigation menu to explore rooms, banquet
        enquiries, or contact details.
      </p>
      <Link
        to="/"
        className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#163024] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#1F4131]"
      >
        Return to Home
      </Link>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/banquet" element={<BanquetPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
