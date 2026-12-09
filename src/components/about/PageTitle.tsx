import Image from "next/image";
import Link from "next/link";
import { unsplash } from "@/lib/format";

type PageTitleProps = {
  title: string;
  image: string; // Unsplash photo id
};

// 380px photo banner with the page H1 and a breadcrumb
export default function PageTitle({ title, image }: PageTitleProps) {
  return (
    <section className="relative flex h-[380px] items-center overflow-hidden bg-black text-white">
      <Image src={unsplash(image)} alt="" fill preload sizes="100vw" className="object-cover object-[center_40%]" />
      {/* Soft dark overlay, strongest on the left behind the text */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

      <div className="container-x relative">
        <h1 className="t-h1">{title}</h1>
        <nav aria-label="Breadcrumb" className="mt-5">
          <ol className="uppercase tracking-[0.3px] flex items-center gap-3 text-[10px]">
            <li>
              <Link href="/" className="transition-colors duration-300 hover:text-accent">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="h-3 w-px bg-accent" />
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
      </div>
    </section>
  );
}
