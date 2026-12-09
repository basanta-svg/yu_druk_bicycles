import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import UtilityBar from "@/components/about/UtilityBar";
import Breadcrumb from "@/components/Breadcrumb";
import BikeView from "@/components/bikes/BikeView";
import BikeCard from "@/components/bikes/BikeCard";
import { RelatedRow } from "@/components/product/RelatedProducts";
import { SITE_ORIGIN } from "@/lib/seo";
import { bikeCategoryList, bikes, getBike } from "@/data/bikes";

// Pre-build a page for every Trek bike
export function generateStaticParams() {
  return bikes.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata(props: PageProps<"/bikes/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const bike = getBike(slug);
  if (!bike) return { title: "Bike not found" };
  const title = `Trek ${bike.name} — ${bike.category} bike in Bhutan`;
  const description = `${bike.overview.slice(0, 150).trim()}… Buy the Trek ${bike.name} from YuDruk Bicycle, authorised Trek dealer in Thimphu, Bhutan.`;
  return {
    title,
    description,
    alternates: { canonical: `/bikes/${bike.slug}` },
    openGraph: { title, description, type: "website", images: bike.images[0] ? [{ url: bike.images[0].src }] : undefined },
  };
}

// Trek bike page — same layout as a shop product page (/shop/[slug])
export default async function BikePage(props: PageProps<"/bikes/[slug]">) {
  const { slug } = await props.params;
  const bike = getBike(slug);
  if (!bike) notFound();

  const category = bikeCategoryList.find((c) => c.name === bike.category)!;
  // Same category first, then other bikes, so there are always 4
  const related = [...bikes.filter((b) => b.category === bike.category), ...bikes.filter((b) => b.category !== bike.category)]
    .filter((b) => b.id !== bike.id)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Trek ${bike.name}`,
    sku: String(bike.id),
    mpn: bike.modelNumber,
    brand: { "@type": "Brand", name: "Trek" },
    category: `${bike.category} bike`,
    description: bike.overview,
    image: bike.images.map((i) => `${SITE_ORIGIN}${i.src}`),
    offers: {
      "@type": "Offer",
      url: `${SITE_ORIGIN}/bikes/${bike.slug}`,
      priceCurrency: "BTN",
      price: bike.price.nu,
      availability: bike.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: { "@type": "Organization", name: "YuDruk Bicycle" },
    },
  };

  return (
    <ShopProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="Bikes" />
        <main className="container-x pt-8 pb-[clamp(64px,8vw,110px)]">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Bikes", href: "/bikes" },
              { label: category.label, href: `/bikes?type=${category.slug}` },
              { label: bike.name },
            ]}
          />
          <div className="mt-[60px]">
            <BikeView bike={bike} />
          </div>
          <div className="mt-[clamp(64px,8vw,110px)]">
            <RelatedRow title="Related bikes">
              {related.map((b) => (
                <BikeCard key={b.id} bike={b} />
              ))}
            </RelatedRow>
          </div>
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
