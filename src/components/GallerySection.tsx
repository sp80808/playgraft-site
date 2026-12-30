import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { AUTHENTIC_CAPTURES, CONCEPT_LABEL } from '../data/siteData';
import { RevealSection } from './RevealSection';

interface GallerySectionProps {
  onOpenCaptureLightbox: (index: number, triggerEl?: HTMLElement | null) => void;
}

export function GallerySection({ onOpenCaptureLightbox }: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = AUTHENTIC_CAPTURES.length;
  const active = AUTHENTIC_CAPTURES[activeIndex];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-b border-[#2E3136] bg-[#111214]"
    >
      <RevealSection className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#B5B0A6]">
              02. Authentic captures <span aria-hidden="true">·</span> {total} work-in-progress screenshots
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-display text-4xl font-bold tracking-tight text-[#EFECE6] sm:text-5xl"
            >
              In-game captures from West Yorkshire
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#D1CCC2]">
              Browse the authentic road map capture alongside three work-in-progress views of Leeds
              centre. Select any capture or open the lightbox to inspect full size with keyboard
              navigation.
            </p>
          </div>
          <p className="font-mono text-xs text-[#F0A93E] tabular-nums shrink-0">
            Slide {activeIndex + 1} of {total}
          </p>
        </div>

        {/* Main carousel stage — no floating overlays obstructing the map key or captures */}
        <article
          aria-roledescription="carousel"
          aria-label="Authentic GRAFT: West Yorkshire screenshots"
          className="mt-10 amber-gritstone-frame rounded-sm p-[1px]"
        >
          <div className="grid grid-cols-1 overflow-hidden rounded-[3px] bg-[#17191C] lg:grid-cols-12">
            <div className="bg-[#0D1011] lg:col-span-8">
              <button
                type="button"
                onClick={(e) => onOpenCaptureLightbox(activeIndex, e.currentTarget)}
                aria-label={`Open full-size capture: ${active.title} (${active.badgeLabel})`}
                className="group block h-full w-full overflow-hidden bg-[#0D1011] text-left focus-visible:outline-offset-[-2px]"
              >
                <img
                  src={active.imageSrc}
                  alt={active.alt}
                  className="block aspect-[16/10] w-full bg-[#0D1011] object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
              </button>
            </div>

            <div className="flex flex-col justify-between p-6 lg:col-span-4 lg:p-7">
              <div>
                <p className="font-mono text-xs text-[#F0A93E]">{active.badgeLabel}</p>
                <h3 className="mt-2 font-display text-3xl font-bold text-[#EFECE6]">
                  {active.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D1CCC2]">
                  {active.description}
                </p>

                {active.isMap && (
                  <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-[#26292E] pt-4 font-mono text-xs tabular-nums">
                    <div>
                      <dt className="text-[#B5B0A6]">Shops</dt>
                      <dd className="mt-0.5 text-base font-medium text-[#EFECE6]">644</dd>
                    </div>
                    <div>
                      <dt className="text-[#B5B0A6]">Motor trade</dt>
                      <dd className="mt-0.5 text-base font-medium text-[#EFECE6]">268</dd>
                    </div>
                    <div>
                      <dt className="text-[#B5B0A6]">Travel</dt>
                      <dd className="mt-0.5 text-base font-medium text-[#EFECE6]">41</dd>
                    </div>
                  </dl>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-[#26292E] pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Show previous capture"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-sm border border-[#35383F] bg-[#111214] px-3 py-2 text-xs font-semibold text-[#EFECE6] hover:border-[#F0A93E] hover:text-[#F0A93E] transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Show next capture"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-sm border border-[#35383F] bg-[#111214] px-3 py-2 text-xs font-semibold text-[#EFECE6] hover:border-[#F0A93E] hover:text-[#F0A93E] transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={(e) => onOpenCaptureLightbox(activeIndex, e.currentTarget)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#D98A1F] px-4 py-2 text-sm font-semibold text-[#111214] hover:bg-[#F0A93E] transition-colors"
                >
                  <Maximize2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Open full-size capture</span>
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Thumbnail selector row */}
        <div
          role="group"
          aria-label="Choose authentic capture slide"
          className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {AUTHENTIC_CAPTURES.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isSelected ? 'true' : undefined}
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col overflow-hidden border text-left transition-colors ${
                  isSelected
                    ? 'border-[#F0A93E] bg-[#1A1D21]'
                    : 'border-[#2E3136] bg-[#141619] hover:border-[#5B6068]'
                }`}
              >
                <div className="w-full overflow-hidden bg-[#0D1011]">
                  <img
                    src={item.imageSrc}
                    alt=""
                    aria-hidden="true"
                    className={`block aspect-[16/9] w-full object-cover transition-opacity ${
                      isSelected ? 'opacity-100' : 'opacity-75 group-hover:opacity-100'
                    }`}
                  />
                </div>
                <div className="p-3">
                  <p className="font-mono text-[10px] text-[#F0A93E]">
                    {item.badgeLabel}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#EFECE6]">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Before / after work-in-progress honesty note */}
        <div className="mt-8 border border-[#2E3136] bg-[#141619] px-5 py-4 sm:px-6">
          <p className="font-mono text-xs text-[#F0A93E]">Work-in-progress honesty note</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#D1CCC2]">
            These four images (<strong className="text-[#EFECE6]">Map — West Yorkshire</strong> and
            three <strong className="text-[#EFECE6]">Leeds centre</strong> views) are authentic
            captures taken directly from the current prototype build. Both GRAFT: West Yorkshire and
            this landing page are unfinished and subject to change before release. Elsewhere on this
            page, illustrative mood images are strictly separated and labelled{' '}
            <span className="font-mono text-xs text-[#EFECE6]">“{CONCEPT_LABEL}”</span>.
          </p>
        </div>
      </RevealSection>
    </section>
  );
}
