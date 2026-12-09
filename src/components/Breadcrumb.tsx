import Link from "next/link";

export type Crumb = { label: string; href?: string };

// 10px uppercase trail with orange dividers; the last item is the current page (darker, not linked)
export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="uppercase tracking-[0.3px] flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-muted">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden="true" className="h-3 w-px bg-accent" />}
              {last || !item.href ? (
                <span aria-current={last ? "page" : undefined} className={last ? "text-black" : undefined}>
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="-my-2 inline-block py-2 transition-colors duration-300 hover:text-accent">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
