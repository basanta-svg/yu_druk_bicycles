import type { Metadata } from "next";
import { Geist, Unbounded } from "next/font/google";
import "./globals.css";
import { BRAND, BRAND_TAGLINE, SITE_KEYWORDS, SITE_ORIGIN, businessJsonLd } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Display font for the homepage and bike pages (variable font, covers 400-600)
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
});

// Default metadata; "%s" is replaced by each page's own title
export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: `${BRAND} — Trek Bhutan | Trek bikes, service & gear in Thimphu`,
    template: `%s | ${BRAND}`,
  },
  description: `${BRAND} is an authorised Trek dealer in Bhutan: Trek mountain, road, gravel, hybrid and electric bikes, parts, gear and expert servicing in Thimphu and Gelephu Mindfulness City.`,
  applicationName: BRAND,
  keywords: SITE_KEYWORDS,
  openGraph: {
    type: "website",
    siteName: BRAND,
    locale: "en_BT",
    title: `${BRAND} — ${BRAND_TAGLINE}`,
    description: "Trek bikes, parts, gear and servicing in Thimphu and Gelephu Mindfulness City, Bhutan.",
    images: [{ url: "/images/bikes/trek-marlin-5.jpg", alt: "Trek bike from YuDruk Bicycle" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

// Root layout: fonts and <html>/<body> only. Headers and footers live in
// the homepage (src/app/page.tsx) and the (site) group layout.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${unbounded.variable} h-full antialiased`}>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body> before React loads */}
      <body className="flex min-h-full flex-col font-sans" suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()) }} />
        {children}
      </body>
    </html>
  );
}
