import Image from "next/image";
import Link from "next/link";
import { servicePackages } from "@/data/service";
import { LOCATIONS } from "@/data/site";
import { formatPrice, unsplash } from "@/lib/format";
import { ArrowRightIcon, ClockIcon } from "@/components/icons";
import Reveal from "./Reveal";

// Homepage teaser for the Servicing page: workshop photo, service packages with prices, and booking links
export default function ServicingSection() {
  return (
    <section aria-labelledby="home-servicing-heading" className="section-y bg-white text-black">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
        {/* Photo with floating promise badges */}
        <Reveal from="left" className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={unsplash("1687203627800-da3fb4db92eb")}
              alt="Bicycle drivetrain being serviced in the workshop"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute inset-x-6 bottom-6 flex flex-wrap gap-2">
              {["Same-day tune-ups", "Price confirmed first", "All bikes & e-bikes"].map((t) => (
                <span key={t} className="uppercase flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-black">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {t}
                </span>
              ))}
            </div>
          </div>
          {/* Orange corner tile: service centres */}
          <div className="absolute -top-5 -right-3 rounded-[22px] bg-accent px-6 py-5 text-white sm:-right-5">
            <p className="t-h3 leading-none">{LOCATIONS.length}</p>
            <p className="uppercase mt-1.5 text-[10px] font-medium">Service centres</p>
            <p className="uppercase text-[10px] text-white/80">{LOCATIONS.map((l) => l.city).join(", ")}</p>
          </div>
        </Reveal>

        {/* Text, packages, actions */}
        <Reveal from="right">
          <p className="eyebrow text-muted">Workshop · Servicing</p>
          <h2 id="home-servicing-heading" className="t-h2 mt-4">
            Keep your bike
            <br />
            running sweet
          </h2>
          <p className="t-body mt-5 max-w-lg font-sans text-neutral-600">
            From a quick safety check to a full strip-down, our mechanics service every kind of bicycle and e-bike — bought from us or not.
          </p>

          {/* Packages: each row opens the packages on the Servicing page */}
          <ul className="mt-10 border-t border-neutral-200">
            {servicePackages.map((p, i) => (
              <li key={p.slug} className="border-b border-neutral-200">
                <Link href="/service#packages" className="group flex items-center gap-4 py-4 sm:gap-6">
                  <span className="w-6 shrink-0 text-[14px] font-medium text-neutral-400">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="t-h5 transition-colors duration-300 group-hover:text-accent">{p.name}</span>
                      {p.popular && <span className="uppercase rounded-full bg-accent px-2.5 py-0.5 text-[9px] text-white font-medium">Most popular</span>}
                    </span>
                    <span className="uppercase mt-1 flex items-center gap-1.5 text-[10px] text-muted">
                      <ClockIcon size={12} /> {p.time}
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="uppercase block text-[9px] text-muted">From</span>
                    <span className="block text-[14px] font-semibold">{formatPrice(p.price)}</span>
                  </span>
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center border-[1.5px] border-neutral-300 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:flex">
                    <ArrowRightIcon size={14} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/service#book" className="btn btn-primary hover:bg-black hover:text-white">
              Book a service
            </Link>
            <Link href="/service" className="btn btn-outline">
              Explore servicing <ArrowRightIcon size={14} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
