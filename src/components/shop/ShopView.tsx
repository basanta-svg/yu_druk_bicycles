"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon } from "@/components/icons";
import type { SortOption } from "@/data/shop";
import { shopPriceMax } from "@/data/catalogue";
import { formatPrice } from "@/lib/format";
import SortMenu from "@/components/SortMenu";
import FilterSidebar from "./FilterSidebar";
import Pagination from "./Pagination";
import ShopProductCard from "./ShopProductCard";
import BikeCard from "@/components/bikes/BikeCard";
import { useShopFilters, type ShopFilters, type ShopState } from "./useShopFilters";

// Removable chips for every active filter, plus "Clear all"
function ActiveFilters({ shop }: { shop: ShopState }) {
  const f = shop.filters;
  const chips: { label: string; onRemove: () => void }[] = [
    ...(f.onSale ? [{ label: "On sale", onRemove: shop.toggleOnSale }] : []),
    ...(f.inStock ? [{ label: "In stock", onRemove: shop.toggleInStock }] : []),
    ...(f.category ? [{ label: f.category, onRemove: () => shop.setCategory(f.category!) }] : []),
    ...f.colors.map((c) => ({ label: c, onRemove: () => shop.toggleColor(c) })),
    ...f.sizes.map((s) => ({ label: `Size ${s}`, onRemove: () => shop.toggleSize(s) })),
    ...(f.price[0] > 0 || f.price[1] < shopPriceMax
      ? [{ label: `${formatPrice(f.price[0])} – ${formatPrice(f.price[1])}`, onRemove: shop.clearPrice }]
      : []),
  ];
  if (!chips.length) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2" aria-label="Active filters">
      {chips.map((c) => (
        <button
          key={c.label}
          type="button"
          onClick={c.onRemove}
          aria-label={`Remove filter: ${c.label}`}
          className="flex h-[34px] items-center gap-2 rounded-[17px] border-[1.5px] border-accent px-3 text-[10px] font-medium uppercase transition-colors duration-300 hover:bg-accent hover:text-white"
        >
          {c.label}
          <CloseIcon size={12} />
        </button>
      ))}
      <button type="button" onClick={shop.reset} className="ml-1 text-[10px] font-medium text-muted uppercase underline-offset-4 transition-colors duration-300 hover:text-accent hover:underline">
        Clear all
      </button>
    </div>
  );
}

// Toolbar + filter sidebar (drawer below lg) + product grid (Trek bike cards + shop cards) + pagination
export default function ShopView({ initial, initialSort }: { initial?: Partial<ShopFilters>; initialSort?: SortOption }) {
  const shop = useShopFilters(initial, initialSort);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  // Lock page scroll while the filter drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const goToPage = (p: number) => {
    shop.setPage(p);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={topRef} className="scroll-mt-24">
      {/* Toolbar: result count left, filters button (small screens) + sorting right */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="uppercase tracking-[0.3px] text-[10px]" aria-live="polite">
          Showing {shop.rangeStart}–{shop.rangeEnd} of {shop.results.length} results
        </p>
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="filter-drawer"
            className="btn btn-outline h-11 px-5 lg:hidden"
          >
            Filters
          </button>
          <SortMenu value={shop.sort} onChange={shop.setSort} />
        </div>
      </div>
      <ActiveFilters shop={shop} />

      <div className="mt-8 flex gap-[30px]">
        {/* Sidebar (desktop) */}
        <aside aria-label="Product filters" className="hidden w-[260px] shrink-0 lg:block">
          <FilterSidebar shop={shop} />
        </aside>

        {/* Grid */}
        <div className="min-w-0 flex-1">
          {shop.pageItems.length ? (
            <ul className="grid grid-cols-1 border-t border-l border-neutral-200 min-[480px]:grid-cols-2 lg:grid-cols-3">
              {shop.pageItems.map((item) => (
                <li key={item.key} className="border-r border-b border-neutral-200">
                  {item.kind === "bike" ? <BikeCard bike={item.bike} /> : <ShopProductCard product={item.product} />}
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-start gap-5 border border-neutral-200 p-10">
              <p className="t-h5">No products match these filters.</p>
              <button type="button" onClick={shop.reset} className="btn btn-primary">
                Reset filters
              </button>
            </div>
          )}
          <Pagination current={shop.currentPage} total={shop.pageCount} onChange={goToPage} />
        </div>
      </div>

      {/* Off-canvas filter drawer (below lg) */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 lg:hidden ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="filter-drawer"
        aria-label="Product filters"
        inert={!drawerOpen}
        className={`fixed inset-y-0 left-0 z-[70] flex w-[86%] max-w-[340px] flex-col bg-white transition-transform duration-300 lg:hidden ${
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
          <span className="uppercase text-[13px] font-semibold">Filters</span>
          <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close filters" className="hover:text-accent">
            <CloseIcon size={22} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6">
          <FilterSidebar shop={shop} />
        </div>
        <div className="border-t border-neutral-200 p-5">
          <button type="button" onClick={() => setDrawerOpen(false)} className="btn btn-primary w-full">
            Show {shop.results.length} results
          </button>
        </div>
      </aside>
    </div>
  );
}
