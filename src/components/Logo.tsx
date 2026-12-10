import Image from "next/image";
import whiteLogo from "@/assets/Yu-Druk logo/Yu-Druk-Bicycles-B-white.svg"; // for dark / transparent-over-photo backgrounds
import blackLogo from "@/assets/Yu-Druk logo/Yu-Druk-Bicycles-B-black.svg"; // for the white nav bar

// Yu-Druk Bicycles logo (SVG). `tone="white"` = white "Bicycles" text (dark or hero backgrounds),
// `tone="black"` = dark "Bicycles" text (white backgrounds). Size it with `className` (height).
export default function Logo({ className = "h-10", tone = "white" }: { className?: string; tone?: "white" | "black" }) {
  return (
    <Image
      src={tone === "black" ? blackLogo : whiteLogo}
      alt="Yu-Druk Bicycles"
      unoptimized
      className={`w-auto ${className}`}
    />
  );
}
