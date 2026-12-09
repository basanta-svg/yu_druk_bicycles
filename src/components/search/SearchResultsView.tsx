"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { productSlug, shopProducts, type ShopProduct } from "@/data/shop";
import { popularSearches, search, typeOrder, type SearchResult, type SearchType } from "@/lib/searchIndex";
import { unsplash } from "@/lib/format";
import ShopProductCard from "@/components/shop/ShopProductCard";
import { ArrowRightIcon, SearchIcon } from "@/components/icons";

const bySlug = new Map(shopProducts.map((p) => [`/shop/${productSlug(p)}`, p]));

const groupLabel: Record<SearchType, string> = {
  Product: "Products",
  Bike: "Bikes",
  Article: "Blog articles",
  Category: "Categories",
  Brand: "Brands",
  Page: "Pages",
};

type Tab = SearchType | "All";

// Full search results page: search box, type tabs with counts, product cards and result lists
export default function SearchResultsView({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const [input, setInput] = useState(initialQuery);
  const [tab, setTab] = useState<Tab>("All");
  const query = initialQuery.trim();

  const results = useMemo(() => search(query), [query]);
  const groups = typeOrder.map((type) => ({ type, items: results.filter((r) => r.type === type) })).filter((g) => g.items.length);
  const shown = tab === "All" ? groups : groups.filter((g) => g.type === tab);

  const submit = (q: string) => {
    setTab("All");
    router.replace(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : "/search", { scroll: false });
  };

  const chip =
    "uppercase rounded-[17px] border-[1.5px] border-neutral-300 px-4 py-2 text-[11px] font-medium transition-colors duration-300 hover:border-accent hover:text-accent";

  return (
    <div>
      {/* Search box */}
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submit(input);
        }}
        className="flex items-center gap-4 border-b-[1.5px] border-black pb-4 focus-within:border-accent"
      >
        <SearchIcon size={26} className="shrink-0 text-accent" />
        <label htmlFor="search-page-input" className="sr-only">
          Search the site
        </label>
        <input
          id="search-page-input"
          type="search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search bikes, parts, articles…"
          autoComplete="off"
          className="uppercase min-w-0 flex-1 bg-transparent text-[clamp(1.2rem,1rem+1.5vw,2.2rem)] font-medium placeholder:text-neutral-300 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        <button type="submit" className="btn btn-primary shrink-0">
          Search
        </button>
      </form>

      {!query ? (
        <Suggestions title="Popular searches" chip={chip} onPick={(k) => (setInput(k), submit(k))} />
      ) : !results.length ? (
        <div className="py-16">
          <p className="t-h3">No results for “{query}”</p>
          <p className="mt-4 font-sans text-[14px] text-neutral-600">Check the spelling, try a more general word, or browse one of these:</p>
          <Suggestions chip={chip} onPick={(k) => (setInput(k), submit(k))} />
        </div>
      ) : (
        <>
          {/* Count + type tabs */}
          <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <p className="uppercase tracking-[0.3px] text-[10px]" aria-live="polite">
              {results.length} result{results.length === 1 ? "" : "s"} for “{query}”
            </p>
            <div role="group" aria-label="Filter results by type" className="flex flex-wrap gap-1">
              {(["All", ...groups.map((g) => g.type)] as Tab[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  aria-pressed={tab === t}
                  className={`btn px-[16px] py-[10px] ${tab === t ? "btn-outline" : "border-[1.5px] border-transparent hover:text-accent"}`}
                >
                  {t === "All" ? "All" : groupLabel[t]}{" "}
                  <span className="text-muted">({t === "All" ? results.length : groups.find((g) => g.type === t)!.items.length})</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 space-y-16">
            {shown.map((g) => (
              <section key={g.type} aria-labelledby={`results-${g.type}`}>
                <h2 id={`results-${g.type}`} className="t-h4 mb-6">
                  {groupLabel[g.type]} <span className="text-muted">({g.items.length})</span>
                </h2>
                {g.type === "Product" || g.type === "Bike" ? (
                  <ProductResults items={g.items} />
                ) : (
                  <ResultList items={g.items} />
                )}
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Suggestions({ title, chip, onPick }: { title?: string; chip: string; onPick: (k: string) => void }) {
  return (
    <div className="mt-10">
      {title && <p className="eyebrow mb-4">{title}</p>}
      <div className="flex flex-wrap gap-2">
        {popularSearches.map((k) => (
          <button key={k} type="button" onClick={() => onPick(k)} className={chip}>
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductResults({ items }: { items: SearchResult[] }) {
  const products = items.map((r) => bySlug.get(r.href)).filter((p): p is ShopProduct => !!p);
  return (
    <ul className="grid grid-cols-1 border-t border-l border-neutral-200 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((p) => (
        <li key={p.id} className="border-r border-b border-neutral-200">
          <ShopProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}

function ResultList({ items }: { items: SearchResult[] }) {
  return (
    <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
      {items.map((r) => (
        <li key={`${r.type}-${r.href}`}>
          <Link href={r.href} className="group flex items-center gap-5 py-5 transition-colors duration-300 hover:bg-card md:px-3">
            {r.image ? (
              <span className="relative h-16 w-16 shrink-0 overflow-hidden bg-card md:h-20 md:w-28">
                <Image src={unsplash(r.image)} alt="" fill sizes="112px" className="object-cover" />
              </span>
            ) : (
              <span className="uppercase flex h-16 w-16 shrink-0 items-center justify-center border border-neutral-200 text-[9px] text-muted md:h-20 md:w-28">
                {r.type}
              </span>
            )}
            <span className="min-w-0 flex-1">
              <span className="uppercase block text-[13px] font-semibold transition-colors duration-300 group-hover:text-accent">{r.title}</span>
              <span className="uppercase mt-1 block text-[10px] text-muted">{r.subtitle}</span>
              {r.snippet && <span className="mt-2 line-clamp-2 block font-sans text-[14px] text-neutral-600">{r.snippet}</span>}
            </span>
            <ArrowRightIcon size={16} className="shrink-0 text-neutral-300 transition-colors duration-300 group-hover:text-accent" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
