import type { Metadata } from "next";
import Link from "next/link";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import Reveal from "@/components/home/Reveal";
import UtilityBar from "@/components/about/UtilityBar";
import PageTitle from "@/components/about/PageTitle";
import BikesView from "@/components/bikes/BikesView";
import { ArrowRightIcon, ChatIcon } from "@/components/icons";
import { whatsappLink } from "@/data/site";
import { categoryFromSlug } from "@/data/bikes";

export const metadata: Metadata = {
  title: "Bikes",
  description: "Trek mountain, road, gravel, hybrid and electric bikes at YuDruk Bicycle, authorised Trek dealer in Thimphu and Gelephu Mindfulness City.",
};

// Trek bikes (src/data/bikes.ts) with category filters. ?type=<slug> preselects a category.
export default async function BikesPage(props: PageProps<"/bikes">) {
  const params = await props.searchParams;
  const slug = Array.isArray(params.type) ? params.type[0] : params.type;
  const initialType = categoryFromSlug(slug) ?? "All";

  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="Bikes" />
        <main>
          <PageTitle title="Our Bikes" image="1575585269294-7d28dd912db8" />

          <section className="section-y">
            <div className="container-x">
              <Reveal className="mb-12 max-w-2xl">
                <p className="eyebrow">Authorised Trek dealer</p>
                <h2 className="t-h2 mt-4">Find your Trek</h2>
                <p className="t-body mt-5 font-sans text-neutral-600">
                  Every bike is assembled, tuned and test-ridden in our Thimphu workshop, and comes with a free first service and a basic bike fit.
                </p>
              </Reveal>
              <BikesView key={initialType} initialType={initialType} />
            </div>
          </section>

          {/* Help choosing */}
          <section className="bg-black text-white">
            <div className="container-x flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
              <div className="max-w-xl">
                <p className="eyebrow text-white/60">Not sure which bike?</p>
                <h2 className="t-h3 mt-3">We&apos;ll help you choose</h2>
                <p className="t-body mt-4 font-sans text-white/70">
                  Ask us on WhatsApp for the right type and size, or read our guide to bikes for Bhutan&apos;s roads.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappLink("Hi YuDruk Bicycles, I need help choosing a bike. I mostly ride: ")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline text-white"
                >
                  <ChatIcon size={16} /> Ask on WhatsApp
                </a>
                <Link href="/blog/choosing-the-right-bike-for-bhutan" className="btn btn-outline text-white">
                  Read the guide <ArrowRightIcon size={14} />
                </Link>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
