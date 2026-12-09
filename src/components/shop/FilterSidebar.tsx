"use client";

import { useId, useState } from "react";
import { shopColors, shopSizes, type ShopColor } from "@/data/shop";
import { filterCategories, shopItems, shopPriceMax } from "@/data/catalogue";
import { formatPrice } from "@/lib/format";
import { ChevronRightIcon } from "@/components/icons";
import type { ShopState } from "./useShopFilters";

// Collapsible filter group: H5 title + chevron (› closed, ⌄ open), divided by thin lines
function FilterGroup({ title, defaultOpen = false, children }: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId(); // unique even though the sidebar also renders inside the mobile drawer
  return (
    <div className="border-b border-neutral-200 py-5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className="uppercase flex w-full items-center justify-between text-[13px] font-semibold transition-colors duration-300 hover:text-accent"
      >
        {title}
        <ChevronRightIcon size={16} className={`transition-transform duration-300 ${open ? "rotate-90" : ""}`} />
      </button>
      <div id={id} hidden={!open} className="pt-4">
        {children}
      </div>
    </div>
  );
}

// Two range inputs on one thin track; values are kept at least one step apart
function PriceSlider({ value, onChange }: { value: [number, number]; onChange: (v: [number, number]) => void }) {
  const step = 500;
  const [min, max] = value;
  const pct = (n: number) => (n / shopPriceMax) * 100;

  return (
    <div>
      <div className="dual-range relative h-4">
        {/* Grey full track + black selected part */}
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-neutral-300" />
        <div className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-black" style={{ left: `${pct(min)}%`, right: `${100 - pct(max)}%` }} />
        <input
          type="range"
          min={0}
          max={shopPriceMax}
          step={step}
          value={min}
          aria-label="Minimum price"
          onChange={(e) => onChange([Math.min(Number(e.target.value), max - step), max])}
        />
        <input
          type="range"
          min={0}
          max={shopPriceMax}
          step={step}
          value={max}
          aria-label="Maximum price"
          onChange={(e) => onChange([min, Math.max(Number(e.target.value), min + step)])}
        />
      </div>
      <p className="uppercase mt-4 flex justify-between text-[11px]">
        <span>{formatPrice(min)}</span>
        <span>{formatPrice(max)}</span>
      </p>
    </div>
  );
}

const saleCount = shopItems.filter((i) => i.onSale).length;
const inStockCount = shopItems.filter((i) => i.inStock).length;

// All shop filters; rendered in the desktop sidebar and inside the mobile drawer
export default function FilterSidebar({ shop }: { shop: ShopState }) {
  const { filters } = shop;

  return (
    <div className="font-display">
      <FilterGroup title="Availability" defaultOpen>
        <ul className="space-y-3">
          {[
            { label: "On sale", count: saleCount, checked: filters.onSale, onChange: shop.toggleOnSale },
            { label: "In stock", count: inStockCount, checked: filters.inStock, onChange: shop.toggleInStock },
          ].map((o) => (
            <li key={o.label}>
              <label className="uppercase flex cursor-pointer items-center gap-3 text-[11px] transition-colors duration-300 hover:text-accent">
                <input type="checkbox" checked={o.checked} onChange={o.onChange} className="h-4 w-4 accent-accent" />
                {o.label}
                <span className="text-muted">({o.count})</span>
              </label>
            </li>
          ))}
        </ul>
      </FilterGroup>

      <FilterGroup title="Category" defaultOpen>
        <ul>
          {filterCategories.map((cat) => {
            const active = filters.category === cat;
            return (
              <li key={cat}>
                <button
                  type="button"
                  onClick={() => shop.setCategory(cat)}
                  aria-pressed={active}
                  className={`uppercase -ml-3 flex h-[34px] items-center rounded-[17px] border-[1.5px] px-3 text-[11px] transition-colors duration-300 hover:border-accent ${
                    active ? "border-accent" : "border-transparent"
                  }`}
                >
                  {cat}
                </button>
              </li>
            );
          })}
        </ul>
      </FilterGroup>

      <FilterGroup title="Color">
        <ul className="flex flex-wrap gap-3">
          {(Object.keys(shopColors) as ShopColor[]).map((color) => {
            const active = filters.colors.includes(color);
            return (
              <li key={color}>
                <button
                  type="button"
                  onClick={() => shop.toggleColor(color)}
                  aria-pressed={active}
                  aria-label={color}
                  title={color}
                  className={`flex h-7 w-7 items-center justify-center rounded-full border-[1.5px] transition-colors duration-300 ${
                    active ? "border-accent" : "border-transparent hover:border-neutral-400"
                  }`}
                >
                  <span className="h-5 w-5 rounded-full border border-black/15" style={{ backgroundColor: shopColors[color] }} />
                </button>
              </li>
            );
          })}
        </ul>
      </FilterGroup>

      <FilterGroup title="Size">
        <ul className="flex flex-wrap gap-2">
          {shopSizes.map((size) => {
            const active = filters.sizes.includes(size);
            return (
              <li key={size}>
                <button
                  type="button"
                  onClick={() => shop.toggleSize(size)}
                  aria-pressed={active}
                  className={`flex h-9 w-11 items-center justify-center border-[1.5px] text-[14px] font-medium transition-colors duration-300 ${
                    active ? "border-accent bg-accent text-white" : "border-neutral-300 hover:border-accent"
                  }`}
                >
                  {size}
                </button>
              </li>
            );
          })}
        </ul>
      </FilterGroup>

      <FilterGroup title="Price" defaultOpen>
        <PriceSlider value={shop.draftPrice} onChange={shop.setDraftPrice} />
        <div className="mt-6 flex gap-2">
          <button type="button" onClick={shop.applyPrice} className="btn btn-outline flex-1 px-4">
            Filter
          </button>
          <button type="button" onClick={shop.reset} className="btn btn-primary flex-1 px-4">
            Reset
          </button>
        </div>
      </FilterGroup>
    </div>
  );
}
