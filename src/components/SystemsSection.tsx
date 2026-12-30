import { useState } from 'react';
import { Radio, Home, Eye, GitBranch } from 'lucide-react';
import {
  CONCEPT_IMAGES,
  GAME_SYSTEMS,
  MOCK_HOMES_LISTINGS,
  MOCK_RADIO_STATIONS,
  PLACEHOLDER_TAG,
  type SystemId,
} from '../data/siteData';
import { getWitnessedHeatSummary } from '../utils/siteLogic';

export function SystemsSection() {
  const [activeId, setActiveId] = useState<SystemId>('choices');
  const [heatLevel, setHeatLevel] = useState<0 | 1 | 2 | 3>(1);
  const [selectedStationId, setSelectedStationId] = useState<string>(MOCK_RADIO_STATIONS[0].id);
  const [selectedListingId, setSelectedListingId] = useState<string>(MOCK_HOMES_LISTINGS[0].id);
  const [choiceOutcome, setChoiceOutcome] = useState<'pay' | 'stall'>('pay');

  const activeSystem = GAME_SYSTEMS.find((s) => s.id === activeId) ?? GAME_SYSTEMS[0];
  const heatSummary = getWitnessedHeatSummary(heatLevel);
  const activeStation =
    MOCK_RADIO_STATIONS.find((st) => st.id === selectedStationId) ?? MOCK_RADIO_STATIONS[0];
  const activeListing =
    MOCK_HOMES_LISTINGS.find((l) => l.id === selectedListingId) ?? MOCK_HOMES_LISTINGS[0];

  const renderIcon = (id: SystemId) => {
    switch (id) {
      case 'choices':
        return <GitBranch className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'heat':
        return <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'radio':
        return <Radio className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'homes':
        return <Home className="h-4 w-4 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="systems"
      aria-labelledby="systems-heading"
      className="border-b border-[#2E3136] bg-[#111214]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#B5B0A6]">
            03. Systems <span aria-hidden="true">·</span> {PLACEHOLDER_TAG}
          </p>
          <h2
            id="systems-heading"
            className="mt-2 font-display text-4xl font-bold tracking-tight text-[#EFECE6] sm:text-5xl"
          >
            Built around pressure you can explain
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#D1CCC2]">
            Interactive mock previews below illustrate how debt, witnessed heat, local radio,
            and rent fit together in GRAFT: West Yorkshire.
          </p>
        </div>

        {/* Interactive segmented tabs */}
        <div
          role="tablist"
          aria-label="Game systems preview"
          className="mt-8 grid grid-cols-2 gap-2 border-b border-[#2E3136] pb-4 sm:flex sm:flex-wrap sm:gap-3"
        >
          {GAME_SYSTEMS.map((sys) => {
            const isSelected = sys.id === activeId;
            return (
              <button
                key={sys.id}
                type="button"
                role="tab"
                id={`tab-${sys.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${sys.id}`}
                onClick={() => setActiveId(sys.id)}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[#D98A1F] text-[#111214]'
                    : 'border border-[#2E3136] bg-[#17191C] text-[#D1CCC2] hover:border-[#F0A93E] hover:text-[#EFECE6]'
                }`}
              >
                {renderIcon(sys.id)}
                <span>{sys.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active interactive panel */}
        <div
          role="tabpanel"
          id={`panel-${activeSystem.id}`}
          aria-labelledby={`tab-${activeSystem.id}`}
          className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#F0A93E] tabular-nums">
              {activeSystem.index}. System overview
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#EFECE6]">
              {activeSystem.title}
            </h3>
            <p className="mt-3 text-base font-semibold text-[#EFECE6]">
              {activeSystem.summary}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#D1CCC2]">
              {activeSystem.details}
            </p>
            <p className="mt-4 font-mono text-xs text-[#918C82]">
              {activeSystem.placeholderLabel}
            </p>
            <figure className="mt-6 overflow-hidden border border-[#2E3136] bg-[#141619]">
              <img
                src={CONCEPT_IMAGES.pubInterior.src}
                alt={CONCEPT_IMAGES.pubInterior.alt}
                loading="lazy"
                className="block aspect-[16/9] w-full object-cover"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#26292E] bg-[#121417] px-3.5 py-2 font-mono text-[11px]">
                <span className="text-[#F0A93E]">{CONCEPT_IMAGES.pubInterior.label}</span>
                <span className="text-[#B5B0A6]">{CONCEPT_IMAGES.pubInterior.subject}</span>
              </figcaption>
            </figure>
          </div>

          <div className="border border-[#2E3136] bg-[#17191C] p-6 lg:col-span-7">
            {activeId === 'choices' && (
              <div>
                <p className="font-mono text-xs text-[#B5B0A6]">
                  Mock decision preview <span aria-hidden="true">·</span> Placeholder data
                </p>
                <p className="mt-2 text-base font-semibold text-[#EFECE6]">
                  Friday rent is short £180, and Lee asked for a late drop-off past Saltaire.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setChoiceOutcome('pay')}
                    className={`min-h-[44px] flex-1 rounded-sm px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                      choiceOutcome === 'pay'
                        ? 'bg-[#D98A1F] text-[#111214]'
                        : 'border border-[#35383F] bg-[#111214] text-[#EFECE6] hover:border-[#F0A93E]'
                    }`}
                  >
                    Take the errand (clear rent)
                  </button>
                  <button
                    type="button"
                    onClick={() => setChoiceOutcome('stall')}
                    className={`min-h-[44px] flex-1 rounded-sm px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                      choiceOutcome === 'stall'
                        ? 'bg-[#D98A1F] text-[#111214]'
                        : 'border border-[#35383F] bg-[#111214] text-[#EFECE6] hover:border-[#F0A93E]'
                    }`}
                  >
                    Turn it down (protect standing)
                  </button>
                </div>
                <div className="mt-6 border-t border-[#2E3136] pt-4 text-sm leading-relaxed text-[#D1CCC2]">
                  {choiceOutcome === 'pay' ? (
                    <p>
                      <strong className="text-[#EFECE6]">Mock outcome:</strong> Landlord pressure
                      eases for the week, but a witness near the mill gates clocks the car plate.
                      Old Friend reacts cooler next time you knock.
                    </p>
                  ) : (
                    <p>
                      <strong className="text-[#EFECE6]">Mock outcome:</strong> No extra heat added
                      to Danny’s name, but rent stays overdue — forcing you to call in a favour
                      with Paul before Monday.
                    </p>
                  )}
                </div>
              </div>
            )}

            {activeId === 'heat' && (
              <div>
                <p className="font-mono text-xs text-[#B5B0A6]">
                  Mock heat scale <span aria-hidden="true">·</span> Placeholder data
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {([0, 1, 2, 3] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setHeatLevel(lvl)}
                      className={`min-h-[44px] rounded-sm px-3 py-2 font-mono text-xs font-medium tabular-nums transition-colors ${
                        heatLevel === lvl
                          ? 'bg-[#D98A1F] text-[#111214]'
                          : 'border border-[#35383F] bg-[#111214] text-[#D1CCC2] hover:border-[#F0A93E]'
                      }`}
                    >
                      Level {lvl}
                    </button>
                  ))}
                </div>
                <div className="mt-6 border-t border-[#2E3136] pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-2xl font-bold text-[#EFECE6]">
                      Stage {heatLevel}: {heatSummary.label}
                    </h4>
                    <span className="font-mono text-xs text-[#F0A93E] tabular-nums">
                      {heatLevel} / 3 witnessed
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#D1CCC2]">
                    <strong className="text-[#EFECE6]">Sightline:</strong> {heatSummary.witnessContext}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#B5B0A6]">
                    <strong className="text-[#EFECE6]">World impact:</strong> {heatSummary.consequence}
                  </p>
                </div>
              </div>
            )}

            {activeId === 'radio' && (
              <div>
                <p className="font-mono text-xs text-[#B5B0A6]">
                  Mock radio dial <span aria-hidden="true">·</span> No audio streamed in prototype
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {MOCK_RADIO_STATIONS.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSelectedStationId(st.id)}
                      className={`min-h-[44px] rounded-sm px-3.5 py-2 font-mono text-xs tabular-nums transition-colors ${
                        selectedStationId === st.id
                          ? 'bg-[#D98A1F] text-[#111214] font-medium'
                          : 'border border-[#35383F] bg-[#111214] text-[#D1CCC2] hover:border-[#F0A93E]'
                      }`}
                    >
                      {st.dial}
                    </button>
                  ))}
                </div>
                <div className="mt-6 border-t border-[#2E3136] pt-5">
                  <h4 className="font-display text-2xl font-bold text-[#EFECE6]">
                    {activeStation.dial} — {activeStation.name}
                  </h4>
                  <p className="mt-2 text-sm text-[#D1CCC2]">{activeStation.mood}</p>
                  <p className="mt-3 font-mono text-xs text-[#F0A93E]">
                    {activeStation.trackPlaceholder}
                  </p>
                  <a
                    href="#radio"
                    className="mt-4 inline-flex text-sm font-semibold text-[#EFECE6] underline decoration-[#D98A1F] underline-offset-4 hover:text-[#F0A93E]"
                  >
                    Read local track submission rules
                  </a>
                </div>
              </div>
            )}

            {activeId === 'homes' && (
              <div>
                <p className="font-mono text-xs text-[#B5B0A6]">
                  Mock HOMES property app preview <span aria-hidden="true">·</span> Placeholder listings
                </p>
                <div className="mt-4 flex flex-col divide-y divide-[#26292E] border-y border-[#26292E]">
                  {MOCK_HOMES_LISTINGS.map((listing) => {
                    const isPicked = listing.id === selectedListingId;
                    return (
                      <button
                        key={listing.id}
                        type="button"
                        onClick={() => setSelectedListingId(listing.id)}
                        className={`flex min-h-[48px] w-full flex-wrap items-center justify-between gap-2 px-3 py-3 text-left transition-colors ${
                          isPicked ? 'bg-[#1E2024]' : 'hover:bg-[#1B1D21]'
                        }`}
                      >
                        <span className={`text-sm font-semibold ${isPicked ? 'text-[#F0A93E]' : 'text-[#EFECE6]'}`}>
                          {listing.address}
                        </span>
                        <span className="font-mono text-xs text-[#D1CCC2] tabular-nums">
                          {listing.rent}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-5 text-sm leading-relaxed text-[#D1CCC2]">
                  <p className="font-mono text-xs text-[#B5B0A6] tabular-nums">
                    Deposit {activeListing.deposit} <span aria-hidden="true">·</span> {activeListing.status}
                  </p>
                  <p className="mt-2">{activeListing.note}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
