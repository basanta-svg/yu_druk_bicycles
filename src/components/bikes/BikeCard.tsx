"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { bikeCategoryList, type Bike } from "@/data/bikes";
import { formatPrice } from "@/lib/format";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import StockStatus from "@/components/StockStatus";
import QuickAddButton from "@/components/QuickAddButton";
import { quickAddFromBike } from "@/data/quickAdd";

const categoryLabel = Object.fromEntries(bikeCategoryList.map((c) => [c.name, c.label])) as Record<string, string>;

// Trek bike card, styled like the shop card (ShopProductCard): hover swaps to the second photo, ‹ › arrows browse,
// stock status, price in Nu., a "+" Add to cart button and a "→" view-bike link that opens the colour / size popup (hidden when sold out).
export default function BikeCard({ bike }: { bike: Bike }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const href = `/bikes/${bike.slug}`;
  const count = bike.images.length;
  const soldOut = !bike.inStock;

  // On hover show the second photo, unless the user has browsed with the arrows
  const shown = hovered && index === 0 && count > 1 ? 1 : index;
  const step = (dir: 1 | -1) => setIndex((shown + dir + count) % count);

  const arrowBtn =
    "absolute top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center bg-white/90 text-black transition-all duration-300 hover:bg-accent hover:text-white md:opacity-0 md:group-hover:opacity-100";

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex h-full min-h-[460px] flex-col bg-white p-5 transition-all duration-300 hover:z-10 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)]"
    >
      {/* Photos */}
      <div className="relative h-[260px] overflow-hidden bg-card">
        {bike.images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt={i === shown ? `Trek ${bike.name}` : ""}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            className={`object-cover transition-all duration-500 group-hover:scale-105 ${i === shown ? "opacity-100" : "opacity-0"} ${soldOut ? "grayscale-[60%]" : ""}`}
          />
        ))}

        {/* Whole photo links to the bike page (arrows sit above it) */}
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-[1]" />

        {soldOut && (
          <span className="uppercase absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-medium shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Sold out
          </span>
        )}

        {count > 1 && (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={`${arrowBtn} left-2`}>
              <ChevronLeftIcon size={16} />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => step(1)} className={`${arrowBtn} right-2`}>
              <ChevronRightIcon size={16} />
            </button>
          </>
        )}
      </div>

      {/* Text + action, pinned to the bottom */}
      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <div className="min-w-0">
          <p className="eyebrow">Trek</p>
          <h3 className="mt-1.5 text-[13px] leading-snug font-semibold uppercase">
            <Link href={href} className="transition-colors duration-300 hover:text-accent">
              {bike.name}
            </Link>
          </h3>
          <p className="uppercase mt-1 text-[10px] text-muted">{categoryLabel[bike.category]}</p>
          <StockStatus inStock={!soldOut} className="mt-2.5" />
          <p className="mt-2 text-[15px] font-semibold">{formatPrice(bike.price.nu)}</p>
        </div>

        <div className="flex shrink-0 gap-1.5">
          {!soldOut && <QuickAddButton item={quickAddFromBike(bike)} className="flex h-9 w-9 shrink-0 items-center justify-center border-[1.5px] border-accent transition-colors duration-300 hover:bg-accent hover:text-white sm:h-[30px] sm:w-[30px]" />}
          <Link
            href={href}
            aria-label={soldOut ? `${bike.name} is sold out — view details` : `View ${bike.name}`}
            title="View product"
            className="flex h-9 w-9 shrink-0 items-center justify-center border-[1.5px] border-accent transition-colors duration-300 hover:bg-accent hover:text-white sm:h-[30px] sm:w-[30px]"
          >
            <ArrowRightIcon size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
