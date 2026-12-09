import type { BlogBlock } from "@/data/blog";

// Renders article content blocks in the site's style
export default function ArticleBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="space-y-6 font-sans text-[16px] leading-8 text-neutral-700">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2 key={i} className="t-h3 pt-6 font-display text-black">
                {b.text}
              </h2>
            );
          case "list":
            return (
              <ul key={i} className="space-y-3">
                {b.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "tip":
            return (
              <aside key={i} className="border-l-[3px] border-accent bg-card px-6 py-5">
                <p className="uppercase font-semibold font-display text-[11px] text-accent">{b.title}</p>
                <p className="mt-2 text-[15px] leading-7">{b.text}</p>
              </aside>
            );
          case "quote":
            return (
              <blockquote key={i} className="uppercase font-medium border-y border-neutral-200 py-8 text-center font-display text-[clamp(1.1rem,1rem+0.6vw,1.5rem)] leading-snug text-black">
                “{b.text}”
              </blockquote>
            );
          default:
            return <p key={i}>{b.text}</p>;
        }
      })}
    </div>
  );
}
