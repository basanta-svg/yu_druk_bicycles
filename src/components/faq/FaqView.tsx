"use client";

import { useState } from "react";
import { faqGroups } from "@/data/faq";
import { PlusIcon } from "@/components/icons";

// Topic tabs (jump links) + accordion questions; the first question starts open
export default function FaqView() {
  const [openKey, setOpenKey] = useState<string | null>(`${faqGroups[0].id}-0`);

  return (
    <div className="grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
      {/* Topics */}
      <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow">Topics</p>
        <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          {faqGroups.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                className="uppercase inline-flex rounded-[17px] border-[1.5px] border-neutral-300 px-4 py-2 text-[11px] font-medium transition-colors duration-300 hover:border-accent hover:text-accent lg:border-transparent lg:px-3"
              >
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Questions */}
      <div className="space-y-14">
        {faqGroups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-28">
            <h2 id={`${g.id}-title`} className="t-h4">
              {g.title}
            </h2>
            <div className="mt-6 border-t border-neutral-200">
              {g.items.map((item, i) => {
                const key = `${g.id}-${i}`;
                const open = openKey === key;
                return (
                  <div key={key} className="border-b border-neutral-200">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpenKey(open ? null : key)}
                        aria-expanded={open}
                        aria-controls={`${key}-answer`}
                        id={`${key}-q`}
                        className="uppercase flex w-full items-center justify-between gap-6 py-6 text-left text-[14px] font-semibold transition-colors duration-300 hover:text-accent"
                      >
                        {item.q}
                        <span
                          aria-hidden="true"
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border-[1.5px] transition-all duration-300 ${
                            open ? "rotate-45 border-accent bg-accent text-white" : "border-neutral-300"
                          }`}
                        >
                          <PlusIcon size={16} />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`${key}-answer`}
                      role="region"
                      aria-labelledby={`${key}-q`}
                      className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden" inert={!open}>
                        <p className="max-w-3xl pr-14 pb-6 font-sans text-[15px] leading-7 text-neutral-600">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
