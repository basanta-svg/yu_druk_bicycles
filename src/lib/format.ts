// Shared formatting helpers

/** Formats a price in Bhutanese Ngultrum, e.g. 45000 -> "Nu. 45,000" */
export function formatPrice(price: number): string {
  return `Nu. ${price.toLocaleString("en-IN")}`;
}

/**
 * Builds a full Unsplash image URL from a photo id like "1485965120184-e220f721d03e".
 * Local files ("/images/bikes/….jpg", e.g. the Trek bike photos) are returned unchanged.
 */
export function unsplash(id: string): string {
  if (id.startsWith("/")) return id;
  return `https://images.unsplash.com/photo-${id}`;
}
