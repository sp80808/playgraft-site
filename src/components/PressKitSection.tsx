import { useState } from 'react';
import { Copy, Check, Mail } from 'lucide-react';
import { BRAND_INFO, PRESS_FACTSHEET } from '../data/siteData';

export function PressKitSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="press"
      aria-labelledby="press-heading"
      className="border-b border-[#2E3136] bg-[#141619]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#B5B0A6]">
              11. Press kit &amp; contact <span aria-hidden="true">·</span> 4 authentic captures + concept placeholders
            </p>
            <h2
              id="press-heading"
              className="mt-2 font-display text-4xl font-bold tracking-tight text-[#EFECE6] sm:text-5xl"
            >
              Factsheet &amp; enquiries
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D1CCC2]">
              Key facts for GRAFT: West Yorkshire by {BRAND_INFO.studio}. Includes the provided
              logo lockup, icon mark, and four authentic work-in-progress captures (Map — West
              Yorkshire and three Leeds centre views, kept separate from labelled concept
              placeholders).
            </p>

            <div className="mt-6 border border-[#2E3136] bg-[#131719] p-4">
              <img
                src="/assets/aistudio/graft-logo-lockup-2048x1024_b4c14c21.png"
                alt="GRAFT: West Yorkshire official logo lockup"
                className="h-auto w-full max-w-[260px] object-contain mix-blend-lighten"
              />
              <p className="mt-2 font-mono text-[11px] text-[#B5B0A6]">
                Provided logo lockup (2048×1024) · Icon mark (512×512)
              </p>
            </div>

            <div className="mt-8 border border-[#2E3136] bg-[#17191C] p-5">
              <p className="text-xs text-[#B5B0A6]">Direct contact</p>
              <p className="mt-1 font-mono text-base text-[#EFECE6] break-all">
                {BRAND_INFO.email}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#D98A1F] px-4 py-2 text-sm font-semibold text-[#111214] hover:bg-[#F0A93E]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#4A4F57] px-4 py-2 text-sm font-semibold text-[#EFECE6] hover:border-[#F0A93E] hover:text-[#F0A93E]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#F0A93E]" aria-hidden="true" />
                      <span>Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
              {copied && (
                <p role="status" className="mt-2 font-mono text-xs text-[#F0A93E]">
                  Copied {BRAND_INFO.email} to clipboard.
                </p>
              )}
            </div>
          </div>

          <div className="border border-[#2E3136] bg-[#17191C] lg:col-span-7">
            <div className="border-b border-[#2E3136] px-6 py-4">
              <h3 className="font-display text-2xl font-bold text-[#EFECE6]">
                Factsheet — {BRAND_INFO.title}
              </h3>
            </div>
            <dl className="divide-y divide-[#26292E]">
              {PRESS_FACTSHEET.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="text-xs font-semibold text-[#B5B0A6] sm:text-sm sm:font-normal">
                    {row.label}
                  </dt>
                  <dd className="text-sm text-[#EFECE6] sm:col-span-2">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
