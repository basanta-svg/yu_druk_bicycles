"use client";

import Link from "next/link";
import { useState } from "react";
import { exploreProducts, productFilters, type ProductFilter } from "@/data/home";
import ProductGrid from "./ProductGrid";
import Reveal from "./Reveal";

// "Simply Explore" section: heading, filter tabs and product grid
export default function ExploreProducts() {
  const [filter, setFilter] = useState<ProductFilter>("All");
  const products =
    filter === "All"
      ? exploreProducts
      : exploreProducts.filter((p) => (filter === "Bikes" ? p.isBike : p.category === filter));

  return (
    <section id="shop" className="section-y scroll-mt-20 bg-white">
      <div className="container-x">
        <Reveal className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3">Featured products</p>
            <h2 className="t-h2">Simply Explore</h2>
          </div>

          {/* Filter tabs */}
          <div role="tablist" aria-label="Filter products" className="flex flex-wrap gap-1">
            {productFilters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`btn px-[18px] py-[11px] ${
                  filter === f ? "btn-outline" : "border-[1.5px] border-transparent hover:text-accent"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <ProductGrid products={products} />
        </Reveal>

        <Reveal className="mt-12 flex justify-center">
          <Link href="/shop" className="btn btn-outline">
            View All Products
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
