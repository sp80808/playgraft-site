import { ArrowUpRight, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/siteData';

export function SocialsRow() {
  return (
    <section
      id="socials"
      aria-labelledby="socials-heading"
      className="border-b border-[#2E3136] bg-[#141619]"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <h2
              id="socials-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#EFECE6]"
            >
              Official channels
            </h2>
            <p className="mt-0.5 text-xs text-[#B5B0A6]">
              Follow development across PlayGraft accounts
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3 md:grid-cols-5 lg:flex lg:flex-wrap lg:gap-x-5 lg:gap-y-2.5">
            {SOCIAL_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={
                    item.note
                      ? `${item.label} (${item.note})${item.external ? ' — opens in a new tab' : ''}`
                      : `${item.label}: ${item.handle}${item.external ? ' — opens in a new tab' : ''}`
                  }
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-sm text-[#D1CCC2] hover:text-[#F0A93E] hover:underline hover:underline-offset-4 transition-colors"
                >
                  {item.external ? (
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#918C82]" aria-hidden="true" />
                  ) : (
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#918C82]" aria-hidden="true" />
                  )}
                  <span className="whitespace-nowrap font-semibold text-[#EFECE6] hover:text-[#F0A93E]">
                    {item.label}
                  </span>
                  {item.note && (
                    <span className="font-mono text-[11px] text-[#F0A93E] whitespace-nowrap">
                      ({item.note})
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
