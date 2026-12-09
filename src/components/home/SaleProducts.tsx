import Link from "next/link";
import { SALE_ENDS_AT, saleProducts } from "@/data/home";
import ProductGrid from "./ProductGrid";
import Reveal from "./Reveal";
import SaleCountdown from "./SaleCountdown";

// Row of discounted products with a countdown to when the deals close
export default function SaleProducts() {
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <Reveal className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between md:mb-12">
          <div>
            <p className="eyebrow mb-3">Limited time</p>
            <h2 className="t-h2">On Sale</h2>
            <div className="mt-6">
              <SaleCountdown endsAt={SALE_ENDS_AT} />
            </div>
          </div>
          <Link href="/shop?deals=1" className="btn btn-outline self-start sm:self-auto">
            View All Deals
          </Link>
        </Reveal>
        <Reveal>
          <ProductGrid products={saleProducts} />
        </Reveal>
      </div>
    </section>
  );
}
