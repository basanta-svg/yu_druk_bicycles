// Site-wide settings

/** Shop WhatsApp number in international format, digits only: +975 17621421 (Bhutan) */
export const WHATSAPP_NUMBER = "97517621421";

/**
 * Public website address used for product links in WhatsApp messages, e.g. "https://yudrukbicycle.bt".
 * Leave empty to use whatever address the visitor is browsing (http://localhost:3000 while developing).
 */
export const SITE_URL = "";

/** Shop contact details shown on the Contact page, utility bar and footer */
export const CONTACT = {
  phoneDisplay: "+975 17621421",
  phoneHref: "tel:+97517621421",
  email: "info@trekbhutan.com",
  address: "Norzin Lam, Thimphu, Bhutan",
  hours: [
    { days: "Monday – Saturday", time: "9:00 – 19:00" },
    { days: "Sunday", time: "Closed" },
  ],
  // Google Maps search used for the embedded map and the "Get directions" link
  mapQuery: "Norzin Lam, Thimphu, Bhutan",
};

export type Location = {
  slug: string;
  city: string;
  name: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  website?: string; // domain only, e.g. "gmc.yudrukbicycles.bt"
  hours: { days: string; time: string }[];
  mapQuery: string; // Google Maps search for the embedded map / directions
  note: string;
};

/** Shops & service centres (used by the footer and the Service page) */
export const LOCATIONS: Location[] = [
  {
    slug: "thimphu",
    city: "Thimphu",
    name: "Thimphu Service Centre",
    address: "Norzin Lam, Thimphu, Bhutan",
    phoneDisplay: "+975 17621421",
    phoneHref: "tel:+97517621421",
    email: "info@trekbhutan.com",
    website: "yudrukbicycles.bt",
    hours: [
      { days: "Mon – Sat", time: "9:00 – 19:00" },
      { days: "Sunday", time: "Closed" },
    ],
    mapQuery: "Norzin Lam, Thimphu, Bhutan",
    note: "Main workshop · full servicing, suspension & e-bike diagnostics",
  },
  {
    slug: "gmc",
    city: "Gelephu Mindfulness City",
    name: "Gelephu Mindfulness City Shop & Service Centre",
    address: "Gelephu Mindfulness City (GMC), Gelephu, Bhutan",
    phoneDisplay: "+975 16599999",
    phoneHref: "tel:+97516599999",
    email: "info@trekbhutan.com",
    website: "gmc.yudrukbicycles.bt",
    hours: [
      { days: "Mon – Sat", time: "9:00 – 18:00" },
      { days: "Sunday", time: "Closed" },
    ],
    mapQuery: "Gelephu Mindfulness City, Gelephu, Bhutan",
    note: "Bikes, parts & gear · servicing and repairs in Gelephu",
  },
];

/** Social profiles — replace "#" with the real profile URLs */
export const SOCIAL_LINKS = [
  { name: "Instagram", href: "#" },
  { name: "TikTok", href: "#" },
  { name: "YouTube", href: "#" },
] as const;

/** Builds a WhatsApp link (opens the app on phones, WhatsApp Web on desktop) with a pre-filled message */
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type Enquiry = {
  name: string;
  isBicycle: boolean; // adds the word "bicycle" after the product name
  quantity: number;
  color?: string;
  size?: string;
  price: string; // already formatted, e.g. "Nu. 1,12,000"
  link: string; // full product page URL
};

export type CartLine = { name: string; qty: number; lineTotal: string; options?: string[] };

export type ContactForm = { name: string; email: string; phone?: string; subject: string; message: string };

/** mailto: link that opens the visitor's email app with the shop address, subject and body filled in */
export function mailtoLink(subject: string, body: string): string {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Contact page form as an email (subject + plain-text body) */
export function contactEmail({ name, email, phone, subject, message }: ContactForm): { subject: string; body: string } {
  return {
    subject: `${subject} — website enquiry from ${name}`,
    body: [
      "Hi YuDruk Bicycles,",
      "",
      message,
      "",
      "—",
      `Name: ${name}`,
      `Email: ${email}`,
      ...(phone ? [`Phone: ${phone}`] : []),
      `Subject: ${subject}`,
      "Sent from the YuDruk Bicycle website contact form",
    ].join("\n"),
  };
}

/** Cart page enquiry: one numbered line per item, then the total */
export function cartEnquiryMessage(lines: CartLine[], total: string): string {
  return [
    "Hi YuDruk Bicycles, I'd like to enquire about these items:",
    ...lines.map((l, i) => {
      const opts = l.options?.filter(Boolean).length ? ` (${l.options.filter(Boolean).join(", ")})` : "";
      return `${i + 1}. ${l.name}${opts} – Qty ${l.qty} – ${l.lineTotal}`;
    }),
    `Total: ${total}`,
  ].join("\n");
}

/** The enquiry message sent to the shop (WhatsApp uses *text* for bold) */
export function enquiryMessage({ name, isBicycle, quantity, color, size, price, link }: Enquiry): string {
  return [
    "Hi YuDruk Bicycles,",
    "",
    `I’m interested in the *${name}*${isBicycle ? " bicycle" : ""}.`,
    "",
    `- *Quantity:* ${quantity}`,
    ...(color ? [`- *Color:* ${color}`] : []),
    ...(size ? [`- *Size:* ${size}`] : []),
    `- *Price:* ${price}`,
    `- *Product Link:* ${link}`,
    "",
    "Could you please confirm the availability and let me know how I can place an order?",
    "",
    "Thank you.",
  ].join("\n");
}
