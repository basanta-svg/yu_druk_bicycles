"use client";

import type { ReactNode } from "react";
import { ChevronRightIcon } from "@/components/icons";

export type DetailTab<T extends string> = { id: T; label: string; panel: ReactNode };

type Props<T extends string> = {
  tabs: DetailTab<T>[];
  active: T;
  onChange: (t: T) => void;
};

// Product-page tabs: centred tab bar on md+, accordion on mobile (shared by shop products and Trek bikes)
export default function DetailTabs<T extends string>({ tabs, active, onChange }: Props<T>) {
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <section id="product-tabs" aria-label="Product details" className="scroll-mt-28 font-display">
      {/* Desktop tabs */}
      <div className="hidden md:block">
        <div role="tablist" className="flex justify-center gap-10 border-y border-neutral-200">
          {tabs.map((t) => (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => onChange(t.id)}
              className={`uppercase -mb-px border-b-2 py-5 text-[12px] font-medium transition-colors duration-300 ${
                active === t.id ? "border-black" : "border-transparent text-muted hover:text-black"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div id={`panel-${current.id}`} role="tabpanel" aria-labelledby={`tab-${current.id}`} className="py-12">
          {current.panel}
        </div>
      </div>

      {/* Mobile accordion */}
      <div className="border-t border-neutral-200 md:hidden">
        {tabs.map((t) => {
          const open = active === t.id;
          return (
            <div key={t.id} className="border-b border-neutral-200">
              <button
                type="button"
                onClick={() => onChange(t.id)}
                aria-expanded={open}
                aria-controls={`acc-${t.id}`}
                className="uppercase flex w-full items-center justify-between py-5 text-[12px] font-medium"
              >
                {t.label}
                <ChevronRightIcon size={16} className={`transition-transform duration-300 ${open ? "rotate-90" : ""}`} />
              </button>
              <div id={`acc-${t.id}`} hidden={!open} className="pb-8">
                {open && t.panel}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
