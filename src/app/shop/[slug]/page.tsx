import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import UtilityBar from "@/components/about/UtilityBar";
import Breadcrumb from "@/components/Breadcrumb";
import ProductView from "@/components/product/ProductView";
import RelatedProducts from "@/components/product/RelatedProducts";
import { categoryHref, getAllProductSlugs, getProductDetail } from "@/data/productDetail";

// Pre-build a page for every shop product
export function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProductDetail(slug);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: `${product.shortDesc} Available at YuDruk Bicycle, Thimphu, Bhutan.`, alternates: { canonical: `/shop/${slug}` } };
}

export default async function ProductPage(props: PageProps<"/shop/[slug]">) {
  const { slug } = await props.params;
  const product = getProductDetail(slug);
  if (!product) notFound();

  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="Shop" />
        <main className="container-x pt-8 pb-[clamp(64px,8vw,110px)]">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Shop", href: "/shop" },
              ...product.categoryPath.map((c) => ({ label: c, href: categoryHref(c) })),
              { label: product.name },
            ]}
          />
          <div className="mt-[60px]">
            <ProductView product={product} />
          </div>
          <div className="mt-[clamp(64px,8vw,110px)]">
            <RelatedProducts products={product.related} />
          </div>
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
