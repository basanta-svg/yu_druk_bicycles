import Link from "next/link";
import { sortedPosts } from "@/data/blog";
import BlogCard from "@/components/blog/BlogCard";
import Reveal from "./Reveal";

// "Our Blog" with the three latest posts
export default function BlogSection() {
  return (
    <section id="blog" className="section-y bg-white">
      <div className="container-x">
        <Reveal className="mb-10 flex items-end justify-between gap-4 md:mb-12">
          <h2 className="t-h2">Our Blog</h2>
          <Link href="/blog" className="btn btn-outline shrink-0 whitespace-nowrap">
            All Posts
          </Link>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-3 md:gap-5">
          {sortedPosts.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={i * 120}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
