import type { Metadata } from "next";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import UtilityBar from "@/components/about/UtilityBar";
import Breadcrumb from "@/components/Breadcrumb";
import CartView from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Cart",
  robots: { index: false },
};

// Cart: items saved in the browser; enquiries go to the shop on WhatsApp (no checkout)
export default function CartPage() {
  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="" />
        <main className="container-x pt-8 pb-[clamp(64px,8vw,110px)]">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
          <div className="mt-[60px]">
            <CartView />
          </div>
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
