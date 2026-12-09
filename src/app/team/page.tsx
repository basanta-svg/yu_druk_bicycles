import type { Metadata } from "next";
import { ShopProvider } from "@/components/home/ShopContext";
import SiteHeader from "@/components/home/SiteHeader";
import SiteFooter from "@/components/home/SiteFooter";
import Reveal from "@/components/home/Reveal";
import UtilityBar from "@/components/about/UtilityBar";
import PageTitle from "@/components/about/PageTitle";
import TeamCard from "@/components/team/TeamCard";
import { MailIcon } from "@/components/icons";
import { team } from "@/data/team";
import { CONTACT } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the mechanics, fitters and riders behind YuDruk Bicycle in Thimphu.",
};

const values = [
  { title: "Riders first", text: "We ride the same roads you do, so our advice comes from real kilometres — not a catalogue." },
  { title: "Built properly", text: "Every bike is assembled, tuned and test-ridden in our workshop before it's yours." },
  { title: "Here after the sale", text: "Free first service, honest repairs and help whenever something doesn't feel right." },
];

export default function TeamPage() {
  return (
    <ShopProvider>
      <div className="font-display text-black">
        <UtilityBar />
        <SiteHeader variant="solid" active="About" />
        <main>
          <PageTitle title="Our Team" image="1541625602330-2277a4c46182" />

          {/* Intro + values */}
          <section className="section-y">
            <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
              <Reveal>
                <p className="eyebrow">The people behind the bikes</p>
                <h2 className="t-h2 mt-4">
                  Mechanics,
                  <br />
                  fitters & riders
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="t-body font-sans text-neutral-600">
                  YuDruk Bicycle is a small team that loves riding in Bhutan. Between us we build, fit, fix and ride bikes every day — and we&apos;re always happy to talk
                  about yours.
                </p>
                <ul className="mt-10 grid gap-6 sm:grid-cols-3">
                  {values.map((v) => (
                    <li key={v.title} className="border-t-2 border-accent pt-4">
                      <p className="t-h5">{v.title}</p>
                      <p className="mt-2 font-sans text-[14px] leading-6 text-neutral-600">{v.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>

          {/* Team grid */}
          <section aria-labelledby="team-heading" className="pb-[clamp(64px,8vw,110px)]">
            <div className="container-x">
              <h2 id="team-heading" className="sr-only">
                Team members
              </h2>
              <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {team.map((m, i) => (
                  <Reveal key={m.slug} delay={(i % 3) * 120}>
                    <TeamCard member={m} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Join us */}
          <section className="bg-black text-white">
            <div className="container-x flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-16">
              <div className="max-w-xl">
                <p className="eyebrow text-white/60">Careers</p>
                <h2 className="t-h3 mt-3">Want to join the team?</h2>
                <p className="t-body mt-4 font-sans text-white/70">
                  We&apos;re always keen to meet mechanics and riders who love bikes. Send us a short note about yourself.
                </p>
              </div>
              <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Joining the YuDruk team")}`} className="btn btn-primary self-start hover:bg-white hover:text-black md:self-auto">
                <MailIcon size={16} /> Email us
              </a>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </ShopProvider>
  );
}
