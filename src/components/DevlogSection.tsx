import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { DEVLOG_ENTRIES, PLACEHOLDER_TAG } from '../data/siteData';
import { filterDevlogEntries, type DevlogCategory } from '../utils/siteLogic';

const CATEGORIES: ReadonlyArray<DevlogCategory> = [
  'All',
  'World',
  'Systems',
  'Audio',
  'Casting',
];

export function DevlogSection() {
  const [category, setCategory] = useState<DevlogCategory>('All');
  const [openId, setOpenId] = useState<string | null>(DEVLOG_ENTRIES[0].id);

  const visibleEntries = filterDevlogEntries(DEVLOG_ENTRIES, category);

  return (
    <section
      id="devlog"
      aria-labelledby="devlog-heading"
      className="border-b border-[#2E3136] bg-[#141619]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#B5B0A6]">
              08. Devlog (mock list) <span aria-hidden="true">·</span> {PLACEHOLDER_TAG}
            </p>
            <h2
              id="devlog-heading"
              className="mt-2 font-display text-4xl font-bold tracking-tight text-[#EFECE6] sm:text-5xl"
            >
              Development notes placeholder
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter devlog entries by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[40px] rounded-sm px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#D98A1F] text-[#111214]'
                      : 'border border-[#2E3136] bg-[#17191C] text-[#D1CCC2] hover:border-[#F0A93E]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-8 divide-y divide-[#2E3136] border-y border-[#2E3136]">
          {visibleEntries.map((entry) => {
            const expanded = openId === entry.id;
            return (
              <li key={entry.id} className="bg-[#17191C]/60">
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`devlog-body-${entry.id}`}
                  onClick={() => setOpenId(expanded ? null : entry.id)}
                  className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left hover:bg-[#1C1F24] transition-colors"
                >
                  <div>
                    <p className="font-mono text-xs text-[#B5B0A6]">
                      {entry.date} <span aria-hidden="true">·</span> {entry.category}{' '}
                      <span aria-hidden="true">·</span> {entry.placeholderLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-[#EFECE6]">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#D1CCC2]">{entry.summary}</p>
                  </div>
                  <ChevronDown
                    className={`mt-2 h-5 w-5 shrink-0 text-[#B5B0A6] transition-transform ${
                      expanded ? 'rotate-180 text-[#F0A93E]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {expanded && (
                  <div
                    id={`devlog-body-${entry.id}`}
                    className="border-t border-[#26292E] px-5 py-4 text-sm leading-relaxed text-[#D1CCC2]"
                  >
                    <p>{entry.body}</p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
