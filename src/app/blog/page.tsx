import type { Metadata } from "next";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import UtilityBar from "@/components/about/UtilityBar";
import PageTitle from "@/components/about/PageTitle";
import BlogIndex from "@/components/blog/BlogIndex";

export const metadata: Metadata = {
  title: "Blog",
  description: "Routes, riding tips, bike guides and workshop how-tos from the YuDruk Bicycle team in Thimphu.",
};

export default function BlogPage() {
  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="Blog" />
        <main>
          <PageTitle title="Our Blog" image="1532298229144-0ec0c57515c7" />
          <section className="section-y">
            <div className="container-x">
              <BlogIndex />
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
