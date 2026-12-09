"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { QuickAddItem } from "@/data/quickAdd";
import { unsplash } from "@/lib/format";
import { useShop } from "@/components/home/ShopContext";
import { BagIcon, CloseIcon, PlusIcon } from "@/components/icons";
import ColorDot from "@/components/bikes/ColorDot";
import QtyStepper from "@/components/QtyStepper";

const sizeClass = (selected: boolean) =>
  `uppercase flex h-9 min-w-11 items-center justify-center border-[1.5px] px-3 text-[11px] font-medium transition-colors duration-300 ${
    selected ? "border-accent bg-accent text-white" : "border-neutral-300 hover:border-accent"
  }`;

// Square "+" Add to cart button for product cards. Opens a popup to pick colour / size / quantity, then adds to the cart.
export default function QuickAddButton({ item, className }: { item: QuickAddItem; className: string }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Add ${item.name} to cart`}
        aria-haspopup="dialog"
        title="Add to cart"
        className={className}
      >
        <PlusIcon size={15} />
      </button>
      {open &&
        createPortal(
          <QuickAddDialog
            item={item}
            onClose={() => {
              setOpen(false);
              buttonRef.current?.focus();
            }}
          />,
          document.body,
        )}
    </>
  );
}

function QuickAddDialog({ item, onClose }: { item: QuickAddItem; onClose: () => void }) {
  const { addToCart } = useShop();
  // Pre-pick an option only when there is just one to choose
  const [color, setColor] = useState(item.colors.length === 1 ? item.colors[0].name : undefined);
  const [size, setSize] = useState(item.sizes.length === 1 ? item.sizes[0] : undefined);
  const [qty, setQty] = useState(1);
  const panelRef = useRef<HTMLDivElement>(null);

  const needColor = item.colors.length > 0 && !color;
  const needSize = item.sizes.length > 0 && !size;
  const missing = needColor && needSize ? "Select colour & size" : needColor ? "Select a colour" : needSize ? "Select a size" : null;

  // Esc closes, page behind doesn't scroll, focus moves into the popup
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  const onAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    addToCart(
      { id: item.cartId, name: item.name, image: item.image, price: item.price, href: item.href },
      qty,
      { color, size },
      e.currentTarget,
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Choose options for ${item.name}`}
        tabIndex={-1}
        className="relative max-h-[90vh] w-full overflow-y-auto bg-white p-6 font-display shadow-2xl outline-none sm:max-w-[460px]"
      >
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center transition-colors duration-300 hover:text-accent">
          <CloseIcon size={18} />
        </button>

        {/* Product */}
        <div className="flex gap-4 pr-8">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-card">
            <Image src={unsplash(item.image)} alt="" fill sizes="80px" className="object-cover" />
          </div>
          <div className="min-w-0">
            <p className="eyebrow">{item.brand}</p>
            <h2 className="mt-1 text-[13px] leading-snug font-semibold uppercase">{item.name}</h2>
            <p className="mt-2 text-[15px] font-semibold">
              {item.priceLabel}
              {item.oldPriceLabel && <span className="ml-2 text-[13px] font-normal text-muted line-through">{item.oldPriceLabel}</span>}
            </p>
          </div>
        </div>

        {/* Options */}
        <div className="mt-6 space-y-5 border-t border-neutral-200 pt-5">
          {item.colors.length > 0 && (
            <fieldset>
              <legend className="uppercase text-[10px]">
                Color: <span className="text-muted">{color ?? "—"}</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    aria-pressed={c.name === color}
                    aria-label={c.name}
                    title={c.name}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] transition-colors duration-300 ${
                      c.name === color ? "border-accent" : "border-transparent hover:border-neutral-400"
                    }`}
                  >
                    <ColorDot color={c} className="h-6 w-6" />
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          {item.sizes.length > 0 && (
            <fieldset>
              <legend className="uppercase text-[10px]">
                Size: <span className="text-muted">{size ?? "—"}</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.sizes.map((s) => (
                  <button key={s} type="button" onClick={() => setSize(s)} aria-pressed={s === size} className={sizeClass(s === size)}>
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          <div>
            <p className="uppercase text-[10px]">Quantity</p>
            <QtyStepper value={qty} onChange={setQty} label={`Quantity for ${item.name}`} className="mt-3 h-[46px] w-[140px]" />
          </div>
        </div>

        {/* Actions */}
        <button
          type="button"
          onClick={onAdd}
          disabled={!!missing}
          className="btn btn-primary mt-6 h-[50px] w-full justify-center disabled:pointer-events-none disabled:opacity-40"
        >
          {missing ?? "Add to cart"} {!missing && <BagIcon size={16} />}
        </button>
        <Link href={item.href} className="uppercase mt-4 block text-center text-[10px] text-muted transition-colors duration-300 hover:text-accent">
          View full details
        </Link>
      </div>
    </div>
  );
}
