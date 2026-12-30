import { ArrowUpRight, Mail } from 'lucide-react';
import { ASSETS, BRAND_INFO, NAV_LINKS, SOCIAL_LINKS } from '../data/siteData';

export function Footer() {
  return (
    <footer className="bg-[#111214]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#2E3136] pb-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={ASSETS.icon}
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 rounded-sm object-contain shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-2xl font-bold tracking-tight text-[#EFECE6]">
                  {BRAND_INFO.title}
                </p>
                <p className="text-xs text-[#B5B0A6]">
                  {BRAND_INFO.studio} <span aria-hidden="true">/</span> {BRAND_INFO.handle}
                </p>
              </div>
            </div>
            <p className="mt-4 font-mono text-xs text-[#B5B0A6]">
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#F0A93E] underline underline-offset-4 decoration-[#35383F]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BRAND_INFO.email}</span>
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs text-[#B5B0A6]">Sections</h2>
            <nav aria-label="Footer navigation" className="mt-3 flex flex-col gap-2 text-sm text-[#D1CCC2]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="w-fit hover:text-[#F0A93E] hover:underline underline-offset-4"
                >
                  {link.label}
                </a>
              ))}
              <a href="#characters" className="w-fit hover:text-[#F0A93E] hover:underline underline-offset-4">
                Characters
              </a>
              <a href="#beta" className="w-fit hover:text-[#F0A93E] hover:underline underline-offset-4">
                Beta tester
              </a>
              <a href="#radio" className="w-fit hover:text-[#F0A93E] hover:underline underline-offset-4">
                Radio
              </a>
              <a href="#timeline" className="w-fit hover:text-[#F0A93E] hover:underline underline-offset-4">
                Timeline
              </a>
              <a href="#faq" className="w-fit hover:text-[#F0A93E] hover:underline underline-offset-4">
                FAQ
              </a>
            </nav>
          </div>

          <div className="md:col-span-5">
            <h2 className="font-mono text-xs text-[#B5B0A6]">Socials &amp; links</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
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
                    className="inline-flex items-center gap-1.5 text-[#D1CCC2] hover:text-[#F0A93E] hover:underline underline-offset-4"
                  >
                    {item.external ? (
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#918C82]" aria-hidden="true" />
                    ) : (
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#918C82]" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                    {item.note && (
                      <span className="font-mono text-[10px] text-[#F0A93E]">
                        ({item.note})
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[#918C82] sm:flex-row sm:items-center">
          <p>
            {BRAND_INFO.title} — {BRAND_INFO.studio} / {BRAND_INFO.handle}.
          </p>
          <p>
            Design reference mock only · Do not publish publicly · Placeholder slots marked “placeholder — authentic capture to come”.
          </p>
        </div>
      </div>
    </footer>
  );
}
