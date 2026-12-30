import { TIMELINE_MILESTONES } from '../data/siteData';
import { RevealSection } from './RevealSection';

export function TimelineSection() {
  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="border-b border-[#2E3136] bg-[#141619]"
    >
      <RevealSection className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#B5B0A6]">
            09. Development timeline <span aria-hidden="true">·</span> Honest status &amp; open dates
          </p>
          <h2
            id="timeline-heading"
            className="mt-2 font-display text-4xl font-bold tracking-tight text-[#EFECE6] sm:text-5xl"
          >
            Where things stand right now
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#D1CCC2]">
            Milestones below reflect only stated dates and open calls — no invented release
            windows or placeholder launch countdowns.
          </p>
        </div>

        <ol className="mt-10 divide-y divide-[#2E3136] border-y border-[#2E3136]">
          {TIMELINE_MILESTONES.map((step, index) => (
            <li
              key={step.id}
              className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <div className="flex items-baseline gap-3 md:col-span-3">
                <span className="font-mono text-xs text-[#F0A93E] tabular-nums">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <span className="font-mono text-xs text-[#EFECE6]">{step.window}</span>
              </div>

              <div className="md:col-span-6">
                <h3 className="font-display text-2xl font-bold text-[#EFECE6]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#D1CCC2]">
                  {step.detail}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <span className="font-mono text-xs text-[#B5B0A6]">{step.status}</span>
              </div>
            </li>
          ))}
        </ol>
      </RevealSection>
    </section>
  );
}
