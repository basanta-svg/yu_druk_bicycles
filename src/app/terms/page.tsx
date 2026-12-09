import type { Metadata } from "next";
import Link from "next/link";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import UtilityBar from "@/components/about/UtilityBar";
import PageTitle from "@/components/about/PageTitle";
import { formatPostDate } from "@/data/blog";
import { CONTACT } from "@/data/site";
import { termsSections, termsUpdated } from "@/data/terms";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms for using the YuDruk Bicycle website and buying products and services from us.",
};

export default function TermsPage() {
  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="About" />
        <main>
          <PageTitle title="Terms & Conditions" image="1534787238916-9ba6764efd4f" />
          <section className="section-y">
            <div className="container-x grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
              {/* Table of contents */}
              <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
                <p className="eyebrow">On this page</p>
                <ol className="mt-4 space-y-1 border-l border-neutral-200">
                  {termsSections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="uppercase -ml-px flex gap-3 border-l-2 border-transparent py-1.5 pl-4 text-[11px] transition-colors duration-300 hover:border-accent hover:text-accent"
                      >
                        <span className="text-muted">{String(i + 1).padStart(2, "0")}</span>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              {/* Terms */}
              <article className="max-w-3xl">
                <p className="uppercase tracking-[0.3px] text-[10px] text-muted">
                  Last updated: <time dateTime={termsUpdated}>{formatPostDate(termsUpdated)}</time>
                </p>
                <div className="mt-8 space-y-12">
                  {termsSections.map((s, i) => (
                    <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28">
                      <h2 id={`${s.id}-title`} className="t-h4 flex gap-4">
                        <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                        {s.title}
                      </h2>
                      <div className="mt-4 space-y-4 font-sans text-[15px] leading-7 text-neutral-600">
                        {s.paragraphs.map((p) => (
                          <p key={p.slice(0, 24)}>{p}</p>
                        ))}
                        {s.list && (
                          <ul className="space-y-2">
                            {s.list.map((item) => (
                              <li key={item} className="flex gap-3">
                                <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}
                        {s.id === "contact" && (
                          <ul className="space-y-1 text-black">
                            <li>YuDruk Bicycle, {CONTACT.address}</li>
                            <li>
                              Phone / WhatsApp:{" "}
                              <a href={CONTACT.phoneHref} className="underline hover:text-accent">
                                {CONTACT.phoneDisplay}
                              </a>
                            </li>
                            <li>
                              Email:{" "}
                              <a href={`mailto:${CONTACT.email}`} className="underline hover:text-accent">
                                {CONTACT.email}
                              </a>
                            </li>
                            <li>
                              <Link href="/contact" className="underline hover:text-accent">
                                Contact page
                              </Link>
                            </li>
                          </ul>
                        )}
                      </div>
                    </section>
                  ))}
                </div>
              </article>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
