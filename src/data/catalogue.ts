// Everything the Shop page lists: the Trek bikes (bikes.ts) plus the parts & gear catalogue (shop.ts),
// turned into one item shape so filters, sorting and pagination work the same for both.
import { bikeCategoryList, bikes, type Bike, type BikeCategory } from "./bikes";
import {
  discountPercent,
  effectivePrice,
  isInStock,
  isOnSale,
  shopCategories,
  shopColors,
  shopProducts,
  shopSizes,
  type ShopColor,
  type ShopProduct,
  type ShopSize,
} from "./shop";

type Common = {
  key: string;
  name: string;
  category: string; // shop category name, e.g. "Mountain Bikes" or "Helmets"
  brand: string;
  price: number; // price the customer pays (Nu.)
  priceMax?: number; // top of a price range (variable products)
  discount: number; // % off (0 when not on sale)
  onSale: boolean;
  inStock: boolean;
  featured: boolean;
  popularity: number;
  order: number; // "Newest" sort: higher = added later
  colors: ShopColor[]; // colour families for the Color filter
  sizes: ShopSize[]; // S / M / L / XL for the Size filter
};

export type ShopItem = Common & ({ kind: "bike"; bike: Bike } | { kind: "product"; product: ShopProduct });

/** Shop category name for a Trek bike category, e.g. "Mountain" -> "Mountain Bikes" */
export const bikeShopCategory = (c: BikeCategory) => `${c} Bikes`;

/** Brands offered in the Brand filter */
export const filterBrands = ["Trek"] as const;

/** Category filter: Featured, the 5 Trek bike categories, then parts & gear */
export const filterCategories: string[] = [
  "Featured",
  ...bikeCategoryList.map((c) => bikeShopCategory(c.name)),
  ...shopCategories.filter((c) => c !== "Featured"),
];

// Nearest Color-filter family for a swatch colour (Trek's swatch hex values)
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const families = (Object.keys(shopColors) as ShopColor[]).map((name) => ({ name, rgb: rgb(shopColors[name]) }));
function colorFamily(hex: string): ShopColor {
  const c = rgb(hex);
  return families.reduce((best, f) =>
    f.rgb.reduce((d, v, i) => d + (v - c[i]) ** 2, 0) < best.rgb.reduce((d, v, i) => d + (v - c[i]) ** 2, 0) ? f : best,
  ).name;
}

function fromBike(b: Bike, i: number): ShopItem {
  return {
    kind: "bike",
    bike: b,
    key: `trek-${b.id}`,
    name: b.name,
    category: bikeShopCategory(b.category),
    brand: "Trek",
    price: b.price.nu,
    discount: 0,
    onSale: false,
    inStock: b.inStock,
    featured: false,
    popularity: 0,
    order: 1000 + i, // newest additions
    colors: [...new Set((b.colors ?? []).flatMap((c) => c.swatch).map(colorFamily))],
    // Letter sizes only ("XS (27.5" wheel)" -> "XS"); numbered road sizes don't map to S–XL
    sizes: [...new Set((b.sizes ?? []).map((s) => s.split(" ")[0]))].filter((s): s is ShopSize => (shopSizes as readonly string[]).includes(s)),
  };
}

function fromProduct(p: ShopProduct): ShopItem {
  return {
    kind: "product",
    product: p,
    key: `shop-${p.id}`,
    name: p.name,
    category: p.category,
    brand: p.brand,
    price: effectivePrice(p),
    priceMax: p.priceMax,
    discount: discountPercent(p),
    onSale: isOnSale(p),
    inStock: isInStock(p),
    featured: !!p.featured,
    popularity: p.popularity,
    order: p.id,
    colors: p.colors,
    sizes: p.sizes,
  };
}

/** Bikes first, then parts & gear (the "Recommended" order) */
export const shopItems: ShopItem[] = [...bikes.map(fromBike), ...shopProducts.map(fromProduct)];

/** Upper bound for the price slider, rounded up to the next 10,000 */
export const shopPriceMax = Math.ceil(Math.max(...shopItems.map((i) => i.priceMax ?? i.price)) / 10000) * 10000;
