"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/home";
import { formatPrice, unsplash } from "@/lib/format";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import QuickAddButton from "@/components/QuickAddButton";
import StockStatus from "@/components/StockStatus";

// Product card with a small image carousel, a "+" Add to cart button and a "→" view-product link (colour / size popup).
// The image and name open the product page.
export default function ProductCard({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const total = product.images.length;
  const hasRange = product.priceMax !== undefined;

  const step = (dir: 1 | -1) => setIndex((i) => (i + dir + total) % total);

  const arrowBtn =
    "absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 md:h-8 md:w-8 items-center justify-center bg-white/90 text-black transition-all duration-300 hover:bg-accent hover:text-white md:opacity-0 md:group-hover:opacity-100";

  return (
    <article className="group relative flex flex-col bg-white p-5">
      {/* Image carousel */}
      <div className="relative aspect-square overflow-hidden bg-card">
        {product.images.map((img, i) => (
          <Image
            key={img}
            src={unsplash(img)}
            alt={i === index ? product.name : ""}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className={`object-cover transition-all duration-500 group-hover:scale-105 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Whole image links to the product page (badge + arrows sit above it) */}
        <Link href={product.href} tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-[1]" />

        {/* Badge */}
        {product.badge && (
          <span className="uppercase absolute top-3 left-3 z-10 rounded-full bg-accent px-2.5 py-1 text-[10px] font-medium text-white">
            {product.badge === "New" ? "• New" : "Sale"}
          </span>
        )}

        {/* Carousel arrows */}
        {total > 1 && (
          <>
            <button type="button" aria-label="Previous image" onClick={() => step(-1)} className={`${arrowBtn} left-2`}>
              <ChevronLeftIcon size={16} />
            </button>
            <button type="button" aria-label="Next image" onClick={() => step(1)} className={`${arrowBtn} right-2`}>
              <ChevronRightIcon size={16} />
            </button>
          </>
        )}
      </div>

      {/* Details */}
      <p className="eyebrow mt-4">{product.brand}</p>
      <h3 className="mt-1 text-[12px] leading-snug font-semibold uppercase">
        <Link href={product.href} className="transition-colors duration-300 hover:text-accent">
          {product.name}
        </Link>
      </h3>
      <p className="uppercase mt-1 text-[11px] text-muted">{product.category}</p>
      <StockStatus inStock={product.inStock} className="mt-2.5" />

      <div className="mt-4 flex items-end justify-between gap-3">
        <p className="text-[14px] font-semibold">
          {hasRange ? `${formatPrice(product.price)} – ${formatPrice(product.priceMax!)}` : formatPrice(product.price)}
          {product.oldPrice && (
            <span className="ml-2 text-[14px] font-normal text-muted line-through">{formatPrice(product.oldPrice)}</span>
          )}
        </p>
        <div className="flex shrink-0 gap-1.5">
          {product.inStock && <QuickAddButton item={product.quickAdd} className="flex h-9 w-9 shrink-0 items-center justify-center border-[1.5px] border-black transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white" />}
          <Link
            href={product.href}
            aria-label={product.inStock ? `View ${product.name}` : `${product.name} is sold out — view details`}
            title="View product"
            className="flex h-9 w-9 shrink-0 items-center justify-center border-[1.5px] border-black transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
          >
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
