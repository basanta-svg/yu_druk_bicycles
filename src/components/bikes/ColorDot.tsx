import type { BikeColor } from "@/data/bikes";

// Round colour swatch for a Trek colour: one colour, or two-tone (top / bottom half) like Trek's own swatches
export default function ColorDot({ color, className = "h-3 w-3" }: { color: BikeColor; className?: string }) {
  const [top, bottom] = color.swatch;
  return (
    <span
      className={`block shrink-0 rounded-full border border-black/15 ${className}`}
      style={{ background: bottom ? `linear-gradient(to bottom, ${top} 50%, ${bottom} 50%)` : top }}
    />
  );
}
