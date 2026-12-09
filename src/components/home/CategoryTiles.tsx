import Image from "next/image";
import Link from "next/link";
import { categoryTiles, type CategoryTile } from "@/data/home";
import { unsplash } from "@/lib/format";
import { ArrowRightIcon } from "@/components/icons";

// Overlay over the full-cover photo: keeps white text readable and gives each tile its own tint
const overlays: Record<CategoryTile["theme"], string> = {
  grey: "bg-gradient-to-b from-black/60 via-black/15 to-black/70",
  orange: "bg-accent/75 mix-blend-multiply",
  black: "bg-gradient-to-b from-black/80 via-black/30 to-black/80",
  photo: "bg-gradient-to-b from-black/55 via-black/20 to-black/70",
};

// Four edge-to-edge category tiles (4 → 2 → 1 columns); each photo covers its whole tile
export default function CategoryTiles() {
  return (
    <section aria-label="Shop by category" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {categoryTiles.map((tile) => (
        <Link key={tile.title.join(" ")} href={tile.href} className="group relative flex h-[380px] flex-col overflow-hidden bg-black p-7 text-white">
          <Image
            src={unsplash(tile.image)}
            alt=""
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className={`absolute inset-0 transition-opacity duration-500 group-hover:opacity-80 ${overlays[tile.theme]}`} />
          {/* Extra bottom shade so the link stays readable on the orange tint */}
          {tile.theme === "orange" && <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />}

          {/* Eyebrow + two-line title */}
          <div className="relative z-10">
            <p className="eyebrow text-white/75">{tile.eyebrow}</p>
            <h3 className="t-h3 mt-2 font-semibold">
              {tile.title[0]}
              <br />
              {tile.title[1]}
            </h3>
          </div>

          {/* Explore / book link */}
          <span className="relative z-10 mt-auto flex items-center gap-3 text-[12px] font-medium uppercase">
            <span className="flex h-7 w-7 items-center justify-center border-[1.5px] border-current transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
              <ArrowRightIcon size={14} />
            </span>
            {tile.cta ?? "Explore Collection"}
          </span>
        </Link>
      ))}
    </section>
  );
}
