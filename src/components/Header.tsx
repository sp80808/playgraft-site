import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, BRAND_INFO, NAV_LINKS } from '../data/siteData';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#2E3136] bg-[#111214]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand icon + single-line title */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-[#EFECE6] whitespace-nowrap shrink-0 hover:text-[#F0A93E] transition-colors"
        >
          <img
            src={ASSETS.icon}
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-sm object-contain shrink-0"
            aria-hidden="true"
          />
          <span>{BRAND_INFO.title}</span>
        </a>

        {/* Zone 2: 5 concise single-line links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm text-[#B5B0A6]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#EFECE6] hover:underline hover:decoration-[#D98A1F] hover:underline-offset-4 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#beta"
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#D98A1F] px-4 py-2 text-sm font-semibold text-[#111214] whitespace-nowrap shrink-0 hover:bg-[#F0A93E] transition-colors"
          >
            Beta tester
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#2E3136] text-[#EFECE6] hover:border-[#D98A1F] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#2E3136] bg-[#15171A] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center text-base text-[#EFECE6] hover:text-[#F0A93E]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#beta"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#D98A1F] px-4 py-2.5 text-sm font-semibold text-[#111214] hover:bg-[#F0A93E]"
              >
                Beta tester
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
