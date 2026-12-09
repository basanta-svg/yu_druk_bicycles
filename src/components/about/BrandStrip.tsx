import { partnerLogos } from "@/data/about";

type Mark = (typeof partnerLogos)[number]["mark"];

// Simple geometric glyphs for the made-up partner logos
function LogoMark({ mark }: { mark: Mark }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2 };
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
      {mark === "circle" && <circle cx="12" cy="12" r="8" {...common} />}
      {mark === "ring" && (
        <>
          <circle cx="12" cy="12" r="8" {...common} />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </>
      )}
      {mark === "triangle" && <path d="M12 4 21 20H3Z" {...common} />}
      {mark === "square" && <rect x="5" y="5" width="14" height="14" {...common} />}
      {mark === "diamond" && <path d="M12 3 21 12 12 21 3 12Z" {...common} />}
      {mark === "wave" && <path d="M2 14c3-6 6-6 10 0s7 6 10 0" {...common} />}
      {mark === "bolt" && <path d="M13 2 4 14h7l-1 8 9-12h-7Z" fill="currentColor" />}
    </svg>
  );
}

// Full-width row of 7 placeholder partner logos (scrolls sideways on small screens)
export default function BrandStrip() {
  return (
    <section aria-label="Our partners" className="border-y border-neutral-200 bg-white">
      <ul className="flex overflow-x-auto [scrollbar-width:none]">
        {partnerLogos.map((logo) => (
          <li
            key={logo.name}
            className="flex h-32 min-w-[170px] flex-1 items-center justify-center border-r border-neutral-200 last:border-r-0"
          >
            <span className="uppercase tracking-tight flex items-center gap-2 text-[13px] font-semibold text-neutral-400 transition-colors duration-300 hover:text-black">
              <LogoMark mark={logo.mark} />
              {logo.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
