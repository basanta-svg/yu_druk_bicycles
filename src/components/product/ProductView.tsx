"use client";

import { useState } from "react";
import type { ProductDetail } from "@/data/productDetail";
import ProductGallery from "./ProductGallery";
import ProductSummary from "./ProductSummary";
import ProductTabs, { type TabId } from "./ProductTabs";

// Hero (gallery + summary) and the description / information tabs
export default function ProductView({ product }: { product: ProductDetail }) {
  const [tab, setTab] = useState<TabId>("description");

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />
        <ProductSummary product={product} />
      </div>
      <div className="mt-[clamp(64px,8vw,100px)]">
        <ProductTabs product={product} active={tab} onChange={setTab} />
      </div>
    </>
  );
}
