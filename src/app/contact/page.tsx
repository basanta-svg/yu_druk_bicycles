import type { Metadata } from "next";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import Reveal from "@/components/home/Reveal";
import UtilityBar from "@/components/about/UtilityBar";
import PageTitle from "@/components/about/PageTitle";
import ContactDetails from "@/components/contact/ContactDetails";
import ContactForm from "@/components/contact/ContactForm";
import ShopMap from "@/components/contact/ShopMap";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Call, WhatsApp or visit YuDruk Bicycles on Norzin Lam, Thimphu. Send us a message about bikes, service or orders.",
};

// Contact page: banner, details + form, map
export default function ContactPage() {
  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="Contact" />
        <main>
          <PageTitle title="Contact Us" image="1534787238916-9ba6764efd4f" />
          <section className="section-y">
            <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
              <Reveal>
                <ContactDetails />
              </Reveal>
              <Reveal delay={120}>
                <ContactForm />
              </Reveal>
            </div>
          </section>
          <ShopMap />
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
