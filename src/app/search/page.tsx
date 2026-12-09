import type { Metadata } from "next";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import UtilityBar from "@/components/about/UtilityBar";
import Breadcrumb from "@/components/Breadcrumb";
import SearchResultsView from "@/components/search/SearchResultsView";

export const metadata: Metadata = {
  title: "Search",
  description: "Search YuDruk Bicycle for bikes, parts, gear, articles and pages.",
  robots: { index: false },
};

// Full search results for ?q= (the header search overlay links here with "View all results")
export default async function SearchPage(props: PageProps<"/search">) {
  const params = await props.searchParams;
  const q = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = (q ?? "").slice(0, 100);

  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="" />
        <main className="container-x pt-8 pb-[clamp(64px,8vw,110px)]">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
          <h1 className="t-h2 mt-[60px] mb-10">{query ? "Search results" : "Search"}</h1>
          <SearchResultsView key={query} initialQuery={query} />
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
