import { CHARACTERS, CONCEPT_IMAGES, PLACEHOLDER_TAG } from '../data/siteData';

export function CharactersSection() {
  const [danny, ...supporting] = CHARACTERS;
  const silhouettes = CONCEPT_IMAGES.characterSilhouettes;

  return (
    <section
      id="characters"
      aria-labelledby="characters-heading"
      className="border-b border-[#2E3136] bg-[#141619]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#B5B0A6]">
            04. Characters <span aria-hidden="true">·</span> {PLACEHOLDER_TAG}
          </p>
          <h2
            id="characters-heading"
            className="mt-2 font-display text-4xl font-bold tracking-tight text-[#EFECE6] sm:text-5xl"
          >
            People who remember what you owed them
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#D1CCC2]">
            All character entries below are mock dossier references pending final artwork and
            casting. Nobody has been cast for the supporting roles.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Protagonist spotlight */}
          <article className="flex flex-col overflow-hidden border border-[#2E3136] bg-[#17191C] lg:col-span-5">
            <figure className="border-b border-[#2E3136] bg-[#111214]">
              <img
                src={silhouettes.src}
                alt={silhouettes.alt}
                loading="lazy"
                className="block aspect-[4/3] w-full object-cover object-center lg:aspect-[4/4]"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#26292E] bg-[#121417] px-4 py-2 font-mono text-[11px]">
                <span className="text-[#F0A93E]">{silhouettes.label}</span>
                <span className="text-[#B5B0A6]">Cast mood reference</span>
              </figcaption>
            </figure>
            <div className="p-6">
              <p className="font-mono text-xs text-[#F0A93E]">
                {danny.ageOrTag} <span aria-hidden="true">·</span> {danny.location}
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold text-[#EFECE6]">
                {danny.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#D1CCC2]">
                {danny.description}
              </p>
            </div>
          </article>

          {/* Supporting cast grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {supporting.map((char) => (
              <article
                key={char.id}
                className="flex flex-col justify-between border border-[#2E3136] bg-[#17191C] p-6"
              >
                <div>
                  <p className="font-mono text-xs text-[#B5B0A6]">
                    {char.ageOrTag} <span aria-hidden="true">·</span> {char.location}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#EFECE6]">
                    {char.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#F0A93E]">{char.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#D1CCC2]">
                    {char.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#26292E] pt-3">
                  <span className="font-mono text-[11px] text-[#918C82]">
                    {char.placeholderLabel}
                  </span>
                  {char.castingRef && (
                    <a
                      href="#casting"
                      className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#F0A93E] underline underline-offset-4 hover:text-[#EFECE6]"
                    >
                      Audition brief
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
