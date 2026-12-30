import { ArrowDown, ArrowDownRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  ASSETS,
  AUTHENTIC_MAP_LABEL,
  BRAND_INFO,
  MAP_STATS,
  OFFICIAL_LINKS,
} from '../data/siteData';
import { useParallaxOffset } from '../hooks/useMotion';

interface HeroSectionProps {
  onOpenCaptureLightbox: (index: number, triggerEl?: HTMLElement | null) => void;
}

export function HeroSection({ onOpenCaptureLightbox }: HeroSectionProps) {
  const parallaxY = useParallaxOffset(0.07, 26);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-x-clip border-b border-[#2E3136] bg-[#12161a]"
    >
      {/* Atmospheric authentic map screenshot background with subtle parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={ASSETS.mapScreenshot}
          alt=""
          className="relative -top-[7%] h-[114%] w-full object-cover object-[72%_center] opacity-55 saturate-[0.76] contrast-[1.06] will-change-transform"
          style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
        />

        {/* Matched #12161a gritstone gradient so the logo lockup blends cleanly across desktop and mobile */}
        <div className="absolute inset-0 bg-[#12161a]/86 lg:hidden" />
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #12161a 0%, #12161a 40%, rgba(18,22,26,0.78) 60%, rgba(18,22,26,0.34) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#12161a]/70 via-transparent to-[#12161a]/92" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_42%,rgba(217,138,31,0.09),transparent_56%)]" />

        {/* Decorative amber route-line accent routed strictly across the open right map corridor (static under prefers-reduced-motion) */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="hidden lg:block absolute inset-0 h-full w-full opacity-85"
          aria-hidden="true"
        >
          <path
            d="M 850 135 L 925 220 L 980 315 L 1075 355 L 1140 465 L 1245 505 L 1365 445"
            fill="none"
            stroke="rgba(217, 138, 31, 0.22)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 850 135 L 925 220 L 980 315 L 1075 355 L 1140 465 L 1245 505 L 1365 445"
            fill="none"
            stroke="#F0A93E"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="route-line-pulse"
          />
          <circle cx="850" cy="135" r="4" fill="#F0A93E" opacity="0.85" />
          <circle cx="1075" cy="355" r="3.5" fill="#EFECE6" opacity="0.65" />
          <circle cx="1365" cy="445" r="4.5" fill="#D98A1F" opacity="0.9" />
        </svg>
      </div>

      {/* Main hero content — sized cleanly to fit above the fold at 1440×900 */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-wide text-[#D1CCC2]">
            Design reference mock <span aria-hidden="true">·</span> {BRAND_INFO.studio} / {BRAND_INFO.handle}{' '}
            <span aria-hidden="true">·</span> Work in progress
          </p>

          {/* Large authentic logo lockup sitting seamlessly on matched #12161a canvas */}
          <h1 id="hero-heading" className="mt-3">
            <img
              src={ASSETS.logoLockup}
              alt="GRAFT: West Yorkshire"
              width={2048}
              height={1024}
              className="block h-auto w-full max-w-[340px] object-contain sm:max-w-[400px] lg:max-w-[430px]"
            />
          </h1>

          <p className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-[#EFECE6] sm:text-3xl lg:text-[2.15rem]">
            Debt, favours, and witnessed heat across Bingley, Saltaire, Bradford and Leeds.
          </p>

          <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#D1CCC2] sm:text-base">
            A grounded British realism narrative RPG by {BRAND_INFO.studio}. You play as{' '}
            <span className="font-semibold text-[#EFECE6]">{BRAND_INFO.protagonist}</span> — balancing
            rent deadlines, quiet loyalties, and choices that linger when people notice.
          </p>

          {/* Official 4-button action bar */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:flex-nowrap lg:gap-3">
            <a
              href="#beta"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#D98A1F] px-5 py-2.5 text-sm font-semibold text-[#111214] whitespace-nowrap hover:bg-[#F0A93E] transition-colors"
            >
              <span>Beta tester</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="#casting"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#5B6068] bg-[#12161a]/90 px-5 py-2.5 text-sm font-semibold text-[#EFECE6] whitespace-nowrap hover:border-[#F0A93E] hover:text-[#F0A93E] transition-colors"
            >
              <span>Voice auditions</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={OFFICIAL_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join Discord (opens in a new tab)"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#3E424A] bg-[#12161a]/90 px-4 py-2.5 text-sm font-semibold text-[#EFECE6] whitespace-nowrap hover:border-[#F0A93E] hover:text-[#F0A93E] transition-colors"
            >
              <span>Join Discord</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B5B0A6]" aria-hidden="true" />
            </a>
            <a
              href={OFFICIAL_LINKS.youtubeDevlog}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Watch devlog on YouTube (opens in a new tab)"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#3E424A] bg-[#12161a]/90 px-4 py-2.5 text-sm font-semibold text-[#EFECE6] whitespace-nowrap hover:border-[#F0A93E] hover:text-[#F0A93E] transition-colors"
            >
              <span>Watch devlog</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B5B0A6]" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 border-t border-[#2E3136] pt-3.5 text-xs">
            <span className="font-semibold text-[#F0A93E]">
              Auditions close {BRAND_INFO.auditionDeadline}
            </span>
            <span className="text-[#D1CCC2]">{BRAND_INFO.auditionTerms}</span>
            <span className="text-[#B5B0A6]">Tariq, Old Friend, Lee &amp; Paul</span>
          </div>
        </div>
      </div>

      {/* Bottom stats strip, background attribution, and scroll cue */}
      <div className="relative z-10 border-t border-[#2E3136] bg-[#111214]/94">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="grid grid-cols-3 gap-4 sm:gap-10">
              {MAP_STATS.map((stat) => (
                <div key={stat.id}>
                  <p className="font-display text-3xl font-bold leading-none text-[#EFECE6] tabular-nums sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#F0A93E] sm:text-sm">
                    {stat.label}
                  </p>
                  <p className="font-mono text-[11px] text-[#B5B0A6]">{stat.source}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#26292E] pt-3.5 lg:border-t-0 lg:pt-0 lg:gap-6">
              <button
                type="button"
                onClick={(e) => onOpenCaptureLightbox(0, e.currentTarget)}
                className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs text-[#D1CCC2] hover:text-[#F0A93E] transition-colors"
              >
                <Maximize2 className="h-3.5 w-3.5 shrink-0 text-[#F0A93E]" aria-hidden="true" />
                <span>
                  Background: Map — West Yorkshire{' '}
                  <span className="text-[#F0A93E]">({AUTHENTIC_MAP_LABEL})</span>
                </span>
              </button>

              <a
                href="#socials"
                aria-label="Scroll down to explore GRAFT: West Yorkshire"
                className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap font-mono text-xs text-[#EFECE6] hover:text-[#F0A93E] transition-colors"
              >
                <span>Scroll to explore</span>
                <ArrowDown className="h-3.5 w-3.5 shrink-0 text-[#F0A93E]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
