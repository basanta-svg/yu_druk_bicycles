import type { Metadata } from "next";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import UtilityBar from "@/components/about/UtilityBar";
import Breadcrumb from "@/components/Breadcrumb";
import ShopView from "@/components/shop/ShopView";
import { filterCategories } from "@/data/catalogue";

export const metadata: Metadata = {
  title: "Shop",
  description: "Trek bikes, parts, helmets and riding gear from YuDruk Bicycle (Trek Bhutan). Filter by category, colour, size and price.",
};

// Shop: list with sidebar filters. ?category= (used by product pages) pre-selects a category;
// ?deals=1 (homepage "View All Deals") shows sale items sorted by biggest discount.
export default async function ShopPage(props: PageProps<"/shop">) {
  const params = await props.searchParams;
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const category = first(params.category);
  const deals = first(params.deals) === "1";

  const initial = {
    category: category && filterCategories.includes(category) ? category : null,
    onSale: deals,
  };

  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="Shop" />
        <main className="container-x pt-8 pb-[clamp(64px,8vw,110px)]">
          {/* Breadcrumb, then ~60px of space (no hero on this page) */}
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
          <h1 className="sr-only">{deals ? "Deals" : "Shop"}</h1>
          <div className="mt-[60px]">
            {/* key remounts the view when the URL filters change */}
            <ShopView key={`${initial.category}-${deals}`} initial={initial} initialSort={deals ? "discount" : "default"} />
          </div>
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
