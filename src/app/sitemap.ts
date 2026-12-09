import type { MetadataRoute } from "next";
import { bikes } from "@/data/bikes";
import { sortedPosts } from "@/data/blog";
import { getAllProductSlugs } from "@/data/productDetail";
import { SITE_ORIGIN } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({ url: `${SITE_ORIGIN}${path}`, priority });
  return [
    page("", 1),
    page("/bikes", 0.9),
    page("/shop", 0.9),
    page("/service", 0.8),
    page("/contact", 0.7),
    page("/about", 0.6),
    page("/team", 0.4),
    page("/faq", 0.5),
    page("/blog", 0.5),
    page("/terms", 0.2),
    ...bikes.map((b) => page(`/bikes/${b.slug}`, 0.8)),
    ...getAllProductSlugs().map((s) => page(`/shop/${s}`, 0.6)),
    ...sortedPosts.map((p) => page(`/blog/${p.slug}`, 0.5)),
  ];
}
