"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { cartEnquiryMessage, whatsappLink } from "@/data/site";
import { formatPrice, unsplash } from "@/lib/format";
import type { CartItem } from "@/lib/cartStore";
import QtyStepper from "@/components/QtyStepper";
import { BagIcon, ChatIcon, CloseIcon } from "@/components/icons";

type Props = {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  setQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
};

// Cart panel that slides in from the right (half the screen on tablet / desktop, nearly full width on phones).
// Opened by the header cart button; the full /cart page is one click away.
export default function CartDrawer({ open, onClose, items, subtotal, setQty, removeItem }: Props) {
  const panelRef = useRef<HTMLElement>(null);
  const count = items.reduce((n, i) => n + i.qty, 0);

  // Esc closes, page behind doesn't scroll, focus moves into the panel
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, onClose]);

  const message = cartEnquiryMessage(
    items.map((i) => ({ name: i.name, qty: i.qty, lineTotal: formatPrice(i.qty * i.price), options: [i.color ?? "", i.size ?? ""] })),
    formatPrice(subtotal),
  );

  return (
    <>
      <div
        className={`fixed inset-0 z-[85] bg-black/50 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        tabIndex={-1}
        inert={!open}
        className={`fixed inset-y-0 right-0 z-[86] flex w-[92%] flex-col bg-white font-display shadow-2xl outline-none transition-transform duration-300 ease-out sm:w-1/2 sm:min-w-[420px] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
          <h2 className="t-h5 uppercase">
            Your cart <span className="text-muted">({count})</span>
          </h2>
          <button type="button" onClick={onClose} aria-label="Close cart" className="flex h-9 w-9 items-center justify-center transition-colors duration-300 hover:text-accent">
            <CloseIcon size={18} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <BagIcon size={48} strokeWidth={1} className="text-muted" />
            <p className="t-h5 mt-5 uppercase">Your cart is currently empty</p>
            <Link href="/shop" onClick={onClose} className="btn btn-outline mt-7 px-[22px] py-3">
              Return to shop
            </Link>
          </div>
        ) : (
          <>
            {/* Items */}
            <ul className="flex-1 divide-y divide-neutral-200 overflow-y-auto px-6">
              {items.map((item) => {
                const options = [item.color, item.size].filter(Boolean).join(" / ");
                return (
                  <li key={item.key} className="flex gap-4 py-5">
                    <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden border border-neutral-200 bg-card">
                      <Image src={unsplash(item.image)} alt="" fill sizes="72px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        {item.href ? (
                          <Link href={item.href} onClick={onClose} className="uppercase text-[12px] leading-snug font-semibold transition-colors duration-300 hover:text-accent">
                            {item.name}
                          </Link>
                        ) : (
                          <span className="uppercase text-[12px] leading-snug font-semibold">{item.name}</span>
                        )}
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="-mt-1 flex h-7 w-7 shrink-0 items-center justify-center text-muted transition-colors duration-300 hover:text-accent"
                        >
                          <CloseIcon size={14} />
                        </button>
                      </div>
                      {options && <p className="uppercase mt-1 text-[10px] text-muted">{options}</p>}
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <QtyStepper value={item.qty} onChange={(q) => setQty(item.key, q)} label={`Quantity for ${item.name}`} className="h-10 w-[124px]" />
                        <span className="text-[14px] font-semibold">{formatPrice(item.qty * item.price)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Totals + actions */}
            <div className="border-t border-neutral-200 px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="uppercase text-[10px] font-semibold">Subtotal</span>
                <span className="text-[16px] font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <Link href="/cart" onClick={onClose} className="btn btn-outline px-[22px] py-3">
                  View cart
                </Link>
                <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary px-[22px] py-3">
                  <ChatIcon size={16} /> Enquire on WhatsApp
                </a>
              </div>
              <p className="mt-3 font-sans text-[12px] text-muted">Your cart is sent to us on WhatsApp. We&apos;ll confirm availability and how to pay.</p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
