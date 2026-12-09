"use client";

import { useRef, type ReactNode } from "react";
import type { ShopProduct } from "@/data/shop";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import ShopProductCard from "@/components/shop/ShopProductCard";

export default function RelatedProducts({ products }: { products: ShopProduct[] }) {
  return (
    <RelatedRow title="Related products">
      {products.map((p) => (
        <ShopProductCard key={p.id} product={p} />
      ))}
    </RelatedRow>
  );
}

// 4 cards joined by borders; 2 columns on tablet; a swipe slider with arrows on phones (also used for Trek bikes)
export function RelatedRow({ title, children }: { title: string; children: ReactNode[] }) {
  const trackRef = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (track) track.scrollBy({ left: dir * track.clientWidth * 0.85, behavior: "smooth" });
  };

  const arrow =
    "flex h-11 w-[60px] items-center justify-center rounded-[14px] border-[1.5px] border-accent transition-colors duration-300 hover:bg-accent hover:text-white";

  return (
    <section aria-labelledby="related-heading" className="font-display">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="related-heading" className="t-h2">
          {title}
        </h2>
        <div className="flex gap-2 sm:hidden">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous products" className={arrow}>
            <ArrowLeftIcon size={18} />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next products" className={arrow}>
            <ArrowRightIcon size={18} />
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        className="mt-10 flex snap-x snap-mandatory overflow-x-auto border-t border-l border-neutral-200 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4"
      >
        {children.map((card, i) => (
          <li key={i} className="w-[85%] shrink-0 snap-start border-r border-b border-neutral-200 sm:w-auto">
            {card}
          </li>
        ))}
      </ul>
    </section>
  );
}
