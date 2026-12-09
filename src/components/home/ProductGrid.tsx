import type { Product } from "@/data/home";
import ProductCard from "./ProductCard";

// 4 → 2 → 1 column grid with thin 1px dividers between cards
export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-1 border-t border-l border-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((p) => (
        <div key={p.id} className="border-r border-b border-neutral-200">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  );
}
