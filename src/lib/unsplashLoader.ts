"use client";

type LoaderProps = { src: string; width: number; quality?: number };

// next/image loader: asks Unsplash's CDN for an image at the requested width.
// Local files (e.g. "/images/bikes/marlin-6-gen-3.jpg") are served as they are.
export default function unsplashLoader({ src, width, quality }: LoaderProps) {
  if (src.startsWith("/")) return `${src}?w=${width}`;
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  return url.toString();
}
