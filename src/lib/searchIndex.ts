// Site-wide search: one index built from all site data, plus a simple ranked matcher.
import { blogPosts, formatPostDate } from "@/data/blog";
import { effectivePrice, productSlug, shopProducts } from "@/data/shop";
import { bikeCategoryList, bikes } from "@/data/bikes";
import { bikeShopCategory, filterBrands, filterCategories, shopItems } from "@/data/catalogue";
import { CONTACT } from "@/data/site";
import { formatPrice } from "./format";

export type SearchType = "Product" | "Bike" | "Article" | "Category" | "Brand" | "Page";

export type SearchItem = {
  type: SearchType;
  title: string;
  subtitle: string;
  href: string;
  image?: string; // Unsplash id or local path
  keywords: string; // extra words that should match
  text?: string; // long text (articles) — searched and used for snippets
};

export const typeOrder: SearchType[] = ["Product", "Bike", "Article", "Category", "Brand", "Page"];

// Extra words so common names find e-bike products
const electric = (text: string) => (/volt|battery|electric/i.test(text) ? " ebike electric bike" : "");

const blockText = (b: (typeof blogPosts)[number]["content"][number]) =>
  b.type === "list" ? b.items.join(" ") : b.type === "tip" ? `${b.title} ${b.text}` : b.text;

const pages: SearchItem[] = [
  { type: "Page", title: "Home", subtitle: "Bikes, parts and riding gear", href: "/", keywords: "home homepage sale new arrivals featured" },
  { type: "Page", title: "About Us", subtitle: "Our vision, what we do and our history", href: "/about", keywords: "about story vision history team company partners" },
  { type: "Page", title: "Shop", subtitle: "All products with filters", href: "/shop", keywords: "shop store products buy catalogue filter price" },
  { type: "Page", title: "Blog", subtitle: "Routes, riding tips and workshop guides", href: "/blog", keywords: "blog articles news stories tips guides" },
  {
    type: "Page",
    title: "Contact Us",
    subtitle: `${CONTACT.phoneDisplay} · ${CONTACT.email}`,
    href: "/contact",
    keywords: `contact phone call email whatsapp address map location directions opening hours ${CONTACT.address} ${CONTACT.email} ${CONTACT.phoneDisplay} instagram tiktok youtube social`,
  },
  {
    type: "Page",
    title: "Bike Servicing",
    subtitle: "Service packages, repairs & service centres in Thimphu and Gelephu Mindfulness City",
    href: "/service",
    keywords: "service servicing repair repairs tune up tuneup workshop mechanic puncture brakes bleed gears wheel truing suspension ebike bike fit booking book thimphu gelephu gmc mindfulness city service centre center",
  },
  { type: "Page", title: "Our Team", subtitle: "Mechanics, fitters and riders", href: "/team", keywords: "team staff people mechanics karma pema sonam tashi dechen ugyen careers jobs" },
  { type: "Page", title: "FAQ", subtitle: "Ordering, delivery, sizing, service and returns", href: "/faq", keywords: "faq questions help delivery payment returns warranty sizing test ride" },
  { type: "Page", title: "Terms & Conditions", subtitle: "Terms of sale and use", href: "/terms", keywords: "terms conditions policy privacy returns warranty legal" },
  { type: "Page", title: "Cart", subtitle: "Your selected items", href: "/cart", keywords: "cart basket bag order checkout enquiry" },
  { type: "Page", title: "Deals", subtitle: "Everything on sale, biggest discount first", href: "/shop?deals=1", keywords: "deals sale offers discount cheap promotion clearance" },
  { type: "Page", title: "Bikes", subtitle: "Trek mountain, road, gravel, hybrid and electric bikes", href: "/bikes", keywords: "bikes bicycles trek road gravel hybrid city commuter mountain mtb hardtail trail electric ebike e-bike" },
  ...bikeCategoryList.map<SearchItem>((c) => ({
    type: "Page",
    title: bikeShopCategory(c.name),
    subtitle: `Trek · ${bikes.filter((b) => b.category === c.name).length} bikes`,
    href: `/bikes?type=${c.slug}`,
    keywords: `${c.name} bikes bicycles trek ${c.slug}${c.slug === "electric" ? " ebike e-bike pedal assist" : c.slug === "mountain" ? " mtb hardtail trail full suspension enduro" : c.slug === "hybrid" ? " city commuter urban comfort fitness" : c.slug === "gravel" ? " adventure touring bikepacking" : " tarmac endurance aero"}`,
  })),
];

