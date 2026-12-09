import type { Metadata } from "next";
import Link from "next/link";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import Reveal from "@/components/home/Reveal";
import UtilityBar from "@/components/about/UtilityBar";
import PageTitle from "@/components/about/PageTitle";
import ServiceBooking from "@/components/service/ServiceBooking";
import ServiceLocations from "@/components/service/ServiceLocations";
import { ArrowRightIcon } from "@/components/icons";
import { repairPrices, servicePackages, serviceSteps } from "@/data/service";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Bike Servicing",
  description: "Bike servicing, repairs and e-bike checks at our Thimphu and Gelephu Mindfulness City service centres. See prices and book on WhatsApp.",
};

export default function ServicePage() {
  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="Servicing" />
        <main>
          <PageTitle title="Bike Servicing" image="1572111504021-40abd3479ddb" />

          {/* Intro + steps */}
          <section className="section-y">
            <div className="container-x">
              <Reveal className="grid gap-10 lg:grid-cols-2 lg:gap-20">
                <div>
                  <p className="eyebrow">Workshop</p>
                  <h2 className="t-h2 mt-4">
                    Keep your bike
                    <br />
                    running sweet
                  </h2>
                </div>
                <p className="t-body self-end font-sans text-neutral-600">
                  From a quick safety check to a full strip-down, our mechanics service every kind of bicycle and e-bike — whether you bought it from us or not. We
                  always confirm the price before starting extra work.
                </p>
              </Reveal>

              <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {serviceSteps.map((s, i) => (
                  <li key={s.title} className="border-t-2 border-accent pt-5">
                    <span className="t-h3 text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <p className="t-h5 mt-3">{s.title}</p>
                    <p className="mt-2 font-sans text-[14px] leading-6 text-neutral-600">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Packages */}
          <section id="packages" aria-labelledby="packages-heading" className="scroll-mt-24 bg-black pb-[clamp(64px,8vw,110px)] text-white">
            <div className="container-x pt-[clamp(64px,8vw,110px)]">
              <p className="eyebrow text-white/60">Service packages</p>
              <h2 id="packages-heading" className="t-h2 mt-4">
                Choose your service
              </h2>
              <div className="mt-12 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
                {servicePackages.map((p) => (
                  <article key={p.slug} className={`relative flex flex-col p-7 ${p.popular ? "bg-accent" : "bg-black"}`}>
                    {p.popular && <span className="uppercase absolute top-5 right-5 rounded-full bg-black px-3 py-1 text-[10px] font-medium">Most popular</span>}
                    <p className={`uppercase text-[10px] ${p.popular ? "text-white/80" : "text-white/50"}`}>{p.time}</p>
                    <h3 className="t-h4 mt-3">{p.name}</h3>
                    <p className="uppercase mt-4 text-[13px]">
                      From <span className="text-[26px] font-semibold">{formatPrice(p.price)}</span>
                    </p>
                    <p className={`mt-3 font-sans text-[14px] leading-6 ${p.popular ? "text-white/90" : "text-white/65"}`}>{p.summary}</p>
                    <ul className="mt-6 space-y-2.5 text-[14px]">
                      {p.includes.map((inc) => (
                        <li key={inc} className="flex gap-2.5">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true" className={`mt-0.5 shrink-0 ${p.popular ? "text-black" : "text-accent"}`}>
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                          <span className="font-sans">{inc}</span>
                        </li>
                      ))}
                    </ul>
                    <a href="#book" className={`btn mt-8 self-start ${p.popular ? "bg-black text-white hover:bg-white hover:text-black" : "btn-outline text-white"}`}>
                      Book <ArrowRightIcon size={14} />
                    </a>
                  </article>
                ))}
              </div>
              <p className="mt-5 font-sans text-[14px] text-white/50">Prices are for labour. Parts are extra and always quoted first. *Cables and housing charged as parts.</p>
            </div>
          </section>

          {/* Repairs price list + booking */}
          <section id="book" className="section-y scroll-mt-24">
            <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
              <div>
                <p className="eyebrow">Repairs</p>
                <h2 className="t-h2 mt-4">Common repairs</h2>
                <table className="mt-8 w-full text-left">
                  <tbody className="divide-y divide-neutral-200 border-y border-neutral-200">
                    {repairPrices.map((r) => (
                      <tr key={r.item}>
                        <th scope="row" className="py-4 pr-4 font-sans text-[14px] font-normal text-neutral-700">
                          {r.item}
                        </th>
                        <td className="uppercase py-4 text-right text-[12px] font-semibold whitespace-nowrap">{r.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-6 font-sans text-[14px] text-muted">
                  Bought a bike from us? Your first service is free. See the{" "}
                  <Link href="/faq#service" className="underline hover:text-accent">
                    service FAQ
                  </Link>
                  .
                </p>
              </div>
              <ServiceBooking />
            </div>
          </section>

          {/* Service centres */}
          <section aria-labelledby="centres-heading" className="bg-card py-[clamp(64px,8vw,110px)]">
            <div className="container-x">
              <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="eyebrow">Find us</p>
                  <h2 id="centres-heading" className="t-h2 mt-4">
                    Our service centres
                  </h2>
                </div>
                <p className="max-w-md font-sans text-[14px] text-neutral-600">Two workshops, one team. Drop your bike at whichever is closer.</p>
              </div>
              <ServiceLocations />
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
