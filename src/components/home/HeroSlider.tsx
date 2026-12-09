"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { heroSlides } from "@/data/home";
import { unsplash } from "@/lib/format";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";

const AUTOPLAY_MS = 7000;

// Full-height fading hero slider with edge arrows and numbered pagination
export default function HeroSlider() {
  const [active, setActive] = useState(0);
  const count = heroSlides.length;

  const go = useCallback((i: number) => setActive((i + count) % count), [count]);

  // Autoplay (restarts whenever the slide changes, skipped for reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(active + 1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [active, go]);

  const arrowClass =
    "absolute top-1/2 z-20 hidden h-11 w-[60px] -translate-y-1/2 items-center justify-center rounded-[14px] border-[1.5px] border-white/60 bg-black/25 text-white backdrop-blur-sm transition-colors duration-300 hover:border-accent hover:bg-accent md:flex";

  return (
    <section aria-roledescription="carousel" aria-label="Featured" className="relative h-svh min-h-[560px] overflow-hidden bg-black text-white">
      {heroSlides.map((slide, i) => (
        <div
          key={slide.image}
          aria-hidden={i !== active}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={unsplash(slide.image)}
            alt=""
            fill
            sizes="100vw"
            preload={i === 0}
            className={`object-cover transition-transform duration-[7000ms] ease-out ${i === active ? "scale-105" : "scale-100"}`}
          />
          {/* Dark overlay for readable text */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/35" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />

          {/* Slide copy */}
          <div className="container-x relative flex h-full flex-col justify-center pt-16">
            <div
              className={`max-w-2xl transition-all delay-200 duration-700 ${
                i === active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              <p className="eyebrow mb-5 text-white/70">{slide.eyebrow}</p>
              <h2 className="t-h1">
                {slide.title.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="t-body mt-6 max-w-md text-white/80">{slide.text}</p>
              <Link href="#shop" className="btn btn-primary mt-8" tabIndex={i === active ? 0 : -1}>
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Edge arrows */}
      <button type="button" aria-label="Previous slide" onClick={() => go(active - 1)} className={`${arrowClass} left-5`}>
        <ArrowLeftIcon size={18} />
      </button>
      <button type="button" aria-label="Next slide" onClick={() => go(active + 1)} className={`${arrowClass} right-5`}>
        <ArrowRightIcon size={18} />
      </button>

      {/* Numbered pagination */}
      <div className="absolute inset-x-0 bottom-8 z-20 flex justify-center gap-2">
        {heroSlides.map((slide, i) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === active}
            className={`flex h-9 w-11 items-center justify-center rounded-[12px] border-[1.5px] text-[14px] font-medium transition-colors duration-300 ${
              i === active ? "border-accent text-white" : "border-transparent text-white/60 hover:text-white"
            }`}
          >
            {String(i + 1).padStart(2, "0")}
          </button>
        ))}
      </div>
    </section>
  );
}
