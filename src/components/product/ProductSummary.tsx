"use client";

import Link from "next/link";
import { useState } from "react";
import { categoryHref, type ProductDetail } from "@/data/productDetail";
import { effectivePrice, shopColors, type ShopColor, type ShopSize } from "@/data/shop";
import { formatPrice } from "@/lib/format";
import { useShop } from "@/components/home/ShopContext";
import { BagIcon } from "@/components/icons";
import QtyStepper from "@/components/QtyStepper";
import WhatsAppButton from "@/components/WhatsAppButton";
import StockStatus from "@/components/StockStatus";
import SharePopover from "./SharePopover";

type Props = {
  product: ProductDetail;
};

// Right-hand column: name, price, short description, options, purchase row, share, meta
export default function ProductSummary({ product }: Props) {
  const { addToCart } = useShop();
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState<ShopColor | undefined>(product.colors[0]);
  const [size, setSize] = useState<ShopSize | undefined>(product.sizes[0]);

  const cartId = `shop-${product.id}`;
  const soldOut = product.badge === "Sold";
  const hasOptions = product.colors.length > 1 || product.sizes.length > 0;

  // Unit price as shown on the page (sale price, or the range for variable products)
  const priceLabel =
    product.priceMax !== undefined && product.salePrice === undefined
      ? `${formatPrice(product.price)} – ${formatPrice(product.priceMax)}`
      : formatPrice(effectivePrice(product));

  const onAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    addToCart(
      { id: cartId, name: product.name, image: product.images[0], price: effectivePrice(product), href: `/shop/${product.slug}` },
      qty,
      { color: product.colors.length > 1 ? color : undefined, size },
      e.currentTarget,
    );
  };

  return (
    <div className="font-display">
      <h1 className="t-h3">{product.name}</h1>

      {/* Price */}
      <p className="mt-5 text-[20px] font-semibold">
        {product.salePrice !== undefined ? (
          <>
            {formatPrice(product.salePrice)}
            <span className="ml-3 text-[15px] font-normal text-muted line-through">{formatPrice(product.price)}</span>
          </>
        ) : product.priceMax !== undefined ? (
          `${formatPrice(product.price)} – ${formatPrice(product.priceMax)}`
        ) : (
          formatPrice(product.price)
        )}
      </p>

      <StockStatus inStock={!soldOut} temporary className="mt-4 text-[14px]" />

      <p className="mt-6 max-w-[560px] font-sans text-[14px] leading-6 text-neutral-600">{product.shortDesc}</p>

      {/* Options for variable products */}
      {hasOptions && (
        <div className="mt-8 space-y-5">
          {product.colors.length > 1 && (
            <fieldset>
              <legend className="uppercase text-[10px]">
                Color: <span className="text-muted">{color}</span>
              </legend>
              <div className="mt-3 flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    aria-pressed={c === color}
                    aria-label={c}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] transition-colors duration-300 ${
                      c === color ? "border-accent" : "border-transparent hover:border-neutral-400"
                    }`}
                  >
                    <span className="h-6 w-6 rounded-full border border-black/15" style={{ backgroundColor: shopColors[c] }} />
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          {product.sizes.length > 0 && (
            <fieldset>
              <legend className="uppercase text-[10px]">
                Size: <span className="text-muted">{size}</span>
              </legend>
              <div className="mt-3 flex gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    aria-pressed={s === size}
                    className={`flex h-9 w-11 items-center justify-center border-[1.5px] text-[14px] font-medium transition-colors duration-300 ${
                      s === size ? "border-accent bg-accent text-white" : "border-neutral-300 hover:border-accent"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
          )}
        </div>
      )}

      {/* Purchase row */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <QtyStepper value={qty} onChange={setQty} />
        <button type="button" onClick={onAdd} disabled={soldOut} className="btn btn-outline h-[50px] disabled:pointer-events-none disabled:opacity-40">
          {soldOut ? "Sold out" : "Add to cart"} <BagIcon size={16} />
        </button>
        {/* Order / enquire on WhatsApp with the current selection pre-filled */}
        <WhatsAppButton
          name={product.name}
          isBicycle={false}
          quantity={qty}
          color={color}
          price={qty > 1 ? `${priceLabel} each` : priceLabel}
          path={`/shop/${product.slug}`}
          label={soldOut ? "Ask about restock" : undefined}
          className="btn btn-primary h-[50px]"
        />
      </div>

      <SharePopover name={product.name} />

      {/* Meta */}
      <dl className="uppercase mt-8 space-y-2 border-t border-neutral-200 pt-6 text-[10px]">
        <div className="flex gap-2">
          <dt>SKU:</dt>
          <dd className="text-muted">{product.sku}</dd>
        </div>
        <div className="flex gap-2">
          <dt>Availability:</dt>
          <dd className={`font-semibold ${soldOut ? "text-red-600" : "text-green-700"}`}>{soldOut ? "Temporarily out of stock" : "In stock"}</dd>
        </div>
        <div className="flex gap-2">
          <dt>Category:</dt>
          <dd>
            <Link href={categoryHref(product.category)} className="text-muted transition-colors duration-300 hover:text-accent">
              {product.category}
            </Link>
          </dd>
        </div>
        <div className="flex gap-2">
          <dt>Tag:</dt>
          <dd className="text-muted">
            {product.tags.map((t, i) => (
              <span key={t}>
                {i > 0 && ", "}
                <Link href={categoryHref(t)} className="transition-colors duration-300 hover:text-accent">
                  {t}
                </Link>
              </span>
            ))}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt>Brand:</dt>
          {/* Plain text: the shop's Brand filter only offers Trek */}
          <dd className="text-muted">{product.brand}</dd>
        </div>
      </dl>
    </div>
  );
}
