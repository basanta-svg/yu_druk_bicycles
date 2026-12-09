// Placeholder content for the homepage. Images are Unsplash photo ids (see unsplash() in lib/format.ts).

import { effectivePrice, isInStock, productSlug, shopColors, shopProducts } from "./shop";
import { getBike } from "./bikes";
import { bikeShopCategory } from "./catalogue";
import { quickAddFromBike, quickAddFromShop, type QuickAddItem } from "./quickAdd";

type NavLink = { label: string; href: string };

// A nav item is a page link (optionally with sub-links), or a label without a page that only opens its sub-links (Bikes)
export type NavItem = {
  label: string;
  menuOnly?: boolean; // shown in the side menu (☰) only, not in the desktop header bar
} & ({ href: string; children?: NavLink[] } | { href?: undefined; children: NavLink[] });

export const homeNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    menuOnly: true,
    children: [
      { label: "About Us", href: "/about" },
      { label: "Our Team", href: "/team" },
      { label: "FAQ", href: "/faq" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
  { label: "Shop", href: "/shop" },
  { label: "Bikes", href: "/bikes" },
  { label: "Servicing", href: "/service" },
  { label: "Blog", href: "/blog", menuOnly: true },
  { label: "Contact", href: "/contact" },
];

export type HeroSlide = {
  eyebrow: string;
  title: [string, string, string];
  text: string;
  image: string;
};

export const heroSlides: HeroSlide[] = [
  {
    eyebrow: "New season 2026",
    title: ["Ride", "Beyond", "Limits"],
    text: "Lightweight road machines built for long climbs and fast descents. Find the bike that keeps up with you.",
    image: "1511994298241-608e28f14fde",
  },
  {
    eyebrow: "Trail collection",
    title: ["Built For", "The Wild", "Side"],
    text: "Full suspension and hardtail mountain bikes tuned for roots, rocks and mountain switchbacks.",
    image: "1544191696-102dbdaeeaa0",
  },
  {
    eyebrow: "Adventure ready",
    title: ["Every Road", "Is An", "Invitation"],
    text: "Gravel and touring bikes with room for bags, wide tyres and the weekend you have been planning.",
    image: "1471506480208-91b3a4cc78be",
  },
];

export type CategoryTile = {
  eyebrow: string;
  title: [string, string];
  image: string;
  theme: "grey" | "orange" | "black" | "photo"; // overlay tint over the photo
  href: string;
  cta?: string; // link text, defaults to "Explore Collection"
};

export const categoryTiles: CategoryTile[] = [
  { eyebrow: "All bike types", title: ["Our", "Bikes"], image: "1532298229144-0ec0c57515c7", theme: "grey", href: "/bikes" },
  { eyebrow: "Workshop", title: ["Bike", "Servicing"], image: "1687203627800-da3fb4db92eb", theme: "orange", href: "/service", cta: "Book a Service" },
  { eyebrow: "Protection", title: ["Helmets", "& Gear"], image: "1603903824200-2c6927fd4b03", theme: "black", href: "/shop?category=Helmets" },
  { eyebrow: "Components", title: ["Bike", "Parts"], image: "1684166472907-e17eec7e9475", theme: "photo", href: "/shop" },
];

// Homepage product card data. Built from the shop catalogue so every card opens a real product page.
export type Product = {
  id: string; // cart id, shared with the shop cards ("shop-<id>")
  href: string; // product page
  name: string;
  brand: string;
  category: string;
  isBike: boolean; // Trek bike: the card links to the bike page (size and colour are chosen there)
  price: number; // price the customer pays
  oldPrice?: number; // regular price, struck through when on sale
  priceMax?: number; // variable products: shown as a range, card links to the options
  badge?: "New" | "Sale";
  inStock: boolean;
  images: string[];
  colors: string[]; // CSS backgrounds for the swatch dots (two-tone = split top / bottom)
  quickAdd: QuickAddItem; // what the card's "Add to cart" popup offers
};

const fromShop = (id: number): Product => {
  const p = shopProducts.find((sp) => sp.id === id);
  if (!p) throw new Error(`Homepage product ${id} is missing from the shop catalogue`);
  return {
    id: `shop-${p.id}`,
    href: `/shop/${productSlug(p)}`,
    name: p.name,
    brand: p.brand,
    category: p.category,
    isBike: false,
    price: effectivePrice(p),
    oldPrice: p.salePrice !== undefined ? p.price : undefined,
    priceMax: p.priceMax,
    badge: p.badge === "Sold" ? undefined : p.badge,
    inStock: isInStock(p),
    images: p.images,
    colors: p.colors.map((c) => shopColors[c]),
    quickAdd: quickAddFromShop(p),
  };
};

const fromBike = (slug: string): Product => {
  const b = getBike(slug);
  if (!b) throw new Error(`Homepage bike ${slug} is missing from bikes.ts`);
  return {
    id: `trek-${b.id}`,
    href: `/bikes/${b.slug}`,
    name: b.name,
    brand: "Trek",
    category: bikeShopCategory(b.category),
    isBike: true,
    price: b.price.nu,
    inStock: b.inStock,
    images: b.images.map((p) => p.src),
    colors: (b.colors ?? []).map(({ swatch: [top, bottom] }) => (bottom ? `linear-gradient(to bottom, ${top} 50%, ${bottom} 50%)` : top)),
    quickAdd: quickAddFromBike(b),
  };
};

// "Find your kind of ride" slider: one tile per Trek bike category (slug matches bikeCategoryList in bikes.ts).
// Photos zoom-checked for readable brand text (bikes small in frame); gravel is a CC0 Wikimedia photo (no credit needed);
// Electric is a graphic tile with no photo.
export const bikeTypeCards: { slug: string; tagline: string; image?: string; imageAlt?: string }[] = [
  {
    slug: "mountain",
    tagline: "Trail · Enduro · Hardtail",
    image: "1508789454646-bef72439f197",
    imageAlt: "Mountain biker looking out over alpine peaks",
  },
  {
    slug: "road",
    tagline: "Tarmac · Endurance · Aero",
    image: "1471506480208-91b3a4cc78be",
    imageAlt: "Cyclist riding a winding mountain road",
  },
  {
    slug: "gravel",
    tagline: "Gravel · Adventure · Touring",
    image: "/images/bikes/gravel-bike-hilltop.jpg",
    imageAlt: "Gravel bike on a hilltop above a valley",
  },
  {
    slug: "hybrid",
    tagline: "Commute · Fitness · Comfort",
    image: "1559348349-86f1f65817fe",
    imageAlt: "Black city bike against a concrete wall",
  },
  {
    slug: "electric",
    tagline: "Pedal assist",
  },
];

export const productFilters = ["All", "Bikes", "Headsets", "Clothing"] as const;
export type ProductFilter = (typeof productFilters)[number];

// "Simply Explore" — shop product ids, in display order
// Featured products mix parts & gear with Trek bikes
export const exploreProducts: Product[] = [
  fromShop(20),
  fromBike("marlin-6-gen-3"),
  fromShop(38),
  fromShop(21),
  fromShop(44),
  fromBike("fx-plus-1"),
  fromShop(39),
  fromBike("checkpoint-alr-3-gen-3"),
];

// "On Sale" — products with a sale price in the shop
export const saleProducts: Product[] = [35, 18, 15, 28].map(fromShop);

// When the "On Sale" deals close (Bhutan time, UTC+6). Change this to run a new sale.
export const SALE_ENDS_AT = "2026-10-31T23:59:59+06:00";

export const footerColumns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Information",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Bike Servicing", href: "/service" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Shop",
    links: [
      { label: "All Bikes", href: "/bikes" },
      { label: "Shop", href: "/shop" },
    ],
  },
  {
    title: "About Us",
    links: [
      { label: "Our Team", href: "/team" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Our Policy",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];
