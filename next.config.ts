import type { NextConfig } from "next";

// The sample bikes were replaced by Trek bikes (2026-10-07). Their old pages — first /bikes/<slug>,
// later /shop/<slug> — now go to the Bikes page. (Other /bikes/<slug> URLs are the Trek bike pages.)
const oldBikeSlugs = {
  bikes: ["dochula-aero", "paro-endurance", "druk-trail-29", "haa-valley-hardtail", "thimphu-volt"],
  shop: [
    "ridge-trail-29",
    "gangkar-enduro",
    "summit-ht-pro",
    "haa-valley-ht-27",
    "volt-trail-ht",
    "scout-ht-24",
    "dochula-aero",
    "paro-endurance",
    "norzin-city-single",
    "jomolhari-tourer",
    "druk-path-gravel",
    "valley-commuter",
  ],
};

const nextConfig: NextConfig = {
  // Hide the round "N" developer button in the corner while running `npm run dev`
  // (errors still pop up). It never appears on the live site.
  devIndicators: false,

  // Let phones/other devices on the LAN load the dev server with hot reload working.
  // (The LAN IP can change; update it here if hot reload stops working over the network.)
  allowedDevOrigins: ["10.132.111.252", "192.168.10.120", "192.168.10.93", "10.36.170.252"],

  // All remote photos come from Unsplash, which resizes on its own CDN,
  // so a custom loader builds the sized URL instead of the built-in optimizer.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/unsplashLoader.ts",
  },

  async redirects() {
    return [
      ...Object.entries(oldBikeSlugs).flatMap(([section, slugs]) =>
        slugs.map((slug) => ({ source: `/${section}/${slug}`, destination: "/bikes", permanent: true })),
      ),
      // Bike Hire page was removed; send old links to the bikes page
      { source: "/bike-hire", destination: "/bikes", permanent: true },
      // Team profile pages were removed; send them to the team page
      { source: "/team/:slug", destination: "/team", permanent: true },
    ];
  },
};

export default nextConfig;
