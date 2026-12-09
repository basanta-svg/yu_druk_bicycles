"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { productSlug, type ShopProduct } from "@/data/shop";
import { quickAddFromShop } from "@/data/quickAdd";
import { formatPrice, unsplash } from "@/lib/format";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import QuickAddButton from "@/components/QuickAddButton";
import StockStatus from "@/components/StockStatus";

// Shop grid card: hover swaps to the second image, ‹ › arrows browse, badge, swatches,
// price (sale / range), a "+" Add to cart button and a "→" view-product link that opens the colour / size popup (hidden when sold out).
export default function ShopProductCard({ product }: { product: ShopProduct }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const soldOut = product.badge === "Sold";
  const hasOptions = product.priceMax !== undefined;
  const href = `/shop/${productSlug(product)}`;

  // On hover show the other image, unless the user has browsed with the arrows
  const shown = hovered && index === 0 ? 1 : index;

  const arrowBtn =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 md:h-8 md:w-8 items-center justify-center bg-white/90 text-black transition-all duration-300 hover:bg-accent hover:text-white md:opacity-0 md:group-hover:opacity-100";

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex h-full min-h-[460px] flex-col bg-white p-5 transition-all duration-300 hover:z-10 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)]"
    >
      {/* Images */}
      <div className="relative h-[260px] overflow-hidden bg-card">
        {product.images.map((img, i) => (
          <Image
            key={img + i}
            src={unsplash(img)}
            alt={i === shown ? product.name : ""}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            className={`object-cover transition-all duration-500 group-hover:scale-105 ${i === shown ? "opacity-100" : "opacity-0"} ${
              soldOut ? "grayscale-[60%]" : ""
            }`}
          />
        ))}

        {/* Whole image links to the product page (buttons sit above it) */}
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-[1]" />

        {product.badge && (
          <span className="uppercase absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-medium shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {soldOut ? "Sold out" : product.badge}
          </span>
        )}

        <button type="button" aria-label="Previous image" onClick={() => setIndex(shown === 0 ? 1 : 0)} className={`${arrowBtn} left-2`}>
          <ChevronLeftIcon size={16} />
        </button>
        <button type="button" aria-label="Next image" onClick={() => setIndex(shown === 0 ? 1 : 0)} className={`${arrowBtn} right-2`}>
          <ChevronRightIcon size={16} />
        </button>
      </div>

      {/* Text + action, pinned to the bottom */}
      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <div className="min-w-0">
          <p className="eyebrow">{product.brand}</p>
          <h3 className="mt-1.5 text-[13px] leading-snug font-semibold uppercase">
            <Link href={href} className="transition-colors duration-300 hover:text-accent">
              {product.name}
            </Link>
          </h3>
          <p className="uppercase mt-1 text-[10px] text-muted">{product.category}</p>
          <StockStatus inStock={!soldOut} className="mt-2.5" />
          <p className="mt-2 text-[15px] font-semibold">
            {product.salePrice !== undefined ? (
              <>
                {formatPrice(product.salePrice)}
                <span className="ml-2 text-[14px] font-normal text-muted line-through">{formatPrice(product.price)}</span>
              </>
            ) : hasOptions ? (
              `${formatPrice(product.price)} – ${formatPrice(product.priceMax!)}`
            ) : (
              formatPrice(product.price)
            )}
          </p>
        </div>

        <div className="flex shrink-0 gap-1.5">
          {!soldOut && <QuickAddButton item={quickAddFromShop(product)} className="flex h-9 w-9 shrink-0 sm:h-[30px] sm:w-[30px] items-center justify-center border-[1.5px] border-accent transition-colors duration-300 hover:bg-accent hover:text-white" />}
          <Link
            href={href}
            aria-label={soldOut ? `${product.name} is sold out — view details` : `View ${product.name}`}
            title="View product"
            className="flex h-9 w-9 shrink-0 sm:h-[30px] sm:w-[30px] items-center justify-center border-[1.5px] border-accent transition-colors duration-300 hover:bg-accent hover:text-white"
          >
            <ArrowRightIcon size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
