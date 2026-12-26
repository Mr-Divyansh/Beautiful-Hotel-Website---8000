import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';
import { SafeImage } from './SafeImage';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onSelectIndex }: LightboxProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  if (!isOpen || !current || activeIndex === null) return null;

  const goPrev = () => onSelectIndex((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onSelectIndex((activeIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${current.title}`}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E2018]/95 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-sm bg-[#163024] border border-[#2A5440] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#2A5440] px-5 py-3.5 text-[#FAF7F2]">
          <div className="flex items-center gap-3 text-xs text-[#C5A56A] tabular-nums">
            <span>
              {activeIndex + 1} / {items.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{current.categoryLabel}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#FAF7F2] transition-colors hover:bg-[#1F4131]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Image viewport */}
        <div className="relative flex items-center justify-center bg-[#0E2018] min-h-[280px] sm:min-h-[420px] max-h-[68vh]">
          <SafeImage
            src={current.src}
            alt={current.alt}
            loading="eager"
            decoding="sync"
            className="max-h-[68vh] w-full object-contain"
            wrapperClassName="h-[320px] w-full"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#163024]/85 text-[#FAF7F2] border border-[#4C6256] transition-colors hover:bg-[#1F4131]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#163024]/85 text-[#FAF7F2] border border-[#4C6256] transition-colors hover:bg-[#1F4131]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Caption & disclosure */}
        <div className="flex flex-col gap-1 border-t border-[#2A5440] px-5 py-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-display text-xl font-medium text-[#FAF7F2]">{current.title}</h3>
            <p className="mt-1 text-sm text-[#D8D1C3]">{current.caption}</p>
          </div>
          <p className="text-xs text-[#C5A56A] sm:text-right shrink-0">{current.disclosure}</p>
        </div>
      </div>
    </div>
  );
}
