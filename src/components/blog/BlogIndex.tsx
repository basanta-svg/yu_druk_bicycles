"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPostDate, readingTime, sortedPosts } from "@/data/blog";
import { unsplash } from "@/lib/format";
import { ArrowRightIcon } from "@/components/icons";
import Reveal from "@/components/home/Reveal";
import BlogCard from "./BlogCard";

// Featured (newest) post, then a grid of the rest
export default function BlogIndex() {
  const [featured, ...rest] = sortedPosts;

  return (
    <>
      {/* Featured post */}
      <Reveal>
          <article className="group grid overflow-hidden border border-neutral-200 lg:grid-cols-2">
            <Link href={`/blog/${featured.slug}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[460px]">
              <Image
                src={unsplash(featured.image)}
                alt=""
                fill
                preload
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="uppercase absolute top-5 left-5 flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10px] font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Latest
              </span>
            </Link>
            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-14">
              <p className="eyebrow flex flex-wrap items-center gap-2">
                <time dateTime={featured.date}>{formatPostDate(featured.date)}</time>
                <span aria-hidden="true" className="h-2.5 w-px bg-accent" />
                {readingTime(featured)}
              </p>
              <h2 className="t-h4 mt-4">
                <Link href={`/blog/${featured.slug}`} className="transition-colors duration-300 hover:text-accent">
                  {featured.title}
                </Link>
              </h2>
              <p className="t-body mt-5 font-sans text-neutral-600">{featured.excerpt}</p>
              <Link href={`/blog/${featured.slug}`} className="btn btn-outline mt-8 self-start">
                Read article <ArrowRightIcon size={14} />
              </Link>
            </div>
          </article>
        </Reveal>

      <h2 className="t-h2 mt-[clamp(64px,8vw,100px)]">More stories</h2>
      <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <BlogCard key={post.slug} post={post} showExcerpt />
        ))}
      </div>
    </>
  );
}
