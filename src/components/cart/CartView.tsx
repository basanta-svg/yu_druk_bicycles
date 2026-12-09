"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cartEnquiryMessage, whatsappLink } from "@/data/site";
import { formatPrice, unsplash } from "@/lib/format";
import { useShop } from "@/components/home/ShopContext";
import QtyStepper from "@/components/QtyStepper";
import { BagIcon, ChatIcon, CloseIcon } from "@/components/icons";

const FADE_MS = 300;

// Cart table (stacked cards on mobile), totals and the WhatsApp enquiry button
export default function CartView() {
  const { items, ready, subtotal, setQty, removeItem, clearCart } = useShop();
  const [fading, setFading] = useState<Set<string>>(new Set());
  const [clearing, setClearing] = useState(false);

  // Fade every row out, then empty the cart
  const clearAll = () => {
    setClearing(true);
    setTimeout(() => {
      clearCart();
      setClearing(false);
    }, FADE_MS);
  };

  // Fade the row out, then remove it
  const remove = (key: string) => {
    setFading((s) => new Set(s).add(key));
    setTimeout(() => {
      removeItem(key);
      setFading((s) => {
        const next = new Set(s);
        next.delete(key);
        return next;
      });
    }, FADE_MS);
  };

  // Stored cart not read yet (first paint) — keep the space without flashing "empty"
  if (!ready) return <div className="min-h-[300px]" aria-busy="true" />;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 text-center md:py-24">
        <BagIcon size={56} strokeWidth={1} className="text-muted" />
        <h1 className="t-h4 mt-6">Your cart is currently empty</h1>
        <Link href="/shop" className="btn btn-outline mt-8 px-[22px] py-3">
          Return to shop
        </Link>
      </div>
    );
  }

  const message = cartEnquiryMessage(
    items.map((i) => ({ name: i.name, qty: i.qty, lineTotal: formatPrice(i.qty * i.price), options: [i.color ?? "", i.size ?? ""] })),
    formatPrice(subtotal),
  );

  const th = "uppercase pb-4 text-[10px] font-semibold";
  const mobileLabel = "uppercase text-[10px] font-semibold md:hidden";

  return (
    <>
      <h1 className="sr-only">Cart</h1>

      <table className="block w-full text-left md:table">
        <thead className="hidden md:table-header-group">
          <tr className="border-b border-neutral-200">
            <th className={`${th} w-10`}>
              <span className="sr-only">Remove</span>
            </th>
            <th className={`${th} w-[84px]`}>
              <span className="sr-only">Image</span>
            </th>
            <th className={th}>Product</th>
            <th className={`${th} w-[160px] text-center`}>Price</th>
            <th className={`${th} w-[200px] text-center`}>Quantity</th>
            <th className={`${th} w-[160px] text-right`}>Subtotal</th>
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {items.map((item) => {
            const options = [item.color, item.size].filter(Boolean).join(" / ");
            return (
              <tr
                key={item.key}
                className={`relative grid grid-cols-[64px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 border-b border-neutral-200 py-5 transition-opacity md:table-row md:h-[95px] md:py-0 ${
                  fading.has(item.key) || clearing ? "opacity-0" : "opacity-100"
                }`}
                style={{ transitionDuration: `${FADE_MS}ms` }}
              >
                {/* Remove: top-right on mobile, first column on desktop */}
                <td className="absolute top-5 right-0 md:static md:table-cell md:align-middle">
                  <button
                    type="button"
                    onClick={() => remove(item.key)}
                    aria-label={`Remove ${item.name} from cart`}
                    className="flex h-7 w-7 items-center justify-center text-muted transition-colors duration-300 hover:text-accent"
                  >
                    <CloseIcon size={16} />
                  </button>
                </td>
                <td className="md:table-cell md:align-middle">
                  <div className="relative h-[60px] w-[60px] overflow-hidden border border-neutral-200 bg-card">
                    <Image src={unsplash(item.image)} alt="" fill sizes="60px" className="object-cover" />
                  </div>
                </td>
                <td className="pr-8 md:table-cell md:pr-4 md:align-middle">
                  {item.href ? (
                    <Link href={item.href} className="uppercase text-[12px] leading-snug font-semibold transition-colors duration-300 hover:text-accent">
                      {item.name}
                    </Link>
                  ) : (
                    <span className="uppercase text-[12px] leading-snug font-semibold">{item.name}</span>
                  )}
                  {options && <p className="uppercase mt-1 text-[10px] text-muted">{options}</p>}
                </td>
                <td className="col-span-2 flex items-center justify-between md:table-cell md:text-center md:align-middle">
                  <span className={mobileLabel}>Price</span>
                  <span className="text-[14px] font-semibold">{formatPrice(item.price)}</span>
                </td>
                <td className="col-span-2 flex items-center justify-between md:table-cell md:align-middle">
                  <span className={mobileLabel}>Quantity</span>
                  <QtyStepper value={item.qty} onChange={(q) => setQty(item.key, q)} label={`Quantity for ${item.name}`} className="h-11 w-[150px] md:mx-auto" />
                </td>
                <td className="col-span-2 flex items-center justify-between md:table-cell md:text-right md:align-middle">
                  <span className={mobileLabel}>Subtotal</span>
                  <span className="text-[14px] font-semibold">{formatPrice(item.qty * item.price)}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={clearAll}
          disabled={clearing}
          className="btn btn-outline px-[22px] py-3 disabled:pointer-events-none disabled:opacity-40"
        >
          <CloseIcon size={14} /> Clear all
        </button>
      </div>

      {/* Totals */}
      <section aria-labelledby="totals-heading" className="mt-16 w-full md:w-1/2">
        <h2 id="totals-heading" className="t-h4">
          Cart totals
        </h2>
        <table className="mt-6 w-full">
          <tbody className="divide-y divide-neutral-200 border-y border-neutral-200">
            <tr>
              <th scope="row" className="uppercase py-4 text-left text-[10px] font-semibold">
                Subtotal
              </th>
              <td className="py-4 text-right text-[14px] font-semibold">{formatPrice(subtotal)}</td>
            </tr>
            <tr>
              <th scope="row" className="uppercase py-4 text-left text-[10px] font-semibold">
                Total
              </th>
              <td className="py-4 text-right text-[14px] font-semibold">{formatPrice(subtotal)}</td>
            </tr>
          </tbody>
        </table>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={items.length === 0}
          className={`btn btn-outline mt-8 w-full px-[22px] py-3 md:w-auto ${items.length === 0 ? "pointer-events-none opacity-40" : ""}`}
        >
          <ChatIcon size={16} /> Enquire on WhatsApp
        </a>
        <p className="mt-4 font-sans text-[14px] text-muted">
          Your cart is sent to us on WhatsApp — we&apos;ll confirm availability and how to pay.
        </p>
      </section>
    </>
  );
}
