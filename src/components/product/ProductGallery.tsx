"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { unsplash } from "@/lib/format";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/components/icons";

const VISIBLE_THUMBS = 4;

// Main square image (fade swap, hover zoom, click for lightbox) + bordered thumbnail row
export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const [offset, setOffset] = useState(0); // first visible thumbnail (desktop row)
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState(false);

  const count = images.length;
  const visible = Array.from({ length: Math.min(VISIBLE_THUMBS, count) }, (_, i) => (offset + i) % count);

  const show = (i: number) => setActive((i + count) % count);

  // Zoom follows the cursor
  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  const thumbClass = (i: number) =>
    `relative aspect-square overflow-hidden transition-opacity duration-300 ${i === active ? "opacity-100 ring-2 ring-inset ring-accent" : "opacity-70 hover:opacity-100"}`;

  return (
    <div>
      {/* Main image */}
      <button
        type="button"
        onClick={() => setLightbox(true)}
        onMouseMove={onMove}
        onMouseLeave={() => setZoom(null)}
        aria-label={`Open ${name} image ${active + 1} of ${count} full screen`}
        className="relative block aspect-square w-full cursor-zoom-in overflow-hidden border border-neutral-200 bg-white"
      >
        {images.map((img, i) => (
          <Image
            key={img}
            src={unsplash(img)}
            alt={i === active ? `${name} — image ${i + 1}` : ""}
            fill
            preload={i === 0}
            sizes="(min-width: 1024px) 620px, 100vw"
            style={zoom && i === active ? { transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
            className={`object-cover transition-[opacity,transform] duration-500 ${i === active ? "opacity-100" : "opacity-0"} ${
              zoom && i === active ? "scale-[1.8]" : "scale-100"
            }`}
          />
        ))}
      </button>

      {/* Thumbnails — desktop: up to 4 + arrow cell sharing borders (fewer photos = wider cells, no empty slots) */}
      <div
        className="hidden border-r border-b border-l border-neutral-200 sm:grid"
        style={{ gridTemplateColumns: `repeat(${visible.length + 1}, minmax(0, 1fr))` }}
      >
        {visible.map((i) => (
          <button key={`${images[i]}-${i}`} type="button" onClick={() => show(i)} aria-label={`Show image ${i + 1}`} aria-current={i === active} className={`border-r border-neutral-200 ${thumbClass(i)}`}>
            <Image src={unsplash(images[i])} alt="" fill sizes="120px" className="object-cover" />
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setOffset((o) => (o + 1) % count);
            show(active + 1);
          }}
          aria-label="Next image"
          className="flex aspect-square items-center justify-center transition-colors duration-300 hover:bg-accent hover:text-white"
        >
          <ArrowRightIcon size={20} />
        </button>
      </div>

      {/* Thumbnails — mobile: swipeable row of all images */}
      <div className="-mx-7 flex snap-x scroll-px-7 gap-2 overflow-x-auto px-7 pt-2 [scrollbar-width:none] sm:hidden">
        {images.map((img, i) => (
          <button key={img} type="button" onClick={() => show(i)} aria-label={`Show image ${i + 1}`} aria-current={i === active} className={`w-[22%] shrink-0 snap-start border border-neutral-200 ${thumbClass(i)}`}>
            <Image src={unsplash(img)} alt="" fill sizes="90px" className="object-cover" />
          </button>
        ))}
      </div>

      {lightbox && <Lightbox images={images} name={name} index={active} onIndex={show} onClose={() => setLightbox(false)} />}
    </div>
  );
}

// Fullscreen viewer: arrows / keyboard to browse, Esc or backdrop to close
function Lightbox({
  images,
  name,
  index,
  onIndex,
  onClose,
}: {
  images: string[];
  name: string;
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex(index + 1);
      if (e.key === "ArrowLeft") onIndex(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, onIndex, onClose]);

  // Arrow buttons sit on the backdrop, so stop the click from closing the viewer
  const step = (e: React.MouseEvent, dir: 1 | -1) => {
    e.stopPropagation();
    onIndex(index + dir);
  };

  const navBtn =
    "absolute top-1/2 z-10 flex h-11 w-[60px] -translate-y-1/2 items-center justify-center rounded-[14px] border-[1.5px] border-white/60 text-white transition-colors duration-300 hover:border-accent hover:bg-accent";

  return (
    <div role="dialog" aria-modal="true" aria-label={`${name} images`} className="fixed inset-0 z-[100] bg-black/95" onClick={onClose}>
      <div className="absolute inset-6 md:inset-16" onClick={(e) => e.stopPropagation()}>
        <Image src={unsplash(images[index])} alt={`${name} — image ${index + 1}`} fill sizes="100vw" className="object-contain" />
      </div>
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 z-10 text-white hover:text-accent">
        <CloseIcon size={28} />
      </button>
      <button type="button" onClick={(e) => step(e, -1)} aria-label="Previous image" className={`${navBtn} left-4`}>
        <ChevronLeftIcon size={20} />
      </button>
      <button type="button" onClick={(e) => step(e, 1)} aria-label="Next image" className={`${navBtn} right-4`}>
        <ChevronRightIcon size={20} />
      </button>
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-display text-[14px] text-white/70">
        {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
      </p>
    </div>
  );
}
