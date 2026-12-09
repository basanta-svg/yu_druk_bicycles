// What the "Add to cart" popup on product cards needs, built the same way for shop products and Trek bikes,
// so the cart gets the same id / name / options as the product pages' own Add to cart.
import type { Bike, BikeColor } from "./bikes";
import { effectivePrice, isInStock, productSlug, shopColors, type ShopProduct } from "./shop";
import { formatPrice } from "@/lib/format";

export type QuickAddItem = {
  cartId: string;
  name: string; // name in the cart
  brand: string;
  image: string;
  price: number; // unit price added to the cart
  priceLabel: string; // price as shown on the card (sale price or range)
  oldPriceLabel?: string;
  href: string;
  inStock: boolean;
  colors: BikeColor[]; // empty = no colour choice
  sizes: string[]; // empty = no size choice
};

export function quickAddFromShop(p: ShopProduct): QuickAddItem {
  return {
    cartId: `shop-${p.id}`,
    name: p.name,
    brand: p.brand,
    image: p.images[0],
    price: effectivePrice(p),
    priceLabel:
      p.priceMax !== undefined && p.salePrice === undefined
        ? `${formatPrice(p.price)} – ${formatPrice(p.priceMax)}`
        : formatPrice(effectivePrice(p)),
    oldPriceLabel: p.salePrice !== undefined ? formatPrice(p.price) : undefined,
    href: `/shop/${productSlug(p)}`,
    inStock: isInStock(p),
    // Like the product page: a single colour is not a choice (and isn't stored on the cart line)
    colors: p.colors.length > 1 ? p.colors.map((c) => ({ name: c, swatch: [shopColors[c]] })) : [],
    sizes: [...p.sizes],
  };
}

export function quickAddFromBike(b: Bike): QuickAddItem {
  return {
    cartId: `trek-${b.id}`,
    name: `Trek ${b.name}`,
    brand: "Trek",
    image: b.images[0].src,
    price: b.price.nu,
    priceLabel: formatPrice(b.price.nu),
    href: `/bikes/${b.slug}`,
    inStock: b.inStock,
    colors: b.colors ?? [],
    sizes: b.sizes ?? [],
  };
}
