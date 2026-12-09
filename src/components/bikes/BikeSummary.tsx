"use client";

import Link from "next/link";
import { useState } from "react";
import { bikeCategoryList, type Bike } from "@/data/bikes";
import { formatPrice } from "@/lib/format";
import { useShop } from "@/components/home/ShopContext";
import { BagIcon } from "@/components/icons";
import QtyStepper from "@/components/QtyStepper";
import WhatsAppButton from "@/components/WhatsAppButton";
import SharePopover from "@/components/product/SharePopover";
import StockStatus from "@/components/StockStatus";
import ColorDot from "./ColorDot";

const optionClass = (selected: boolean) =>
  `uppercase flex h-9 min-w-11 items-center justify-center border-[1.5px] px-3 text-[11px] font-medium transition-colors duration-300 ${
    selected ? "border-accent bg-accent text-white" : "border-neutral-300 hover:border-accent"
  }`;

// Right-hand column of a Trek bike page, laid out like the shop's ProductSummary:
// name, price, stock, overview, colour swatches + size, qty / Add to cart / WhatsApp, share, meta
export default function BikeSummary({ bike }: { bike: Bike }) {
  const { addToCart } = useShop();
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(bike.colors?.[0]?.name);
  const [size, setSize] = useState(bike.sizes?.[0]);

  const category = bikeCategoryList.find((c) => c.name === bike.category)!;
  const href = `/bikes/${bike.slug}`;
  const priceLabel = formatPrice(bike.price.nu);
  const soldOut = !bike.inStock;

  const onAdd = (e: React.MouseEvent<HTMLButtonElement>) =>
    addToCart({ id: `trek-${bike.id}`, name: `Trek ${bike.name}`, image: bike.images[0].src, price: bike.price.nu, href }, qty, { color, size }, e.currentTarget);

  return (
    <div className="font-display">
      <h1 className="t-h3">{bike.name}</h1>

      {/* Price */}
      <p className="mt-5 text-[20px] font-semibold">{priceLabel}</p>

      <StockStatus inStock={!soldOut} temporary className="mt-4 text-[14px]" />

      <p className="mt-6 max-w-[560px] font-sans text-[14px] leading-6 text-neutral-600">{bike.overview}</p>

      {/* Options */}
      <div className="mt-8 space-y-5">
        {bike.colors && (
          <fieldset>
            <legend className="uppercase text-[10px]">
              Color: <span className="text-muted">{color}</span>
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {bike.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColor(c.name)}
                  aria-pressed={c.name === color}
                  aria-label={c.name}
                  title={c.name}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] transition-colors duration-300 ${
                    c.name === color ? "border-accent" : "border-transparent hover:border-neutral-400"
                  }`}
                >
                  <ColorDot color={c} className="h-6 w-6" />
                </button>
              ))}
            </div>
          </fieldset>
        )}
        {bike.sizes && (
          <fieldset>
            <legend className="uppercase text-[10px]">
              Size: <span className="text-muted">{size}</span>
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {bike.sizes.map((s) => (
                <button key={s} type="button" onClick={() => setSize(s)} aria-pressed={s === size} className={optionClass(s === size)}>
                  {s}
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      {/* Purchase row */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <QtyStepper value={qty} onChange={setQty} label={`Quantity for ${bike.name}`} />
        <button type="button" onClick={onAdd} disabled={soldOut} className="btn btn-outline h-[50px] disabled:pointer-events-none disabled:opacity-40">
          {soldOut ? "Sold out" : "Add to cart"} <BagIcon size={16} />
        </button>
        <WhatsAppButton
          name={`Trek ${bike.name}`}
          isBicycle
          quantity={qty}
          color={color}
          size={size}
          price={qty > 1 ? `${priceLabel} each` : priceLabel}
          path={href}
          label={soldOut ? "Ask about restock" : undefined}
          className="btn btn-primary h-[50px]"
        />
      </div>

      <SharePopover name={`Trek ${bike.name}`} />

      {/* Meta */}
      <dl className="uppercase mt-8 space-y-2 border-t border-neutral-200 pt-6 text-[10px]">
        <div className="flex gap-2">
          <dt>Trek model:</dt>
          <dd className="text-muted">{bike.modelNumber}</dd>
        </div>
        <div className="flex gap-2">
          <dt>Availability:</dt>
          <dd className={`font-semibold ${soldOut ? "text-red-600" : "text-green-700"}`}>{soldOut ? "Temporarily out of stock" : "In stock"}</dd>
        </div>
        <div className="flex gap-2">
          <dt>Category:</dt>
          <dd>
            <Link href={`/bikes?type=${category.slug}`} className="text-muted transition-colors duration-300 hover:text-accent">
              {category.label}
            </Link>
          </dd>
        </div>
        <div className="flex gap-2">
          <dt>Brand:</dt>
          <dd className="text-muted">Trek</dd>
        </div>
        <div className="flex gap-2">
          <dt>Specs source:</dt>
          <dd>
            <a href={bike.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors duration-300 hover:text-accent">
              trekbikes.com
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );
}