export const searchIndex: SearchItem[] = [
  ...bikes.map<SearchItem>((b) => ({
    type: "Bike",
    title: `Trek ${b.name}`,
    subtitle: `${bikeShopCategory(b.category)} · Trek · ${formatPrice(b.price.nu)}`,
    href: `/bikes/${b.slug}`,
    image: b.images[0]?.src,
    keywords: ["trek bike bicycle", b.category, ...(b.colors ?? []).map((c) => c.name), ...(b.sizes ?? []), b.category === "Electric" ? "ebike e-bike electric" : ""].join(" "),
    text: b.overview,
  })),
  ...shopProducts.map<SearchItem>((p) => ({
    type: "Product",
    title: p.name,
    subtitle: `${p.category} · ${p.brand} · ${formatPrice(effectivePrice(p))}`,
    href: `/shop/${productSlug(p)}`,
    image: p.images[0],
    keywords: [p.category, p.brand, ...p.colors, ...p.sizes, p.badge ?? "", p.featured ? "featured" : "", p.salePrice ? "sale discount offer" : ""].join(" ") + electric(`${p.name} ${p.category}`),
  })),
  ...blogPosts.map<SearchItem>((post) => ({
    type: "Article",
    title: post.title,
    subtitle: `Blog · ${formatPostDate(post.date)}`,
    href: `/blog/${post.slug}`,
    image: post.image,
    keywords: `${post.author} blog article`,
    text: `${post.excerpt} ${post.content.map(blockText).join(" ")}`,
  })),
  ...filterCategories.map<SearchItem>((c) => {
    const count = c === "Featured" ? shopItems.filter((i) => i.featured).length : shopItems.filter((i) => i.category === c).length;
    return { type: "Category", title: c, subtitle: `Shop category · ${count} products`, href: `/shop?category=${encodeURIComponent(c)}`, keywords: "category" };
  }),
  ...filterBrands.map<SearchItem>((b) => ({
    type: "Brand",
    title: b,
    subtitle: `Brand · ${shopItems.filter((i) => i.brand === b).length} bikes`,
    href: "/bikes",
    keywords: "brand",
  })),
  ...pages,
];

/** Lower-case and strip accents/punctuation; hyphens join words so "E-Bike" becomes "ebike" */
const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/-/g, "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ");

// Ignore one-letter words (unless that is all the user typed)
const tokensOf = (q: string) => {
  const all = normalize(q).split(/\s+/).filter(Boolean);
  const long = all.filter((t) => t.length > 1);
  return long.length ? long : all;
};

export type SearchResult = SearchItem & { score: number; snippet?: string };

/** Every word of the query must appear somewhere; title matches rank highest. */
export function search(query: string): SearchResult[] {
  const tokens = tokensOf(query);
  if (!tokens.length) return [];

  const results: SearchResult[] = [];
  for (const item of searchIndex) {
    const title = normalize(item.title);
    const meta = normalize(`${item.subtitle} ${item.keywords}`);
    const body = item.text ? normalize(item.text) : "";

    let score = 0;
    let ok = true;
    for (const t of tokens) {
      if (title.split(/\s+/).some((w) => w.startsWith(t))) score += 30;
      else if (title.includes(t)) score += 20;
      else if (meta.includes(t)) score += 10;
      else if (body.includes(t)) score += 3;
      else {
        ok = false;
        break;
      }
    }
    if (!ok) continue;
    if (title === tokens.join(" ")) score += 50;

    results.push({ ...item, score, snippet: item.text ? snippet(item.text, tokens) : undefined });
  }
  return results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
}

/** ~140 characters of text around the first matching word */
function snippet(text: string, tokens: string[]) {
  const lower = text.toLowerCase();
  const at = tokens.map((t) => lower.indexOf(t)).filter((i) => i >= 0).sort((a, b) => a - b)[0];
  if (at === undefined) return text.slice(0, 140) + (text.length > 140 ? "…" : "");
  const start = Math.max(0, at - 50);
  return `${start > 0 ? "…" : ""}${text.slice(start, start + 140).trim()}${start + 140 < text.length ? "…" : ""}`;
}

/** Suggestions shown before typing */
export const popularSearches = ["Trek", "Mountain", "E-Bike", "Gravel", "Helmet", "Brakes", "Sale", "Dochula", "Service", "WhatsApp"];
export const browseCategories = filterCategories.filter((c) => c !== "Featured");
