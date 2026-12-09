"use client";

import { ArrowRightIcon } from "@/components/icons";

type PaginationProps = {
  current: number;
  total: number;
  onChange: (page: number) => void;
};

// Page list with ellipses for long ranges: 1 2 3 … 9 (current page and its neighbours always shown)
function pageList(current: number, total: number): (number | "…")[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1].filter((p) => p >= 1 && p <= total));
  const sorted = [...pages].sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}

// Left-aligned numbered pagination with a next arrow
export default function Pagination({ current, total, onChange }: PaginationProps) {
  if (total <= 1) return null;
  const box = "flex h-10 min-w-11 items-center justify-center rounded-[12px] border-[1.5px] px-2 text-[14px] font-medium transition-colors duration-300";

  return (
    <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center gap-1 font-display">
      {pageList(current, total).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="px-2 text-[14px] text-muted">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            aria-current={p === current ? "page" : undefined}
            aria-label={`Page ${p}`}
            className={`${box} ${p === current ? "border-accent" : "border-transparent hover:text-accent"}`}
          >
            {String(p).padStart(2, "0")}
          </button>
        ),
      )}
      <button
        type="button"
        onClick={() => onChange(current + 1)}
        disabled={current === total}
        aria-label="Next page"
        className={`${box} border-transparent hover:text-accent disabled:pointer-events-none disabled:opacity-30`}
      >
        <ArrowRightIcon size={16} />
      </button>
    </nav>
  );
}
