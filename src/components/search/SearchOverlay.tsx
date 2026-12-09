"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { browseCategories, popularSearches, search, typeOrder, type SearchResult, type SearchType } from "@/lib/searchIndex";
import { unsplash } from "@/lib/format";
import { ArrowRightIcon, CloseIcon, SearchIcon } from "@/components/icons";

const PER_GROUP = 6;
const groupLabel: Record<SearchType, string> = {
  Product: "Products",
  Bike: "Bikes",
  Article: "Blog articles",
  Category: "Categories",
  Brand: "Brands",
  Page: "Pages",
};

// Bolds every query word inside a piece of text
function Highlight({ text, query }: { text: string; query: string }) {
  const words = query.trim().split(/\s+/).filter((w) => w.length > 1).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!words.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${words.join("|")})`, "gi"));
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <mark key={i} className="bg-transparent text-accent">
            {p}
          </mark>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

// Full-screen site search: type to see products, bikes, articles, categories, brands and pages
export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  // Group results by type, capped per group; flat list drives keyboard navigation
  const { groups, flat, total } = useMemo(() => {
    const all = search(query);
    const groups = typeOrder
      .map((type) => ({ type, items: all.filter((r) => r.type === type) }))
      .filter((g) => g.items.length)
      .map((g) => ({ ...g, shown: g.items.slice(0, PER_GROUP) }));
    return { groups, flat: groups.flatMap((g) => g.shown), total: all.length };
  }, [query]);

  // Focus the input, lock page scroll, close on Escape
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const go = (href: string) => {
    onClose();
    router.push(href);
  };

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!flat.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % flat.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + flat.length) % flat.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(flat[Math.min(active, flat.length - 1)].href);
    }
  };

  const chip =
    "uppercase rounded-[17px] border-[1.5px] border-neutral-300 px-4 py-2 text-[11px] font-medium transition-colors duration-300 hover:border-accent hover:text-accent";

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label="Search the site" className="fixed inset-0 z-[100] flex flex-col bg-white font-display text-black">
      {/* Search bar */}
      <div className="border-b border-neutral-200">
        <div className="container-x flex h-[88px] items-center gap-4 md:h-[110px]">
          <SearchIcon size={26} className="shrink-0 text-accent" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            type="search"
            placeholder="Search bikes, parts, articles…"
            aria-label="Search the site"
            role="combobox"
            aria-expanded={flat.length > 0}
            aria-controls="search-results"
            aria-activedescendant={flat.length ? `search-opt-${Math.min(active, flat.length - 1)}` : undefined}
            autoComplete="off"
            className="uppercase min-w-0 flex-1 bg-transparent text-[clamp(1.2rem,1rem+1.5vw,2.2rem)] font-medium placeholder:text-neutral-300 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border-[1.5px] border-accent transition-colors duration-300 hover:bg-accent hover:text-white">
            <CloseIcon size={20} />
          </button>
        </div>
      </div>

      {/* Results / suggestions */}
      <div className="flex-1 overflow-y-auto">
        <div className="container-x py-10">
          {!query.trim() ? (
            <div className="grid gap-10 md:grid-cols-2">
              <section>
                <p className="eyebrow">Popular searches</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {popularSearches.map((k) => (
                    <button key={k} type="button" onClick={() => setQuery(k)} className={chip}>
                      {k}
                    </button>
                  ))}
                </div>
              </section>
              <section>
                <p className="eyebrow">Shop by category</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {browseCategories.map((c) => (
                    <Link key={c} href={`/shop?category=${encodeURIComponent(c)}`} onClick={onClose} className={chip}>
                      {c}
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          ) : !total ? (
            <div className="py-10 text-center">
              <p className="t-h4">No results for “{query}”</p>
              <p className="mt-4 font-sans text-[14px] text-muted">Try a different word, or browse:</p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {popularSearches.slice(0, 6).map((k) => (
                  <button key={k} type="button" onClick={() => setQuery(k)} className={chip}>
                    {k}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="uppercase tracking-[0.3px] text-[10px] text-muted" aria-live="polite">
                  {total} result{total === 1 ? "" : "s"} for “{query}”
                </p>
                <Link
                  href={`/search?q=${encodeURIComponent(query.trim())}`}
                  onClick={onClose}
                  className="flex items-center gap-1.5 text-[10px] font-medium text-accent uppercase hover:underline"
                >
                  View all results <ArrowRightIcon size={12} />
                </Link>
              </div>
              <div id="search-results" role="listbox" aria-label="Search results" className="mt-6 space-y-10">
                {groups.map((g) => (
                  <section key={g.type} aria-label={groupLabel[g.type]}>
                    <div className="flex items-baseline justify-between border-b border-neutral-200 pb-3">
                      <h2 className="t-h5">
                        {groupLabel[g.type]} <span className="text-muted">({g.items.length})</span>
                      </h2>
                      {g.type === "Product" && g.items.length > PER_GROUP && (
                        <Link href="/shop" onClick={onClose} className="flex items-center gap-1 text-[10px] font-medium text-accent uppercase hover:underline">
                          Browse shop <ArrowRightIcon size={12} />
                        </Link>
                      )}
                    </div>
                    <ul className="divide-y divide-neutral-200">
                      {g.shown.map((r: SearchResult) => {
                        const i = flat.indexOf(r);
                        const isActive = i === Math.min(active, flat.length - 1);
                        return (
                          <li key={`${r.type}-${r.href}`} id={`search-opt-${i}`} role="option" aria-selected={isActive}>
                            <Link
                              href={r.href}
                              onClick={onClose}
                              onMouseEnter={() => setActive(i)}
                              className={`flex items-center gap-4 px-2 py-4 transition-colors duration-200 ${isActive ? "bg-card" : ""}`}
                            >
                              {r.image ? (
                                <span className="relative h-14 w-14 shrink-0 overflow-hidden border border-neutral-200 bg-card">
                                  <Image src={unsplash(r.image)} alt="" fill sizes="56px" className="object-cover" />
                                </span>
                              ) : (
                                <span className="uppercase flex h-14 w-14 shrink-0 items-center justify-center border border-neutral-200 text-[9px] text-muted">
                                  {r.type}
                                </span>
                              )}
                              <span className="min-w-0 flex-1">
                                <span className="uppercase block text-[13px] font-semibold">
                                  <Highlight text={r.title} query={query} />
                                </span>
                                <span className="uppercase mt-1 block text-[10px] text-muted">{r.subtitle}</span>
                                {r.snippet && r.type === "Article" && (
                                  <span className="mt-2 line-clamp-2 block font-sans text-[14px] text-neutral-600">
                                    <Highlight text={r.snippet} query={query} />
                                  </span>
                                )}
                              </span>
                              <ArrowRightIcon size={16} className={`shrink-0 transition-colors ${isActive ? "text-accent" : "text-neutral-300"}`} />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <p className="uppercase text-[10px] text-muted">↑ ↓ to move · Enter to open · Esc to close</p>
                <Link href={`/search?q=${encodeURIComponent(query.trim())}`} onClick={onClose} className="btn btn-outline">
                  View all {total} results <ArrowRightIcon size={14} />
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
