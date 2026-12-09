import { aboutIntro, type IntroItem } from "@/data/about";
import { BikeIcon, ChainIcon, JerseyIcon } from "@/components/icons";
import Reveal from "@/components/home/Reveal";

const icons: Record<IntroItem["icon"], typeof BikeIcon> = {
  bike: BikeIcon,
  chain: ChainIcon,
  jersey: JerseyIcon,
};

// "Simply Explore" intro: heading + 3 icon columns (stack to 1 column on mobile)
export default function AboutIntro() {
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <Reveal>
          <h2 className="t-h2">Simply Explore</h2>
        </Reveal>
        <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {aboutIntro.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title} delay={i * 120}>
                <Icon size={40} strokeWidth={1.2} className="text-black" />
                <h3 className="t-h4 mt-6">{item.title}</h3>
                <p className="t-body mt-4 max-w-[320px] text-muted">{item.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
