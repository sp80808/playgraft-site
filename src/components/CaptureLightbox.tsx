import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AUTHENTIC_CAPTURES } from '../data/siteData';

interface CaptureLightboxProps {
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function CaptureLightbox({
  activeIndex,
  onChangeIndex,
  onClose,
}: CaptureLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const total = AUTHENTIC_CAPTURES.length;
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < total;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % total);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onChangeIndex((activeIndex - 1 + total) % total);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, onChangeIndex, onClose, total]);

  if (!isOpen || activeIndex === null) {
    return null;
  }

  const capture = AUTHENTIC_CAPTURES[activeIndex];
  const handlePrev = () => onChangeIndex((activeIndex - 1 + total) % total);
  const handleNext = () => onChangeIndex((activeIndex + 1) % total);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="capture-lightbox-title"
      aria-describedby="capture-lightbox-desc"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-3 sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="amber-gritstone-frame max-h-[94vh] w-full max-w-6xl overflow-hidden rounded-sm p-[1px]">
        <div className="flex max-h-[93vh] flex-col rounded-[3px] bg-[#111214]">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[#2E3136] px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="font-mono text-xs text-[#F0A93E]">
                {capture.badgeLabel}{' '}
                <span className="text-[#6B7079]" aria-hidden="true">·</span>{' '}
                <span className="text-[#B5B0A6] tabular-nums">
                  {activeIndex + 1} / {total}
                </span>
              </p>
              <h2
                id="capture-lightbox-title"
                className="mt-0.5 font-display text-2xl font-bold text-[#EFECE6] sm:text-3xl"
              >
                GRAFT: West Yorkshire — {capture.title}
              </h2>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close screenshot lightbox"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#35383F] text-[#EFECE6] hover:border-[#F0A93E] hover:text-[#F0A93E] transition-colors"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Image viewport */}
          <div className="flex-1 overflow-auto bg-[#0C0E10] p-2 sm:p-4">
            <img
              src={capture.imageSrc}
              alt={capture.alt}
              className="mx-auto block max-h-[64vh] w-auto max-w-full rounded-[2px] object-contain"
            />
          </div>

          {/* Footer caption & keyboard controls */}
          <div className="flex flex-col gap-3 border-t border-[#2E3136] bg-[#141619] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p
              id="capture-lightbox-desc"
              className="max-w-2xl text-xs leading-relaxed text-[#D1CCC2] sm:text-sm"
            >
              {capture.description}
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous authentic capture"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-sm border border-[#35383F] bg-[#17191C] px-3.5 py-2 text-xs font-semibold text-[#EFECE6] hover:border-[#F0A93E] hover:text-[#F0A93E] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next authentic capture"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-sm border border-[#35383F] bg-[#17191C] px-3.5 py-2 text-xs font-semibold text-[#EFECE6] hover:border-[#F0A93E] hover:text-[#F0A93E] transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
