import Image from "next/image";
import Link from "next/link";
import { splitRows } from "@/data/about";
import { unsplash } from "@/lib/format";
import Reveal from "@/components/home/Reveal";

const imageBox = "relative h-[420px] overflow-hidden md:h-[700px]";

// Two alternating image/text rows with no gaps. On mobile the image sits on top.
export default function SplitFeatures() {
  const { newest, limited } = splitRows;

  return (
    <section aria-label="Featured collections" className="overflow-hidden">
      {/* Row A: image left, text right */}
      <div className="grid md:grid-cols-2">
        <Reveal from="left" className={imageBox}>
          <Image src={unsplash(newest.image)} alt={newest.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[30%_center]" />
        </Reveal>
        <div className="flex flex-col bg-white p-8 md:p-16 lg:p-20">
          <Reveal>
            <p className="eyebrow">{newest.eyebrow}</p>
            <h2 className="t-h2 mt-4">
              {newest.title[0]}
              <br />
              {newest.title[1]}
            </h2>
            <p className="t-body mt-5 max-w-sm text-muted">{newest.text}</p>
          </Reveal>
          <Link href="/bikes" className="btn btn-outline mt-10 self-start md:mt-auto">
            Shop Now
          </Link>
        </div>
      </div>

      {/* Row B (mirrored): text left, image right */}
      <div className="grid md:grid-cols-2">
        <Reveal from="right" className={`${imageBox} md:order-2`}>
          <Image src={unsplash(limited.image)} alt={limited.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[28%_center]" />
        </Reveal>
        <div className="flex flex-col bg-white p-8 md:order-1 md:p-16 lg:p-20">
          <Reveal>
            <p className="eyebrow">{limited.eyebrow}</p>
            <h2 className="t-h2 mt-4">
              {limited.title[0]}
              <br />
              {limited.title[1]}
            </h2>
            <p className="t-body mt-5 max-w-sm text-muted">{limited.text}</p>
          </Reveal>
          <Reveal className="mt-10 md:mt-auto">
            <h3 className="t-h4">{limited.historyTitle}</h3>
            <p className="t-body mt-4 max-w-md text-muted">{limited.historyText}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
