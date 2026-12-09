import type { Metadata } from "next";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import UtilityBar from "@/components/about/UtilityBar";
import PageTitle from "@/components/about/PageTitle";
import AboutIntro from "@/components/about/AboutIntro";
import SplitFeatures from "@/components/about/SplitFeatures";
import BrandStrip from "@/components/about/BrandStrip";
import AboutBlog from "@/components/about/AboutBlog";
import { aboutBanner } from "@/data/about";

export const metadata: Metadata = {
  title: "About Us",
  description: "Who we are at YuDruk Bicycle (Trek Bhutan): our vision, what we do and how we started.",
};

// About page: same design system and header/footer as the homepage
export default function AboutPage() {
  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="About" />
        <main>
          <PageTitle title={aboutBanner.title} image={aboutBanner.image} />
          <AboutIntro />
          <SplitFeatures />
          <BrandStrip />
          <AboutBlog />
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
