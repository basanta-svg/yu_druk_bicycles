import Link from "next/link";
import { footerColumns } from "@/data/home";
import { LOCATIONS } from "@/data/site";
import { HeadsetIcon, StarIcon, TruckIcon } from "@/components/icons";
import Logo from "@/components/Logo";

const features = [
  { icon: TruckIcon, title: "Free Delivery", text: "Only in Thimphu" },
  { icon: HeadsetIcon, title: "24/7 Support", text: "Riders helping riders" },
  { icon: StarIcon, title: "Authorised Dealer", text: "of Trek" },
];

// Site-wide black footer: stacked logo + service promises, link columns, store locations, copyright bar
export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black font-display text-white">
      <div className="container-x pt-20 pb-10">
        {/* Feature row: stacked logo + service promises */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:items-center">
          <Link href="/" aria-label="YuDruk Bicycle — home" className="self-start">
            <Logo className="h-16" />
          </Link>
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4">
              <Icon size={36} strokeWidth={1.2} className="shrink-0" />
              <div>
                <p className="t-h5">{title}</p>
                <p className="uppercase mt-1 text-[11px] text-white/60">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <hr className="my-12 border-white/15" />

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="t-h5">{col.title}</h3>
              <ul className="mt-5 md:space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="uppercase inline-block py-3 text-[11px] text-white/60 transition-colors duration-300 hover:text-accent md:py-0">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="my-12 border-white/15" />

        {/* Store locations */}
        <div className="grid gap-10 md:grid-cols-3">
          {LOCATIONS.map((loc) => (
            <div key={loc.slug}>
              <p className="eyebrow">Shop & service centre</p>
              <h3 className="t-h5 mt-2">{loc.city}</h3>
              <ul className="uppercase mt-4 space-y-2 text-[11px] text-white/60">
                <li>
                  <a href={loc.phoneHref} className="transition-colors duration-300 hover:text-accent">
                    {loc.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${loc.email}`} className="normal-case transition-colors duration-300 hover:text-accent">
                    {loc.email}
                  </a>
                </li>
                {loc.website && (
                  <li>
                    Website:{" "}
                    <a href={`https://${loc.website}`} target="_blank" rel="noopener noreferrer" className="normal-case transition-colors duration-300 hover:text-accent">
                      {loc.website}
                    </a>
                  </li>
                )}
                <li>{loc.address}</li>
                {loc.hours.map((h) => (
                  <li key={h.days}>
                    {h.days}: {h.time}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/15">
        <div className="uppercase container-x flex flex-col gap-2 py-6 text-[10px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Yudruk Bicycle. All rights reserved.</p>
          {/* Site credit */}
          <p>
            Website designed and developed by{" "}
            <a
              href="https://abit.bt"
              target="_blank"
              rel="noopener"
              className="font-semibold text-white/80 normal-case underline-offset-4 transition-colors duration-300 hover:text-accent hover:underline"
            >
              aBit Private Limited
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
