import { useEffect, useState } from 'react';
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
  const [imageReady, setImageReady] = useState(true);

  useEffect(() => {
    setImageReady(false);
    const id = window.setTimeout(() => setImageReady(true), 20);
    return () => window.clearTimeout(id);
  }, [activeIndex]);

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
      className="lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0C1D15]/95 p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="lightbox-panel relative flex w-full max-w-5xl flex-col overflow-hidden rounded-sm bg-[#12271D] border border-[#28523E] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#28523E] px-5 py-3.5 text-[#FAF7F2]">
          <div className="flex items-center gap-3 text-xs text-[#C8A96E] tabular-nums">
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
            className="btn-press inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#FAF7F2] hover:bg-[#1E4030]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex items-center justify-center bg-[#0C1D15] min-h-[280px] sm:min-h-[430px] max-h-[68vh]">
          <div
            className={`flex h-full w-full items-center justify-center transition-all duration-300 ${
              imageReady ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.985]'
            }`}
          >
            <SafeImage
              src={current.src}
              alt={current.alt}
              loading="eager"
              decoding="sync"
              className="max-h-[68vh] w-full object-contain"
              wrapperClassName="h-[320px] w-full"
            />
          </div>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="btn-press absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#12271D]/85 text-[#FAF7F2] border border-[#4C6256] hover:bg-[#1E4030]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="btn-press absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#12271D]/85 text-[#FAF7F2] border border-[#4C6256] hover:bg-[#1E4030]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col gap-1 border-t border-[#28523E] px-5 py-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-display text-xl font-medium text-[#FAF7F2]">{current.title}</h3>
            <p className="mt-1 text-sm text-[#D8D1C3]">{current.caption}</p>
          </div>
          <p className="text-xs text-[#C8A96E] sm:text-right shrink-0">{current.disclosure}</p>
        </div>
      </div>
    </div>
  );
}
