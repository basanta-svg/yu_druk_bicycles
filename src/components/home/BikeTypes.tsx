"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { bikeTypeCards } from "@/data/home";
import { bikeCategoryList, bikes } from "@/data/bikes";
import { formatPrice, unsplash } from "@/lib/format";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import Reveal from "./Reveal";

// Bike count and lowest price (of bikes in stock) per Trek category — same numbers as the /bikes tabs
const statsFor = (category: string) => {
  const list = bikes.filter((b) => b.category === category);
  const prices = (list.some((b) => b.inStock) ? list.filter((b) => b.inStock) : list).map((b) => b.price.nu);
  return { count: list.length, from: prices.length ? Math.min(...prices) : 0 };
};

// Overlay per tile (same treatment as the "Shop by category" tiles) so white text stays readable
const overlays = [
  "bg-gradient-to-b from-black/60 via-black/15 to-black/70",
  "bg-gradient-to-b from-black/55 via-black/20 to-black/70",
  "bg-gradient-to-b from-black/80 via-black/30 to-black/80",
];

// Electric tile graphic (no photo): outlined lightning bolt inside a wheel ring
function Bolt() {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className="absolute -right-14 -bottom-10 h-[80%] w-auto text-white/20 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-[-4deg]"
    >
      <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="6 8" />
      <circle cx="100" cy="100" r="74" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M112 18 52 112h42l-10 70 64-100h-44z" fill="none" stroke="white" strokeOpacity="0.35" strokeWidth="5" strokeLinejoin="round" />
    </svg>
  );
}

// Homepage "Find your kind of ride": heading row with slider arrows, then an edge-to-edge slider of the
// 5 Trek bike categories (same as the /bikes tabs), each tile opening its tab on /bikes
export default function BikeTypes() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Enable / disable the arrows as the track scrolls (and when the window resizes)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      setAtStart(track.scrollLeft <= 2);
      setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 2);
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // One tile per click
  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current;
    const tile = track?.firstElementChild as HTMLElement | null;
    if (track && tile) track.scrollBy({ left: dir * tile.offsetWidth, behavior: "smooth" });
  };

  const arrow =
    "flex h-11 w-[60px] items-center justify-center rounded-[14px] border-[1.5px] border-white/40 text-white transition-colors duration-300 hover:border-accent hover:bg-accent disabled:pointer-events-none disabled:opacity-30";

  return (
    <section aria-labelledby="bike-types-heading" className="bg-black pt-[clamp(64px,8vw,110px)] text-white">
      <Reveal className="container-x mb-10 flex flex-col gap-6 md:mb-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow text-white/60">Shop by bike type</p>
          <h2 id="bike-types-heading" className="t-h2 mt-4">
            Find your
            <br />
            kind of ride
          </h2>
        </div>
        <div className="flex flex-col gap-5 lg:max-w-md lg:items-end lg:text-right">
          <p className="t-body font-sans text-white/70">
            Five ways to ride Bhutan — every bike assembled, tuned and test-ridden in our Thimphu workshop.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/bikes" className="btn btn-outline text-white">
              All bikes <ArrowRightIcon size={14} />
            </Link>
            <div className="flex gap-2">
              <button type="button" onClick={() => scroll(-1)} disabled={atStart} aria-label="Previous bike types" className={arrow}>
                <ArrowLeftIcon size={18} />
              </button>
              <button type="button" onClick={() => scroll(1)} disabled={atEnd} aria-label="Next bike types" className={arrow}>
                <ArrowRightIcon size={18} />
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Edge-to-edge slider: ~1 tile on phones, 2 on tablets, 3–4 on desktop; swipe or use the arrows */}
      <ul
        ref={trackRef}
        aria-label="Bike types"
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {bikeCategoryList.map((type, i) => {
          const card = bikeTypeCards.find((c) => c.slug === type.slug);
          const { count, from } = statsFor(type.name);

          return (
            <li key={type.slug} className="w-[85%] shrink-0 snap-start sm:w-1/2 lg:w-1/3 xl:w-1/4">
              <Link
                href={`/bikes?type=${type.slug}`}
                className={`group relative flex h-[380px] flex-col overflow-hidden p-7 text-white ${card?.image ? "bg-black" : "bg-accent"}`}
              >
                {card?.image ? (
                  <>
                    <Image
                      src={unsplash(card.image)}
                      alt={card.imageAlt ?? ""}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 transition-opacity duration-500 group-hover:opacity-80 ${overlays[i % overlays.length]}`} />
                  </>
                ) : (
                  <Bolt />
                )}

                {/* Eyebrow + two-line title + count/price */}
                <div className="relative z-10">
                  <p className="eyebrow text-white/75">{card?.tagline ?? type.label}</p>
                  <h3 className="t-h3 mt-2 font-semibold">
                    {type.name}
                    <br />
                    Bikes
                  </h3>
                  <p className="uppercase mt-3 text-[10px] text-white/75">
                    {count} bike{count === 1 ? "" : "s"} · from <span className="font-semibold text-white">{formatPrice(from)}</span>
                  </p>
                </div>

                {/* Explore link */}
                <span className="relative z-10 mt-auto flex items-center gap-3 text-[12px] font-medium uppercase">
                  <span
                    className={`flex h-7 w-7 items-center justify-center border-[1.5px] border-current transition-colors duration-300 ${
                      card?.image ? "group-hover:border-accent group-hover:bg-accent group-hover:text-white" : "group-hover:bg-white group-hover:text-accent"
                    }`}
                  >
                    <ArrowRightIcon size={14} />
                  </span>
                  Explore Collection
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
