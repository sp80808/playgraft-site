import { useState } from 'react';
import { Check, Music } from 'lucide-react';
import { BRAND_INFO, PLACEHOLDER_TAG } from '../data/siteData';
import { checkRadioEligibility } from '../utils/siteLogic';

export function RadioSubmissionsSection() {
  const [existingTrackOnly, setExistingTrackOnly] = useState(false);
  const [nonExclusiveAgreed, setNonExclusiveAgreed] = useState(false);
  const [creditLinkProvided, setCreditLinkProvided] = useState(false);

  const eligibility = checkRadioEligibility({
    existingTrackOnly,
    nonExclusiveAgreed,
    creditLinkProvided,
  });

  return (
    <section
      id="radio"
      aria-labelledby="radio-heading"
      className="border-b border-[#2E3136] bg-[#111214]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#B5B0A6]">
              07. In-game radio submissions <span aria-hidden="true">·</span> {PLACEHOLDER_TAG}
            </p>
            <h2
              id="radio-heading"
              className="mt-2 font-display text-4xl font-bold tracking-tight text-[#EFECE6] sm:text-5xl"
            >
              Real local tracks on the dial
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D1CCC2]">
              The car radio in GRAFT: West Yorkshire features independent and West Yorkshire
              artists using <strong className="text-[#EFECE6]">existing tracks only</strong> —
              no bespoke commissions requested.
            </p>
            <ul className="mt-6 space-y-3 border-t border-[#2E3136] pt-5 text-sm text-[#D1CCC2]">
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F0A93E]" aria-hidden="true" />
                <span>Existing recordings only (already written, recorded, and owned by you).</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F0A93E]" aria-hidden="true" />
                <span>Non-exclusive licence — you keep full rights to release and stream elsewhere.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F0A93E]" aria-hidden="true" />
                <span>Artist credit and link included directly in the GRAFT: West Yorkshire credits.</span>
              </li>
            </ul>
          </div>

          <div className="border border-[#2E3136] bg-[#17191C] p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center gap-2 text-[#EFECE6]">
              <Music className="h-4 w-4 text-[#F0A93E]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold">
                Track readiness checklist (mock)
              </h3>
            </div>
            <p className="mt-2 text-sm text-[#B5B0A6]">
              Confirm the three requirements before emailing a link to {BRAND_INFO.email}.
            </p>

            <div className="mt-5 space-y-3">
              <label className="flex min-h-[44px] cursor-pointer items-start gap-3 border border-[#26292E] bg-[#111214] p-3.5 text-sm text-[#EFECE6] hover:border-[#4A4F57]">
                <input
                  type="checkbox"
                  checked={existingTrackOnly}
                  onChange={(e) => setExistingTrackOnly(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#D98A1F]"
                />
                <span>This is an existing track I control the rights to share.</span>
              </label>

              <label className="flex min-h-[44px] cursor-pointer items-start gap-3 border border-[#26292E] bg-[#111214] p-3.5 text-sm text-[#EFECE6] hover:border-[#4A4F57]">
                <input
                  type="checkbox"
                  checked={nonExclusiveAgreed}
                  onChange={(e) => setNonExclusiveAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#D98A1F]"
                />
                <span>I understand inclusion is non-exclusive (no transfer of ownership).</span>
              </label>

              <label className="flex min-h-[44px] cursor-pointer items-start gap-3 border border-[#26292E] bg-[#111214] p-3.5 text-sm text-[#EFECE6] hover:border-[#4A4F57]">
                <input
                  type="checkbox"
                  checked={creditLinkProvided}
                  onChange={(e) => setCreditLinkProvided(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#D98A1F]"
                />
                <span>I have my preferred artist credit and link ready for the credits.</span>
              </label>
            </div>

            <div className="mt-6 border-t border-[#2E3136] pt-4">
              {eligibility.eligible ? (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-semibold text-[#F0A93E]">
                    Checklist complete (mock only).
                  </p>
                  <a
                    href={`mailto:${BRAND_INFO.email}?subject=GRAFT%3A%20West%20Yorkshire%20Radio%20Submission`}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#D98A1F] px-5 py-2 text-sm font-semibold text-[#111214] hover:bg-[#F0A93E]"
                  >
                    Draft email submission
                  </a>
                </div>
              ) : (
                <p className="text-xs text-[#B5B0A6]">
                  Tick all three boxes to unlock the email link draft.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
