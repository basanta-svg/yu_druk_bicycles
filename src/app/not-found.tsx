import type { Metadata } from "next";
import Link from "next/link";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import UtilityBar from "@/components/about/UtilityBar";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const quickLinks = [
  { label: "Bikes", text: "Mountain, road & e-bikes", href: "/bikes" },
  { label: "Shop", text: "Parts, gear & clothing", href: "/shop" },
  { label: "Deals", text: "Everything on sale", href: "/shop?deals=1" },
  { label: "Servicing", text: "Book a workshop slot", href: "/service" },
  { label: "Contact", text: "Thimphu & Gelephu Mindfulness City shops", href: "/contact" },
];

// Bicycle wheel used as the "0" in 404: knobbly tyre, rim, 18 spokes and an orange hub. Spins slowly.
function Wheel() {
  const spokes = Array.from({ length: 18 }, (_, i) => (i * 360) / 18);
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className="mx-[0.08em] inline-block h-[0.74em] w-[0.74em] align-baseline motion-safe:animate-[spin_12s_linear_infinite]"
    >
      <circle cx="100" cy="100" r="93" fill="none" stroke="currentColor" strokeWidth="10" strokeDasharray="7 5" />
      <circle cx="100" cy="100" r="86" fill="none" stroke="currentColor" strokeWidth="8" />
      <circle cx="100" cy="100" r="76" fill="none" stroke="currentColor" strokeWidth="2.5" />
      {spokes.map((deg) => (
        <line key={deg} x1="100" y1="100" x2="100" y2="26" stroke="currentColor" strokeWidth="1.6" transform={`rotate(${deg} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="13" fill="var(--color-accent)" />
      <circle cx="100" cy="100" r="5" fill="white" />
    </svg>
  );
}

// 404: big "4(wheel)4", short message, home/shop buttons and quick links
export default function NotFound() {
  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="" />
        <main>
          <section className="section-y overflow-hidden">
            <div className="container-x">
              <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
                {/* 404 with the wheel */}
                <div>
                  <p className="eyebrow flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    Error 404 · Page not found
                  </p>
                  <p
                    aria-hidden="true"
                    className="mt-4 flex items-center text-[clamp(7rem,4rem+16vw,16rem)] leading-[0.85] font-semibold"
                  >
                    4<Wheel />4
                  </p>
                  {/* Road line the wheel "rides" on */}
                  <div className="mt-6 flex items-center gap-2" aria-hidden="true">
                    <span className="h-[3px] w-24 bg-black" />
                    <span className="h-[3px] flex-1 bg-[repeating-linear-gradient(90deg,var(--color-accent)_0_18px,transparent_18px_30px)]" />
                  </div>
                </div>

                {/* Message + actions */}
                <div>
                  <h1 className="t-h2">Wrong turn on the trail</h1>
                  <p className="t-body mt-5 max-w-md font-sans text-neutral-600">
                    The page you&apos;re looking for has moved, sold out or never existed. Let&apos;s get you back on the road.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href="/" className="btn btn-primary">
                      Back to home
                    </Link>
                    <Link href="/shop" className="btn btn-outline">
                      Browse the shop <ArrowRightIcon size={14} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Quick links */}
              <div className="mt-[clamp(56px,7vw,96px)]">
                <p className="eyebrow mb-5">Popular places to go</p>
                <ul className="grid grid-cols-1 border-t border-l border-neutral-200 min-[480px]:grid-cols-2 lg:grid-cols-3">
                  {quickLinks.map((l) => (
                    <li key={l.href} className="border-r border-b border-neutral-200">
                      <Link href={l.href} className="group flex items-center justify-between gap-4 p-6 transition-colors duration-300 hover:bg-card">
                        <span>
                          <span className="t-h5 block transition-colors duration-300 group-hover:text-accent">{l.label}</span>
                          <span className="uppercase mt-1.5 block text-[10px] text-muted">{l.text}</span>
                        </span>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center border-[1.5px] border-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                          <ArrowRightIcon size={14} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
