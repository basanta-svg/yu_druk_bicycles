// Shared cart, saved in localStorage so every page (and every open tab) sees the same items.
// Components read it through useSyncExternalStore (see ShopContext).

export type CartProduct = {
  id: string; // unique per product, e.g. "shop-12" or "p3"
  name: string;
  image: string; // Unsplash photo id, or a local path like "/images/bikes/….jpg"
  price: number; // unit price
  href?: string; // product page, if there is one
};

export type CartItem = CartProduct & {
  key: string; // product + chosen options
  qty: number;
  color?: string;
  size?: string;
};

const STORAGE_KEY = "yudruk-cart-v1";
const listeners = new Set<() => void>();

// Cache the parsed value so getSnapshot returns the same array until the stored text changes
let cachedRaw: string | null = null;
let cachedItems: CartItem[] = [];

function read(): CartItem[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    // storage blocked (private mode etc.) — fall back to the in-memory copy
    return cachedItems;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const parsed = raw ? JSON.parse(raw) : [];
      cachedItems = Array.isArray(parsed) ? parsed : [];
    } catch {
      cachedItems = [];
    }
  }
  return cachedItems;
}

function write(items: CartItem[]) {
  cachedItems = items;
  try {
    cachedRaw = JSON.stringify(items);
    localStorage.setItem(STORAGE_KEY, cachedRaw);
  } catch {
    // ignore: the cart still works for this page view
  }
  listeners.forEach((l) => l());
}

export const cartStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    // Other tabs changing the cart
    const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && listener();
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot: read,
  // During server rendering the cart is unknown; null lets the cart page avoid an "empty" flash
  getServerSnapshot: (): CartItem[] | null => null,

  add(product: CartProduct, qty = 1, options: { color?: string; size?: string } = {}) {
    const key = [product.id, options.color, options.size].filter(Boolean).join("|");
    const items = read();
    const existing = items.find((i) => i.key === key);
    write(
      existing
        ? items.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
        : [...items, { ...product, ...options, key, qty }],
    );
  },
  setQty(key: string, qty: number) {
    write(qty < 1 ? read().filter((i) => i.key !== key) : read().map((i) => (i.key === key ? { ...i, qty } : i)));
  },
  remove(key: string) {
    write(read().filter((i) => i.key !== key));
  },
  clear() {
    write([]);
  },
};
