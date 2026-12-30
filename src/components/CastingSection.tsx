import { useState } from 'react';
import { ChevronDown, Mail } from 'lucide-react';
import { BRAND_INFO, CASTING_ROLES, PLACEHOLDER_TAG } from '../data/siteData';

export function CastingSection() {
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>('tariq');

  const toggleRole = (id: string) => {
    setExpandedRoleId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="casting"
      aria-labelledby="casting-heading"
      className="border-b border-[#2E3136] bg-[#141619]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#B5B0A6]">
              06. Voice casting <span aria-hidden="true">·</span> Closes {BRAND_INFO.auditionDeadline}
            </p>
            <h2
              id="casting-heading"
              className="mt-2 font-display text-4xl font-bold tracking-tight text-[#EFECE6] sm:text-5xl"
            >
              Open roles — nobody cast yet
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#D1CCC2]">
              GRAFT: West Yorkshire is casting four supporting roles. Auditions close{' '}
              <strong className="text-[#EFECE6]">{BRAND_INFO.auditionDeadline}</strong>. All
              listed roles are <strong className="text-[#EFECE6]">unpaid</strong>, offering
              full game credit plus showreel material.
            </p>
          </div>

          <a
            href={`mailto:${BRAND_INFO.email}?subject=GRAFT%3A%20West%20Yorkshire%20Voice%20Audition`}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-sm border border-[#D98A1F] px-5 py-2.5 text-sm font-semibold text-[#F0A93E] whitespace-nowrap hover:bg-[#D98A1F] hover:text-[#111214] transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email {BRAND_INFO.email}</span>
          </a>
        </div>

        <p className="mt-6 border-t border-[#2E3136] pt-4 font-mono text-xs text-[#B5B0A6]">
          Terms: Unpaid <span aria-hidden="true">·</span> Credit + showreel{' '}
          <span aria-hidden="true">·</span> Deadline: {BRAND_INFO.auditionDeadline}{' '}
          <span aria-hidden="true">·</span> Status: Nobody cast{' '}
          <span aria-hidden="true">·</span> {PLACEHOLDER_TAG}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CASTING_ROLES.map((role) => {
            const isOpen = expandedRoleId === role.id;
            return (
              <article
                key={role.id}
                className="border border-[#2E3136] bg-[#17191C]"
              >
                <div className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-3xl font-bold text-[#EFECE6]">
                      {role.name}
                    </h3>
                    <span className="font-mono text-xs text-[#F0A93E]">
                      {role.status} · Unpaid
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#D1CCC2]">{role.brief}</p>
                  <p className="mt-3 font-mono text-xs text-[#B5B0A6]">
                    {role.register}
                  </p>

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`casting-panel-${role.id}`}
                    onClick={() => toggleRole(role.id)}
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#EFECE6] underline decoration-[#D98A1F] underline-offset-4 hover:text-[#F0A93E]"
                  >
                    <span>{isOpen ? 'Hide placeholder brief' : 'View placeholder brief'}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`casting-panel-${role.id}`}
                      className="mt-4 border-t border-[#26292E] pt-4 text-sm"
                    >
                      <p className="text-xs text-[#B5B0A6]">
                        Accent note: <span className="text-[#D1CCC2]">{role.accentNote}</span>
                      </p>
                      <p className="mt-3 text-[#EFECE6] leading-relaxed">
                        {role.sampleLine}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-[#918C82]">
                        {role.placeholderLabel}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
