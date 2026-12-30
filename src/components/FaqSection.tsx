import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[#2E3136] bg-[#111214]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#B5B0A6]">
              10. Frequently asked questions
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-4xl font-bold tracking-tight text-[#EFECE6] sm:text-5xl"
            >
              Plain answers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B5B0A6]">
              Current public status for GRAFT: West Yorkshire as represented in this design
              reference prototype.
            </p>
          </div>

          <div className="divide-y divide-[#2E3136] border-y border-[#2E3136] lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <h3 className="font-sans text-base font-semibold">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-[#EFECE6] hover:text-[#F0A93E] transition-colors"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#B5B0A6] transition-transform ${
                          isOpen ? 'rotate-180 text-[#F0A93E]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="pb-5 text-sm leading-relaxed text-[#D1CCC2]"
                    >
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
