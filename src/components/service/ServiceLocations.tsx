import { LOCATIONS, whatsappLink } from "@/data/site";
import { ArrowRightIcon, ChatIcon, ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";

// Service centre cards: map, address, phone, email, hours, directions and booking
export default function ServiceLocations() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {LOCATIONS.map((loc) => {
        const q = encodeURIComponent(loc.mapQuery);
        return (
          <article key={loc.slug} id={loc.slug} className="scroll-mt-28 overflow-hidden border border-neutral-200 bg-white">
            {/* Map */}
            <div className="relative h-[280px] bg-card">
              <iframe
                title={`Map showing the ${loc.name}`}
                src={`https://www.google.com/maps?q=${q}&z=15&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 grayscale transition-[filter] duration-500 hover:grayscale-0"
              />
              <span className="uppercase absolute top-4 left-4 rounded-full bg-black px-3 py-1.5 text-[10px] font-medium text-white">{loc.city}</span>
            </div>

            {/* Details */}
            <div className="p-7 md:p-9">
              <h3 className="t-h4">{loc.name}</h3>
              <p className="mt-2 font-sans text-[14px] text-muted">{loc.note}</p>

              <ul className="mt-6 space-y-4 text-[14px]">
                <li className="flex gap-3">
                  <MapPinIcon size={18} className="mt-0.5 shrink-0 text-accent" />
                  <span className="uppercase font-semibold">{loc.address}</span>
                </li>
                <li className="flex gap-3">
                  <PhoneIcon size={18} className="mt-0.5 shrink-0 text-accent" />
                  <a href={loc.phoneHref} className="-my-2 inline-block py-2 font-semibold transition-colors duration-300 hover:text-accent">
                    {loc.phoneDisplay}
                  </a>
                </li>
                <li className="flex gap-3">
                  <MailIcon size={18} className="mt-0.5 shrink-0 text-accent" />
                  <a href={`mailto:${loc.email}`} className="-my-2 inline-block py-2 font-sans transition-colors duration-300 hover:text-accent">
                    {loc.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <ClockIcon size={18} className="mt-0.5 shrink-0 text-accent" />
                  <dl className="uppercase space-y-1">
                    {loc.hours.map((h) => (
                      <div key={h.days} className="flex gap-3">
                        <dt className="font-semibold">{h.days}</dt>
                        <dd className="text-muted">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappLink(`Hi YuDruk Bicycles, I'd like to book a service at the ${loc.name}. My bike is: `)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ChatIcon size={16} /> Book here
                </a>
                <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  Directions <ArrowRightIcon size={14} />
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
