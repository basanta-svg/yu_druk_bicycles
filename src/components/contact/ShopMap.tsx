import { CONTACT } from "@/data/site";
import { ArrowRightIcon, MapPinIcon } from "@/components/icons";

// Google Map of the shop (no API key needed). The address card floats over the map on
// desktop and sits below it on phones, so it never hides the pin.
export default function ShopMap() {
  const q = encodeURIComponent(CONTACT.mapQuery);

  return (
    <section aria-label="Shop location" className="relative bg-black md:h-[520px]">
      <div className="relative h-[360px] md:absolute md:inset-0 md:h-full">
        <iframe
          title={`Map showing YuDruk Bicycles at ${CONTACT.address}`}
          src={`https://www.google.com/maps?q=${q}&z=16&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 bg-card grayscale transition-[filter] duration-500 hover:grayscale-0"
        />
      </div>

      <div className="container-x relative md:pointer-events-none md:flex md:h-full md:items-center">
        <div className="py-8 text-white md:pointer-events-auto md:w-full md:max-w-sm md:bg-black md:p-7 md:shadow-2xl">
          <MapPinIcon size={26} className="text-accent" />
          <p className="eyebrow mt-4 text-white/60">Our shop</p>
          <p className="t-h5 mt-2">{CONTACT.address}</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${q}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline mt-6 text-white"
          >
            Get directions <ArrowRightIcon size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
