import { CONTACT, SOCIAL_LINKS, whatsappLink } from "@/data/site";
import { ChatIcon, ClockIcon, InstagramIcon, MailIcon, MapPinIcon, PhoneIcon, TikTokIcon, YouTubeIcon } from "@/components/icons";

const socialIcons = { Instagram: InstagramIcon, TikTok: TikTokIcon, YouTube: YouTubeIcon };

// Left column: intro, phone / WhatsApp, email, address, opening hours and social links
export default function ContactDetails() {
  const row = "flex gap-5 border-b border-neutral-200 py-6";
  const iconBox = "flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border-[1.5px] border-accent text-accent";

  return (
    <div>
      <p className="eyebrow">Get in touch</p>
      <h2 className="t-h2 mt-4">
        We&apos;d love to
        <br />
        hear from you
      </h2>
      <p className="t-body mt-6 max-w-md font-sans text-neutral-600">
        Questions about a bike, a service booking or an order? Call us, message us on WhatsApp or send the form — we usually reply within the day.
      </p>

      <ul className="mt-10 border-t border-neutral-200">
        <li className={row}>
          <span className={iconBox} aria-hidden="true">
            <PhoneIcon size={20} />
          </span>
          <div>
            <p className="eyebrow">Call or WhatsApp</p>
            <a href={CONTACT.phoneHref} className="mt-2 block text-[18px] font-semibold transition-colors duration-300 hover:text-accent">
              {CONTACT.phoneDisplay}
            </a>
            <a
              href={whatsappLink("Hi YuDruk Bicycles, ")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 py-2 text-[11px] font-medium text-accent uppercase hover:underline"
            >
              <ChatIcon size={14} /> Chat on WhatsApp
            </a>
          </div>
        </li>
        <li className={row}>
          <span className={iconBox} aria-hidden="true">
            <MailIcon size={20} />
          </span>
          <div className="min-w-0">
            <p className="eyebrow">Email us</p>
            <a href={`mailto:${CONTACT.email}`} className="mt-2 block text-[16px] font-semibold break-all transition-colors duration-300 hover:text-accent">
              {CONTACT.email}
            </a>
          </div>
        </li>
        <li className={row}>
          <span className={iconBox} aria-hidden="true">
            <MapPinIcon size={20} />
          </span>
          <div>
            <p className="eyebrow">Visit our shop</p>
            <p className="uppercase mt-2 text-[14px] font-semibold">{CONTACT.address}</p>
          </div>
        </li>
        <li className={row}>
          <span className={iconBox} aria-hidden="true">
            <ClockIcon size={20} />
          </span>
          <div>
            <p className="eyebrow">Opening hours</p>
            <dl className="uppercase mt-2 space-y-1 text-[12px]">
              {CONTACT.hours.map((h) => (
                <div key={h.days} className="flex gap-3">
                  <dt className="font-semibold">{h.days}</dt>
                  <dd className="text-muted">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </li>
      </ul>

      {/* Social links */}
      <div className="mt-8">
        <p className="eyebrow">Follow us</p>
        <ul className="mt-4 flex gap-3">
          {SOCIAL_LINKS.map(({ name, href }) => {
            const Icon = socialIcons[name];
            return (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`YuDruk Bicycles on ${name}`}
                  className="flex h-12 w-12 items-center justify-center rounded-[14px] border-[1.5px] border-accent transition-colors duration-300 hover:bg-accent hover:text-white"
                >
                  <Icon size={20} />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
