"use client";

import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { cartStore, type CartItem, type CartProduct } from "@/lib/cartStore";
import { CloseIcon } from "@/components/icons";
import CartDrawer from "@/components/cart/CartDrawer";

export type { CartItem, CartProduct };

// Cart (shared via localStorage), the slide-in cart panel and the "Added to cart" toast.
type ShopState = {
  items: CartItem[];
  ready: boolean; // false during server render / before the stored cart is read
  cartCount: number;
  subtotal: number;
  // `origin` = the clicked button; a dot flies from it to the header cart
  addToCart: (product: CartProduct, qty?: number, options?: { color?: string; size?: string }, origin?: Element | null) => void;
  setQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  openCart: () => void; // slide-in cart panel (header cart button)
};

const ShopContext = createContext<ShopState | null>(null);

// Orange dot that flies from the clicked button to the header cart, which then bumps.
function flyDotToCart(origin: Element) {
  const target = document.querySelector("[data-cart-target]");
  if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const from = origin.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const size = 14;
  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);

  const dot = document.createElement("span");
  dot.setAttribute("aria-hidden", "true");
  dot.style.cssText = `position:fixed;z-index:100;pointer-events:none;border-radius:9999px;background:#039ABF;width:${size}px;height:${size}px;left:${
    from.left + from.width / 2 - size / 2
  }px;top:${from.top + from.height / 2 - size / 2}px`;
  document.body.appendChild(dot);

  const flight = dot.animate(
    [
      { transform: "translate(0,0) scale(1.6)", opacity: 1 },
      { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 60}px) scale(1)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px,${dy}px) scale(0.5)`, opacity: 0.9 },
    ],
    { duration: 700, easing: "cubic-bezier(0.5, 0, 0.75, 0.4)" },
  );
  flight.onfinish = () => {
    dot.remove();
    target.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }],
      { duration: 350, easing: "ease-out" },
    );
  };
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const items = snapshot ?? [];
  const [toast, setToast] = useState<{ name: string; id: number } | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const closeCart = useCallback(() => setCartOpen(false), []);

  // Hide the toast after a few seconds
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const value: ShopState = {
    items,
    ready: snapshot !== null,
    cartCount: items.reduce((n, i) => n + i.qty, 0),
    subtotal: items.reduce((sum, i) => sum + i.qty * i.price, 0),
    addToCart: (product, qty, options, origin) => {
      cartStore.add(product, qty, options);
      if (origin) flyDotToCart(origin);
      setToast({ name: product.name, id: Date.now() });
    },
    setQty: cartStore.setQty,
    removeItem: cartStore.remove,
    clearCart: cartStore.clear,
    openCart: () => {
      setToast(null);
      setCartOpen(true);
    },
  };

  return (
    <ShopContext.Provider value={value}>
      {children}

      <CartDrawer open={cartOpen} onClose={closeCart} items={items} subtotal={value.subtotal} setQty={cartStore.setQty} removeItem={cartStore.remove} />

      {/* "Added to cart · View cart" toast */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-[90] flex justify-center px-4 sm:bottom-6">
        {toast && (
          <div
            key={toast.id}
            role="status"
            className="uppercase pointer-events-auto flex items-center gap-4 rounded-[17px] bg-black py-3 pr-3 pl-5 font-display text-[11px] text-white shadow-xl"
          >
            <span className="max-w-[46vw] truncate sm:max-w-xs">
              <span className="text-accent">✓</span> {toast.name} added to cart
            </span>
            <button type="button" onClick={value.openCart} className="uppercase shrink-0 font-semibold text-accent transition-colors duration-300 hover:text-white">
              View cart
            </button>
            <button type="button" onClick={() => setToast(null)} aria-label="Dismiss" className="text-white/60 hover:text-white">
              <CloseIcon size={14} />
            </button>
          </div>
        )}
      </div>
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
}
