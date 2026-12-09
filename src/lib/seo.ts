import { CONTACT, LOCATIONS, SITE_URL } from "@/data/site";

export const BRAND = "YuDruk Bicycle";
export const BRAND_TAGLINE = "Authorised Trek dealer in Bhutan";

/** Public origin used for canonical links, sitemap and share previews.
 *  Order: SITE_URL (site.ts) → NEXT_PUBLIC_SITE_URL → Netlify's URL → localhost. */
export const SITE_ORIGIN = (
  SITE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "http://localhost:3000"
).replace(/\/$/, "");

/** Keywords for Trek Bhutan / YuDruk searches */
export const SITE_KEYWORDS = [
  "Trek Bhutan",
  "Trek bikes Bhutan",
  "Trek dealer Bhutan",
  "YuDruk Bicycle",
  "Yudruk Bicycles",
  "bicycle shop Thimphu",
  "bike shop Bhutan",
  "bike service Thimphu",
  "bike repair Bhutan",
  "Gelephu Mindfulness City bike shop",
  "mountain bike Bhutan",
  "road bike Bhutan",
  "electric bike Bhutan",
];

/** schema.org LocalBusiness (bicycle store) data — one entry per shop */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: BRAND,
        alternateName: ["Yudruk Bicycles", "Yu-Druk Bicycles", "Trek Bhutan"],
        url: SITE_ORIGIN,
        logo: `${SITE_ORIGIN}/icon.png`,
        email: CONTACT.email,
        telephone: "+97517621421",
      },
      ...LOCATIONS.map((l) => ({
        "@type": "BicycleStore",
        "@id": `${SITE_ORIGIN}/#${l.slug}`,
        name: `${BRAND} — ${l.city}`,
        description: `${BRAND_TAGLINE}. Trek bikes, parts, gear and servicing in ${l.city}.`,
        url: SITE_ORIGIN,
        telephone: l.phoneDisplay.replace(/\s/g, ""),
        email: l.email,
        priceRange: "Nu.",
        address: { "@type": "PostalAddress", streetAddress: l.address, addressCountry: "BT" },
        parentOrganization: { "@id": `${SITE_ORIGIN}/#organization` },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: l.hours[0].time.split(" – ")[0].padStart(5, "0"),
            closes: l.hours[0].time.split(" – ")[1].padStart(5, "0"),
          },
        ],
      })),
    ],
  };
}
