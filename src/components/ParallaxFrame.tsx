import { useEffect, useRef, type ReactNode } from 'react';

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Maximum vertical travel in pixels (positive & negative). Keep subtle (12–36px). */
  strength?: number;
}

/**
 * Subtle compositor-only vertical parallax frame.
 * Automatically disables movement under prefers-reduced-motion and only updates
 * while the element intersects the viewport.
 */
export function ParallaxFrame({
  children,
  className = '',
  innerClassName = '',
  strength = 20,
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const inner = innerRef.current;
    if (!container || !inner) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      inner.style.transform = 'none';
      return;
    }

    let rafId = 0;
    let isVisible = false;

    const updateTransform = () => {
      rafId = 0;
      if (!isVisible) return;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      // Normalized progress from -1 (below) to +1 (above center)
      const centerOffset = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
      const clamped = Math.max(-1, Math.min(1, centerOffset));
      const translateY = clamped * strength * -1;
      inner.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(1.07)`;
    };

    const scheduleUpdate = () => {
      if (!rafId && isVisible) {
        rafId = window.requestAnimationFrame(updateTransform);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) {
          scheduleUpdate();
        }
      },
      { threshold: 0 }
    );

    observer.observe(container);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [strength]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div
        ref={innerRef}
        className={`h-full w-full will-change-transform ${innerClassName}`}
        style={{ transform: 'translate3d(0, 0, 0) scale(1.07)' }}
      >
        {children}
      </div>
    </div>
  );
}
