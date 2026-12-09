"use client";

import { useState } from "react";
import { bikeCategoryList, bikes, type BikeCategory } from "@/data/bikes";
import type { SortOption } from "@/data/shop";
import SortMenu from "@/components/SortMenu";
import BikeCard from "./BikeCard";

const bikeSortOptions = [
  { value: "default", label: "Recommended" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const satisfies readonly { value: SortOption; label: string }[];

function sortBikes(list: typeof bikes, sort: SortOption) {
  if (sort === "price-asc") return [...list].sort((a, b) => a.price.nu - b.price.nu);
  if (sort === "price-desc") return [...list].sort((a, b) => b.price.nu - a.price.nu);
  return list;
}

type Props = {
  initialType?: BikeCategory | "All"; // from /bikes?type=<slug> (header menu, homepage tiles)
};

// Trek bikes: category tabs, sorting and the bike grid
export default function BikesView({ initialType = "All" }: Props) {
  const [type, setType] = useState<BikeCategory | "All">(initialType);
  const [sort, setSort] = useState<SortOption>("default");

  const list = sortBikes(type === "All" ? bikes : bikes.filter((b) => b.category === type), sort);
  const tabs: (BikeCategory | "All")[] = ["All", ...bikeCategoryList.map((c) => c.name)];

  return (
    <>
      {/* Category filter + count + sorting */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by bike type" className="flex flex-wrap gap-1">
          {tabs.map((t) => {
            const count = t === "All" ? bikes.length : bikes.filter((b) => b.category === t).length;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                aria-pressed={type === t}
                className={`btn px-[18px] py-[11px] ${type === t ? "btn-outline" : "border-[1.5px] border-transparent hover:text-accent"}`}
              >
                {t === "All" ? "All bikes" : t} <span className="text-muted">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-6">
          <p className="uppercase tracking-[0.3px] text-[10px]" aria-live="polite">
            Showing {list.length} bike{list.length === 1 ? "" : "s"}
          </p>
          <SortMenu value={sort} onChange={setSort} options={bikeSortOptions} />
        </div>
      </div>

      {/* Grid: joined by thin borders like the shop */}
      <ul className="mt-8 grid grid-cols-1 border-t border-l border-neutral-200 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((b) => (
          <li key={b.id} className="border-r border-b border-neutral-200">
            <BikeCard bike={b} />
          </li>
        ))}
      </ul>
    </>
  );
}
