import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import HeroSlider from "@/components/home/HeroSlider";
import CategoryTiles from "@/components/home/CategoryTiles";
import ExploreProducts from "@/components/home/ExploreProducts";
import BikeTypes from "@/components/home/BikeTypes";
import ServicingSection from "@/components/home/ServicingSection";
import BlogSection from "@/components/home/BlogSection";
import SiteFooter from "@/components/home/SiteFooter";

export const metadata = { alternates: { canonical: "/" }, title: { absolute: "YuDruk Bicycle — Trek Bhutan | Trek bikes, service & gear in Thimphu" } };

// Homepage: e-commerce landing page with its own header/footer
export default function Home() {
  return (
    <ShopProvider>
      <div className="font-display text-black">
        <SiteHeader />
        <main>
          <h1 className="sr-only">YuDruk Bicycle (Trek Bhutan) — Trek bikes, parts, riding gear and servicing in Thimphu and Gelephu</h1>
          <HeroSlider />
          <CategoryTiles />
          <ExploreProducts />
          <BikeTypes />
          <ServicingSection />
          <BlogSection />
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
