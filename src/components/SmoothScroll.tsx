import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

interface SmoothScrollContextValue {
  scrollToId: (id: string, offset?: number) => void;
  scrollToTop: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToId: (id: string, offset = -84) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: 'auto' });
    }
  },
  scrollToTop: () => window.scrollTo(0, 0),
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

/**
 * Single guarded Lenis smooth-scroll controller.
 * - Tuned exponential ease-out for soft, natural, responsive desktop wheel & trackpad motion
 * - Keeps native mobile touch scrolling (syncTouch: false)
 * - Syncs a lightweight data-scrolled flag for elevated header polish
 * - Respects prefers-reduced-motion cleanly
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    const syncScrolledAttr = (scrollY: number) => {
      if (scrollY > 24) {
        root.setAttribute('data-scrolled', 'true');
      } else {
        root.removeAttribute('data-scrolled');
      }
    };

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      const onNativeScroll = () => syncScrolledAttr(window.scrollY);
      syncScrolledAttr(window.scrollY);
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onNativeScroll);
        root.removeAttribute('data-scrolled');
      };
    }

    // Prevent any duplicate Lenis instance if effect re-runs in StrictMode
    if (lenisRef.current) {
      lenisRef.current.destroy();
      lenisRef.current = null;
    }

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.92,
      touchMultiplier: 1,
    });

    lenisRef.current = lenis;
    syncScrolledAttr(window.scrollY);

    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      syncScrolledAttr(scroll);
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      root.removeAttribute('data-scrolled');
    };
  }, []);

  const scrollToId = useCallback((id: string, offset = -84) => {
    const el = document.getElementById(id);
    if (!el) return;

    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(el, { offset, duration: 0.9 });
    } else {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
      window.scrollTo({ top, behavior: 'auto' });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        scrollToId(targetId, -84);
      }, 70);
      return () => window.clearTimeout(timer);
    }

    scrollToTop();
    return undefined;
  }, [pathname, hash, scrollToId, scrollToTop]);

  return (
    <SmoothScrollContext.Provider value={{ scrollToId, scrollToTop }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
