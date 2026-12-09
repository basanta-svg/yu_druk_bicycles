import { sortedPosts } from "@/data/blog";
import BlogCard from "@/components/blog/BlogCard";
import Reveal from "@/components/home/Reveal";

// Latest blog posts: 3 columns with thin dividers; a swipeable scroll-snap slider on mobile
export default function AboutBlog() {
  const posts = sortedPosts.slice(0, 3);

  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <Reveal>
          <h2 className="t-h2">Simply Explore</h2>
        </Reveal>

        <div className="-mx-7 mt-12 flex snap-x snap-mandatory scroll-px-7 overflow-x-auto px-7 [scrollbar-width:none] md:-mx-6 md:grid md:grid-cols-3 md:divide-x md:divide-neutral-200 md:overflow-visible md:px-0">
          {posts.map((post, i) => (
            <div
              key={post.slug}
              className={`w-[82%] shrink-0 snap-start border-r border-neutral-200 pr-5 last:border-r-0 md:w-auto md:border-r-0 md:px-6 ${i > 0 ? "pl-5" : ""}`}
            >
              <BlogCard post={post} imageClass="aspect-square" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
