import { CONCEPT_IMAGES, WORLD_LOCATIONS } from '../data/siteData';
import { RevealSection } from './RevealSection';

const LOCATION_CONCEPT_MAP = {
  bingley: CONCEPT_IMAGES.bingleyCanalDusk,
  saltaire: CONCEPT_IMAGES.fiveRiseLocks,
  bradford: CONCEPT_IMAGES.briExterior,
  leeds: CONCEPT_IMAGES.leedsKirkgate,
} as const;

export function WorldSection() {
  return (
    <section
      id="world"
      aria-labelledby="world-heading"
      className="border-b border-[#2E3136] bg-[#141619]"
    >
      <RevealSection className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#B5B0A6]">
              01. Locations <span aria-hidden="true">·</span> West Yorkshire corridor
            </p>
            <h2
              id="world-heading"
              className="mt-2 font-display text-4xl font-bold tracking-tight text-[#EFECE6] sm:text-5xl"
            >
              Four places, one stretched favour economy
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#D1CCC2]">
              Every district in GRAFT: West Yorkshire sits along the same real commute — stone
              terraces, canal towpaths, ring-road lights, and streets where people talk.
            </p>
          </div>
          <a
            href="#gallery"
            className="shrink-0 whitespace-nowrap text-sm font-semibold text-[#F0A93E] underline underline-offset-4 hover:text-[#EFECE6]"
          >
            View authentic captures
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {WORLD_LOCATIONS.map((location) => {
            const concept = LOCATION_CONCEPT_MAP[location.id];
            return (
              <article
                key={location.id}
                className="flex flex-col overflow-hidden border border-[#2E3136] bg-[#17191C]"
              >
                <figure className="border-b border-[#2E3136] bg-[#111214]">
                  <img
                    src={concept.src}
                    alt={concept.alt}
                    loading="lazy"
                    className="block aspect-[16/9] w-full object-cover"
                  />
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#26292E] bg-[#121417] px-4 py-2 font-mono text-[11px]">
                    <span className="text-[#F0A93E]">{concept.label}</span>
                    <span className="text-[#B5B0A6]">{concept.subject}</span>
                  </figcaption>
                </figure>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#EFECE6]">
                      {location.name}
                    </h3>
                    <span className="font-mono text-xs text-[#B5B0A6] tabular-nums">
                      {location.postcode} <span aria-hidden="true">·</span> {location.coordinates}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#F0A93E]">{location.districtType}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#D1CCC2]">
                    {location.atmosphere}
                  </p>
                  <p className="mt-3 border-t border-[#26292E] pt-3 text-sm leading-relaxed text-[#B5B0A6]">
                    {location.roleInStory}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </RevealSection>
    </section>
  );
}
