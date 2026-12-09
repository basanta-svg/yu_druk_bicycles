import type { Metadata } from "next";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import UtilityBar from "@/components/about/UtilityBar";
import PageTitle from "@/components/about/PageTitle";
import FaqView from "@/components/faq/FaqView";
import { ChatIcon, MailIcon } from "@/components/icons";
import { CONTACT, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about ordering, payment, delivery, bike sizing, test rides, servicing, returns and warranty at YuDruk Bicycle.",
};

export default function FaqPage() {
  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="About" />
        <main>
          <PageTitle title="FAQ" image="1559348349-86f1f65817fe" />
          <section className="section-y">
            <div className="container-x">
              <div className="mb-14 max-w-2xl">
                <p className="eyebrow">Help centre</p>
                <h2 className="t-h2 mt-4">Questions & answers</h2>
                <p className="t-body mt-5 font-sans text-neutral-600">Everything about ordering, delivery, bikes, servicing and returns. Can&apos;t find your answer? Ask us directly.</p>
              </div>
              <FaqView />
            </div>
          </section>

          {/* Still have questions */}
          <section className="bg-black text-white">
            <div className="container-x flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
              <div className="max-w-xl">
                <p className="eyebrow text-white/60">Still have questions?</p>
                <h2 className="t-h3 mt-3">We&apos;re happy to help</h2>
                <p className="t-body mt-4 font-sans text-white/70">Message us on WhatsApp or send an email — we usually reply within the day.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={whatsappLink("Hi YuDruk Bicycles, I have a question: ")} target="_blank" rel="noopener noreferrer" className="btn btn-primary hover:bg-white hover:text-black">
                  <ChatIcon size={16} /> WhatsApp us
                </a>
                <a href={`mailto:${CONTACT.email}`} className="btn btn-outline text-white">
                  <MailIcon size={16} /> Email us
                </a>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
