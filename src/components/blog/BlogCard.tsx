import Image from "next/image";
import Link from "next/link";
import { formatPostDate, type BlogPost } from "@/data/blog";
import { unsplash } from "@/lib/format";
import { ArrowRightIcon } from "@/components/icons";

type Props = {
  post: BlogPost;
  showExcerpt?: boolean;
  imageClass?: string; // aspect ratio / rounding of the image box
  headingLevel?: "h2" | "h3";
};

// Blog card: image, "CATEGORY | DATE" eyebrow, uppercase title, optional excerpt, Read more
export default function BlogCard({ post, showExcerpt = false, imageClass = "aspect-[4/3] rounded-[22px]", headingLevel = "h3" }: Props) {
  const href = `/blog/${post.slug}`;
  const Heading = headingLevel;

  return (
    <article className="group">
      <Link href={href} tabIndex={-1} aria-hidden="true" className={`relative block overflow-hidden bg-card ${imageClass}`}>
        <Image
          src={unsplash(post.image)}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <p className="eyebrow mt-5">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      </p>
      <Heading className="t-h5 mt-2">
        <Link href={href} className="transition-colors duration-300 hover:text-accent">
          {post.title}
        </Link>
      </Heading>
      {showExcerpt && <p className="mt-3 line-clamp-3 font-sans text-[14px] leading-6 text-neutral-600">{post.excerpt}</p>}
      <Link
        href={href}
        aria-label={`Read more: ${post.title}`}
        className="mt-2 inline-flex items-center gap-2 py-2 text-[12px] font-medium uppercase transition-colors duration-300 hover:text-accent"
      >
        Read More <ArrowRightIcon size={14} />
      </Link>
    </article>
  );
}
