import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import UtilityBar from "@/components/about/UtilityBar";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleBody from "@/components/blog/ArticleBody";
import BlogCard from "@/components/blog/BlogCard";
import { ArrowLeftIcon, ArrowRightIcon, ChatIcon } from "@/components/icons";
import { blogPosts, formatPostDate, getPost, readingTime, sortedPosts } from "@/data/blog";
import { whatsappLink } from "@/data/site";
import { memberForAuthor } from "@/data/team";
import { unsplash } from "@/lib/format";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  // Newer / older neighbours and up to 3 other posts
  const index = sortedPosts.findIndex((p) => p.slug === post.slug);
  const newer = sortedPosts[index - 1];
  const older = sortedPosts[index + 1];
  const related = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const author = memberForAuthor(post.author);

  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="Blog" />
        <main className="pt-8 pb-[clamp(64px,8vw,110px)]">
          <div className="container-x">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />
          </div>

          <article>
            {/* Title block */}
            <div className="container-x mt-[60px]">
            <header className="mx-auto max-w-[820px]">
              <p className="eyebrow flex flex-wrap items-center gap-2">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span aria-hidden="true" className="h-2.5 w-px bg-accent" />
                {readingTime(post)}
              </p>
              <h1 className="t-h2 mt-5">{post.title}</h1>
              <p className="t-body mt-6 max-w-2xl font-sans text-neutral-600">{post.excerpt}</p>
              <p className="uppercase mt-6 text-[11px]">
                By{" "}
                {author ? (
                  <Link href={`/team#${author.slug}`} className="font-semibold underline-offset-4 transition-colors duration-300 hover:text-accent hover:underline">
                    {post.author}
                  </Link>
                ) : (
                  <span className="font-semibold">{post.author}</span>
                )}
              </p>
            </header>
            </div>

            {/* Hero image */}
            <div className="container-x mt-10">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[22px] bg-card md:aspect-[21/9]">
                <Image src={unsplash(post.image)} alt={post.imageAlt} fill preload sizes="(min-width: 1356px) 1300px, 100vw" className="object-cover" />
              </div>
            </div>

            {/* Body */}
            <div className="container-x mt-14">
            <div className="mx-auto max-w-[820px]">
              <ArticleBody blocks={post.content} />

              {/* Call to action */}
              <aside className="mt-14 flex flex-col gap-5 bg-black p-8 text-white sm:flex-row sm:items-center sm:justify-between md:p-10">
                <div>
                  <p className="eyebrow text-white/60">Questions?</p>
                  <p className="t-h5 mt-2">Ask our workshop team on WhatsApp</p>
                </div>
                <a
                  href={whatsappLink(`Hi YuDruk Bicycles, I just read "${post.title}" and have a question: `)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary shrink-0 self-start hover:bg-white hover:text-black sm:self-auto"
                >
                  <ChatIcon size={16} /> Message us
                </a>
              </aside>

              {/* Newer / older */}
              <nav aria-label="More articles" className="mt-12 grid gap-4 border-y border-neutral-200 py-8 sm:grid-cols-2">
                {older ? (
                  <Link href={`/blog/${older.slug}`} className="group">
                    <span className="eyebrow flex items-center gap-2">
                      <ArrowLeftIcon size={12} /> Previous
                    </span>
                    <span className="uppercase mt-2 block text-[13px] font-semibold transition-colors duration-300 group-hover:text-accent">{older.title}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {newer && (
                  <Link href={`/blog/${newer.slug}`} className="group sm:text-right">
                    <span className="eyebrow flex items-center gap-2 sm:justify-end">
                      Next <ArrowRightIcon size={12} />
                    </span>
                    <span className="uppercase mt-2 block text-[13px] font-semibold transition-colors duration-300 group-hover:text-accent">{newer.title}</span>
                  </Link>
                )}
              </nav>
            </div>
            </div>
          </article>

          {/* Related */}
          <section aria-labelledby="related-posts" className="container-x mt-[clamp(64px,8vw,110px)]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-posts" className="t-h2">
                Keep reading
              </h2>
              <Link href="/blog" className="btn btn-outline">
                All posts
              </Link>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
