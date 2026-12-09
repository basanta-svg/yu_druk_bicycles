"use client";

import { useMemo, useState } from "react";
import { PRODUCTS_PER_PAGE, type ShopColor, type ShopSize, type SortOption } from "@/data/shop";
import { shopItems, shopPriceMax, type ShopItem } from "@/data/catalogue";

export type PriceRange = [number, number];

export type ShopFilters = {
  category: string | null; // a category name, "Featured", or null for all
  colors: ShopColor[];
  sizes: ShopSize[];
  price: PriceRange; // applied range (changes when "Filter" is pressed)
  onSale: boolean; // deals only
  inStock: boolean; // hide sold-out items
};

const emptyFilters: ShopFilters = {
  category: null,
  colors: [],
  sizes: [],
  price: [0, shopPriceMax],
  onSale: false,
  inStock: false,
};

// Toggles a value in or out of a list
const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

function matches(p: ShopItem, f: ShopFilters) {
  if (f.category === "Featured" ? !p.featured : f.category && p.category !== f.category) return false;
  if (f.onSale && !p.onSale) return false;
  if (f.inStock && !p.inStock) return false;
  if (f.colors.length && !p.colors.some((c) => f.colors.includes(c))) return false;
  if (f.sizes.length && !p.sizes.some((s) => f.sizes.includes(s))) return false;
  // Keep the item if any part of its price (or range) falls inside the selected range
  const low = p.price;
  const high = p.priceMax ?? low;
  return high >= f.price[0] && low <= f.price[1];
}

export function sortProducts(list: ShopItem[], sort: SortOption) {
  const sorted = [...list];
  switch (sort) {
    case "popularity":
      return sorted.sort((a, b) => b.popularity - a.popularity);
    case "discount":
      return sorted.sort((a, b) => b.discount - a.discount);
    case "latest":
      return sorted.sort((a, b) => b.order - a.order);
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    default:
      return sorted;
  }
}

// All Shop page state: filters, sorting and pagination, plus the derived product list.
export function useShopFilters(initial: Partial<ShopFilters> = {}, initialSort: SortOption = "default") {
  const [filters, setFilters] = useState<ShopFilters>({ ...emptyFilters, ...initial });
  const [draftPrice, setDraftPrice] = useState<PriceRange>(emptyFilters.price); // slider value before "Filter"
  const [sort, setSort] = useState<SortOption>(initialSort);
  const [page, setPage] = useState(1);

  const results = useMemo(
    () => sortProducts(shopItems.filter((p) => matches(p, filters)), sort),
    [filters, sort],
  );

  const pageCount = Math.max(1, Math.ceil(results.length / PRODUCTS_PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const pageItems = results.slice(start, start + PRODUCTS_PER_PAGE);

  // Any filter change sends the user back to page 1
  const update = (patch: Partial<ShopFilters>) => {
    setFilters((f) => ({ ...f, ...patch }));
    setPage(1);
  };

  return {
    filters,
    draftPrice,
    sort,
    results,
    pageItems,
    currentPage,
    pageCount,
    rangeStart: results.length ? start + 1 : 0,
    rangeEnd: start + pageItems.length,
    setPage,
    setSort: (s: SortOption) => {
      setSort(s);
      setPage(1);
    },
    setCategory: (c: string) => update({ category: filters.category === c ? null : c }),
    toggleColor: (c: ShopColor) => update({ colors: toggle(filters.colors, c) }),
    toggleSize: (s: ShopSize) => update({ sizes: toggle(filters.sizes, s) }),
    toggleOnSale: () => update({ onSale: !filters.onSale }),
    toggleInStock: () => update({ inStock: !filters.inStock }),
    clearPrice: () => {
      setDraftPrice(emptyFilters.price);
      update({ price: emptyFilters.price });
    },
    setDraftPrice,
    applyPrice: () => update({ price: draftPrice }),
    reset: () => {
      setFilters(emptyFilters);
      setDraftPrice(emptyFilters.price);
      setPage(1);
    },
  };
}

export type ShopState = ReturnType<typeof useShopFilters>;
