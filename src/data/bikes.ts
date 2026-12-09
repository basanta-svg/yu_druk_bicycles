// Trek bikes shown on /bikes and /bikes/[slug].
// Every value is copied exactly from the bike's page on trekbikes.com (US site, see sourceUrl) — do not edit by hand
// without re-checking Trek. Values Trek doesn't list are null. Prices: Trek's US price, converted to Nu. below.

/** Exchange rate used to convert Trek's US prices to Ngultrum (mid-market, Oct 2026). Update when the rate moves. */
export const USD_TO_NU = 96.3;

/** Date the data was taken from trekbikes.com */
export const LAST_UPDATED = "2026-10-07";

/** A spec that differs by frame size: one entry per group of sizes, exactly as Trek lists it */
export type SizedValue = { sizes: string; value: string };
export type SpecValue = string | SizedValue[] | null;

export const bikeCategoryList = [
  { name: "Mountain", slug: "mountain", label: "Mountain bikes" },
  { name: "Road", slug: "road", label: "Road bikes" },
  { name: "Gravel", slug: "gravel", label: "Gravel bikes" },
  { name: "Hybrid", slug: "hybrid", label: "Hybrid bikes" },
  { name: "Electric", slug: "electric", label: "Electric bikes" },
] as const;
export type BikeCategory = (typeof bikeCategoryList)[number]["name"];

/** Old /bikes?type= slugs (homepage tiles, menus) mapped to the new categories */
const legacyTypeSlugs: Record<string, BikeCategory> = { "road-gravel": "Road", "hybrid-city": "Hybrid" };

/** Category for a /bikes?type= value, or undefined */
export function categoryFromSlug(slug?: string): BikeCategory | undefined {
  if (!slug) return undefined;
  return bikeCategoryList.find((c) => c.slug === slug)?.name ?? legacyTypeSlugs[slug];
}

export type BikeSpecs = {
  frame: SpecValue;
  fork: SpecValue;
  shock: SpecValue;
  shifter: SpecValue;
  frontDerailleur: SpecValue;
  rearDerailleur: SpecValue;
  crank: SpecValue;
  chainring: SpecValue;
  cassette: SpecValue;
  chain: SpecValue;
  brakes: SpecValue;
  brakeRotor: SpecValue;
  wheelFront: SpecValue;
  wheelRear: SpecValue;
  rim: SpecValue;
  tires: SpecValue;
  weight: SpecValue;
  // E-bikes only
  motor?: SpecValue;
  battery?: SpecValue;
  eBikeClass?: SpecValue;
  maxAssistSpeed?: SpecValue;
};

export type BikeColor = { name: string; swatch: string[] };

export interface Bike {
  id: number; // Trek product code
  name: string;
  slug: string;
  category: BikeCategory;
  price: { usd: number; nu: number }; // usd exactly as on trekbikes.com; nu converted with USD_TO_NU
  specs: BikeSpecs;
  colors: BikeColor[] | null; // Trek colour names + the swatch colours Trek shows (1 or 2: top / bottom half)
  inStock: boolean; // shop stock — placeholder (all true) until it comes from the POS
  sizes: string[] | null;
  overview: string; // Trek's overview paragraph from the product page
  modelNumber: string; // Trek model number shown on the product page
  images: BikePhoto[]; // illustrative photos (not Trek's own product shots) — see photos below
  sourceUrl: string;
  lastUpdated: string;
}

/** A freely licensed photo with the credit its licence requires */
export type BikePhoto = { src: string; title: string; author: string; license: string; licenseUrl: string | null; sourceUrl: string };

// Illustrative photos from Wikimedia Commons (free licences: CC0 / CC BY / CC BY-SA). They show Trek bikes of the same
// type where Commons has one, otherwise a brand-free bike of the same type — not the exact model or colour.
// CC BY / BY-SA need the credit shown (BikeGallery does this). Files live in /public/images/bikes.
const photos: Record<string, BikePhoto> = {
  "trek-marlin-5": {
    src: "/images/bikes/trek-marlin-5.jpg",
    title: "TrekMarlin5-PomallucayPerú",
    author: "Lamder",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:TrekMarlin5-PomallucayPer%C3%BA.jpg"
  },
  "trek-3700-hardtail": {
    src: "/images/bikes/trek-3700-hardtail.jpg",
    title: "Trek 3700 (2009)",
    author: "Klippiti",
    license: "CC BY-SA 2.5",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Trek_3700_(2009).jpg"
  },
  "trek-fuel-full-suspension": {
    src: "/images/bikes/trek-fuel-full-suspension.jpg",
    title: "Full suspension mountain bike",
    author: "Scu98rkr at English Wikipedia",
    license: "CC BY-SA 3.0",
    licenseUrl: "http://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Full_suspension_mountain_bike.jpg"
  },
  "trek-full-suspension-mtb": {
    src: "/images/bikes/trek-full-suspension-mtb.jpg",
    title: "Bicicleta de Doble Suspensión",
    author: "Kristopher",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bicicleta_de_Doble_Suspensi%C3%B3n.jpg"
  },
  "trek-1-1-road": {
    src: "/images/bikes/trek-1-1-road.jpg",
    title: "2012 Trek 1.1 Road Bike",
    author: "Polloloco51",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:2012_Trek_1.1_Road_Bike.jpg"
  },
  "trek-madone-7": {
    src: "/images/bikes/trek-madone-7.jpg",
    title: "2013Madone7",
    author: "Ericsson jp",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:2013Madone7.jpg"
  },
  "trek-madone-race": {
    src: "/images/bikes/trek-madone-race.jpg",
    title: "Trek MADONE",
    author: "FGphotographic",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Trek_MADONE.jpg"
  },
  "trek-madone-detail": {
    src: "/images/bikes/trek-madone-detail.jpg",
    title: "Trek Madone detail, Giro d'Italia 2023 (53309340988)",
    author: "Martino Photos",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Trek_Madone_detail,_Giro_d%27Italia_2023_(53309340988).jpg"
  },
  "gravel-bike-tunnel": {
    src: "/images/bikes/gravel-bike-tunnel.jpg",
    title: "Gravel bike inside Hovelange tunnel",
    author: "Tristan Schmurr",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Gravel_bike_inside_Hovelange_tunnel.jpg"
  },
  "gravel-bike-hilltop": {
    src: "/images/bikes/gravel-bike-hilltop.jpg",
    title: "At the top of Puech des Mourgues",
    author: "N1k0mmons",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:At_the_top_of_Puech_des_Mourgues.jpg"
  },
  "gravel-bike-trail": {
    src: "/images/bikes/gravel-bike-trail.jpg",
    title: "Sandy trail on a Gravel Bike",
    author: "Elliott R. Plack",
    license: "CC0",
    licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sandy_trail_on_a_Gravel_Bike.jpg"
  },
  "trek-fx-s5": {
    src: "/images/bikes/trek-fx-s5.jpg",
    title: "Trek FX-S5 model 2018 (28913004827)",
    author: "Paul Arps from The Netherlands",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Trek_FX-S5_model_2018_(28913004827).jpg"
  },
  "trek-7200-hybrid": {
    src: "/images/bikes/trek-7200-hybrid.jpg",
    title: "Trek 7200 (2008)",
    author: "Yohan euan o4",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Trek_7200_(2008).JPG"
  },
  "trek-navigator-comfort": {
    src: "/images/bikes/trek-navigator-comfort.jpg",
    title: "Trek Navigator 200 comfort bike",
    author: "Degen Earthfast",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Trek_Navigator_200_comfort_bike.jpg"
  },
  "trek-verve-e-bike": {
    src: "/images/bikes/trek-verve-e-bike.jpg",
    title: "Trek Verve e-bike",
    author: "Jarle Hammen Knudsen (dubidubno)",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Trek_Verve_e-bike.jpg"
  }
};

function usdPrice(usd: number): Bike["price"] {
  return { usd, nu: Math.round(usd * USD_TO_NU) };
}

export const bikes: Bike[] = [
  {
    id: 57365,
    name: "Marlin 6 Gen 3",
    slug: "marlin-6-gen-3",
    category: "Mountain",
    colors: [
      { name: "Matte Lichen/Keswick Green Fade", swatch: ["#ddf2d8", "#4fb33b"] },
      { name: "Gloss Lavender Haze", swatch: ["#e1d1eb"] },
      { name: "Lava", swatch: ["#d71729"] },
    ],
    inStock: true,
    sizes: [
      "XS (27.5\" wheel)",
      "S (27.5\" wheel)",
      "M (29\" wheel)",
      "ML (29\" wheel)",
      "L (29\" wheel)",
      "XL (29\" wheel)"
    ],
    specs: {
      frame: [
        {
          sizes: "XS",
          value: "Alpha Silver Aluminum, curved top tube, internal derailleur & dropper post routing, rack and kickstand mount, 135x5mm ThruSkew"
        },
        {
          sizes: "S, M, ML, L, XL",
          value: "Alpha Silver Aluminum, internal derailleur & dropper post routing, rack and kickstand mount, 135x5mm ThruSkew"
        }
      ],
      fork: [
        {
          sizes: "XS, S",
          value: "RockShox Judy, coil spring, preload, TurnKey lockout, 42mm offset for 27.5'' wheel, 100mm QR, 100mm travel"
        },
        {
          sizes: "M, ML, L, XL",
          value: "RockShox Judy, coil spring, preload, TurnKey lockout, 46mm offset for 29'' wheel, 100mm QR, 100mm travel"
        }
      ],
      shock: null,
      shifter: "Shimano U6000, 10 speed",
      frontDerailleur: null,
      rearDerailleur: "Shimano CUES U6000 GS",
      crank: [
        {
          sizes: "XS, S, M, ML",
          value: "Shimano U4000, 30T chainring, 170mm length"
        },
        {
          sizes: "L, XL",
          value: "Shimano U4000, 30T chainring, 175mm length"
        }
      ],
      chainring: null,
      cassette: "Shimano CUES LG300, LINKGLIDE, 11-48, 10 speed",
      chain: "Shimano LG500, 9/10/11 speed",
      brakes: "Shimano MT200 hydraulic disc",
      brakeRotor: [
        {
          sizes: "XS, S, M, ML, L, XL",
          value: "Shimano RT26, 6-bolt, 160mm"
        },
        {
          sizes: "M, ML, L, XL",
          value: "Shimano RT26, 6-bolt, 180mm"
        }
      ],
      wheelFront: null,
      wheelRear: null,
      rim: [
        {
          sizes: "XS, S, M, ML, L, XL",
          value: "Bontrager Kovee, double-wall, Tubeless Ready, 28-hole, 23mm width, Presta valve"
        },
        {
          sizes: "M, ML, L, XL",
          value: "Bontrager Kovee, double-wall, Tubeless Ready, 32-hole, 23mm width, Presta valve"
        }
      ],
      tires: [
        {
          sizes: "XS, S",
          value: "Bontrager Montrose Comp, wire bead, 30 tpi, 27.5x2.40''"
        },
        {
          sizes: "M, ML, L, XL",
          value: "Bontrager Montrose Comp, wire bead, 30 tpi, 29x2.40''"
        }
      ],
      weight: "M - 15.00 kg / 33.07 lbs"
    },
    overview: "Marlin 6 is the perfect ride for progressing your skills on the trails. Its updated, slacker frame geometry makes descents easier to control, while a suspension fork helps smooth out bumpy terrain. Integrated rack and kickstand mounts make it easy to set up for weekday commuting or everyday errands.",
    modelNumber: "5337090",
    images: [photos["trek-marlin-5"], photos["trek-3700-hardtail"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/mountain-bikes/cross-country-mountain-bikes/marlin/f/F321/marlin-6-gen-3/57365/",
    price: usdPrice(999.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 59699,
    name: "Roscoe 7 Gen 4",
    slug: "roscoe-7-gen-4",
    category: "Mountain",
    colors: [
      { name: "Matte Olive Grey", swatch: ["#224d19"] },
      { name: "Buff Beige", swatch: ["#d2b48c"] },
    ],
    inStock: true,
    sizes: [
      "S",
      "M",
      "ML",
      "L",
      "XL"
    ],
    specs: {
      frame: "Alpha Platinum Aluminum, tapered head tube, ZS headset, internal derailleur & dropper post routing, ISCG 05, threaded BB, UDH, 148x12mm thru axle",
      fork: "RockShox Recon Silver RL, Solo Air, Motion Control damper, lockout, tapered steerer, 42mm offset, Boost110, 15mm Maxle Stealth, 150mm travel",
      shock: null,
      shifter: "Shimano U6000, 10 speed",
      frontDerailleur: null,
      rearDerailleur: "Shimano CUES U6000 GS",
      crank: "Shimano CUES U6000, 30T, 55mm chainline, 170mm length",
      chainring: null,
      cassette: "Shimano CUES LG300, LINKGLIDE, 11-48, 10 speed",
      chain: "Shimano LG500, 9/10/11 speed",
      brakes: "Shimano MT200 hydraulic disc",
      brakeRotor: "Shimano RT10, centerlock, 180mm",
      wheelFront: null,
      wheelRear: null,
      rim: [
        {
          sizes: "S",
          value: "Bontrager Line TLR 30, 27.5'' Tubeless Ready, 32-hole, Presta valve"
        },
        {
          sizes: "S",
          value: "Bontrager Line TLR 30, 27.5'' Tubeless Ready, 28-hole, Presta valve"
        },
        {
          sizes: "M, ML, L, XL",
          value: "Bontrager Line TLR 30, 29'' Tubeless Ready, 28-hole, Presta valve"
        },
        {
          sizes: "M, ML, L, XL",
          value: "Bontrager Line TLR 30, 29'' Tubeless Ready, 32-hole, Presta valve"
        }
      ],
      tires: [
        {
          sizes: "S",
          value: "Bontrager Gunnison Pro XR, Tubeless Ready, wire bead, 60 tpi, 27.5x2.40''"
        },
        {
          sizes: "M, ML, L, XL",
          value: "Bontrager Gunnison Pro XR, Tubeless Ready, dual compound, aramid bead, 60 tpi, 29x2.40''"
        }
      ],
      weight: "M - 14.53 kg / 32.04 lbs (with TLR sealant, no tubes)"
    },
    overview: "Roscoe 7 is a wild and playful hardtail that's ready to rip anywhere from rowdy singletrack to dirt jumps. Its Alpha Platinum Aluminum frame pairs capable geometry with a RockShox Recon Silver fork (150mm travel) for gobbling up rocks, while a 10-speed Shimano CUES drivetrain provides low-maintenance, clean shifting. It's finished with 2-piston Shimano MT200 hydraulic disc brakes for reliable all-weather stopping power.",
    modelNumber: "5341533",
    images: [photos["trek-3700-hardtail"], photos["trek-marlin-5"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/mountain-bikes/trail-mountain-bikes/roscoe/f/F342/roscoe-7-gen-4/59699/",
    price: usdPrice(1499.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 79592,
    name: "Fuel EX 9.8 Eagle 90 Gen 7",
    slug: "fuel-ex-9-8-eagle-90-gen-7",
    category: "Mountain",
    colors: [
      { name: "Purple Phaze / Amethyst Marble", swatch: ["#8b4fb3", "#000000"] },
      { name: "Gloss Dark Carmine / Matte Trek Black", swatch: ["#6c0c15", "#000000"] },
      { name: "Miami Green / Aloha Marble", swatch: ["#13b3b3", "#ddf2d8"] },
    ],
    inStock: true,
    sizes: [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    specs: {
      frame: "OCLV Mountain Carbon, internal storage, ZS headset, adjustable leverage rate, guided internal routing, interchangeable alloy rocker link, interchangeable lower shock mount, downtube guard, shuttle guard, BSA 73, ISCG 05, ABP, UDH, Boost148, adaptable travel 145mm-160mm",
      fork: "RockShox Lyrik Ultimate, DebonAir+ w/ ButterCups, Charger 3.1 RC damper, tapered steerer, 44mm offset, Boost110, 15mm Maxle Stealth, 150mm travel",
      shock: "RockShox Deluxe Ultimate RC2T, 205mm x 60mm",
      shifter: null,
      frontDerailleur: null,
      rearDerailleur: "SRAM Eagle 90, T-Type",
      crank: [
        {
          sizes: "S, M, L, XL, XXL",
          value: "SRAM Eagle 90, DUB, 30T steel, T-Type, 55mm chainline, 170mm length"
        },
        {
          sizes: "S, M, L, XL, XXL",
          value: "SRAM Eagle 90, DUB, 30T steel, T-Type, 55mm chainline, 165mm length"
        }
      ],
      chainring: null,
      cassette: "SRAM Eagle XS-1275, T-Type, 10-52, 12 speed",
      chain: "SRAM GX Eagle, T-Type, 12 speed",
      brakes: "SRAM Maven Bronze 4-piston hydraulic disc",
      brakeRotor: [
        {
          sizes: "S, M, L, XL, XXL",
          value: "SRAM HS2, 6-bolt, 200mm"
        },
        {
          sizes: "S, M, L, XL, XXL",
          value: "SRAM HS2, 6-bolt, 180mm"
        }
      ],
      wheelFront: "Bontrager Line Comp 30, Tubeless Ready, 6-bolt, Boost110, 15mm thru axle, 29''",
      wheelRear: [
        {
          sizes: "S",
          value: "Bontrager Line Comp 30, Tubeless Ready, Rapid Drive 108, 6-bolt, SRAM XD freehub, Boost148, 12mm thru axle, 27.5''"
        },
        {
          sizes: "M, L, XL, XXL",
          value: "Bontrager Line Comp 30, Tubeless Ready, Rapid Drive 108, 6-bolt, SRAM XD freehub, Boost148, 12mm thru axle, 29''"
        }
      ],
      rim: null,
      tires: [
        {
          sizes: "S, M, L, XL, XXL",
          value: "Maxxis Minion DHF, tubeless ready, 3C, EXO+ casing, MAXXGRIP, folding bead, 29x2.5''"
        },
        {
          sizes: "S",
          value: "Maxxis Minion DHR II, tubeless ready, 3C, EXO+ casing, MAXXTERRA, folding bead, 27.5x2.5''"
        },
        {
          sizes: "M, L, XL, XXL",
          value: "Maxxis Minion DHR II, tubeless ready, 3C, EXO+ casing, MAXXTERRA, folding bead, 29x2.5''"
        }
      ],
      weight: null
    },
    overview: "Fuel EX 9.8 Eagle 90 is a versatile and adaptable carbon MTB built to tackle any trail, anytime. Its OCLV Mountain Carbon frame pairs with a RockShox Lyrik Ultimate fork and Deluxe Ultimate RC2T shock (150mm front, 145mm rear) for confident handling on any trail. A SRAM Eagle 90 transmission gives you fuss-free mechanical shifting that stays smooth under load, while SRAM Maven Bronze 4-piston brakes deliver incredible power for quick stops after steep descents.",
    modelNumber: "5348884",
    images: [photos["trek-fuel-full-suspension"], photos["trek-full-suspension-mtb"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/mountain-bikes/trail-mountain-bikes/all-mountain-bikes/fuel/fuel-ex/f/F360/fuel-ex-9-8-eagle-90-gen-7/79592/",
    price: usdPrice(6199.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 80164,
    name: "Domane AL 2 Gen 4",
    slug: "domane-al-2-gen-4",
    category: "Road",
    colors: [
      { name: "Matte Dark Star Black", swatch: ["#000000"] },
      { name: "Lavender Haze", swatch: ["#e1d1eb"] },
      { name: "Fury Red", swatch: ["#d71729"] },
    ],
    inStock: true,
    sizes: [
      "44",
      "49",
      "52",
      "54",
      "56",
      "58",
      "61"
    ],
    specs: {
      frame: "100 Series Alpha Aluminum, tapered head tube, internal routing, fender mounts, flat mount disc, UDH, 142x12mm thru axle",
      fork: "Domane AL carbon, tapered carbon steerer, internal brake routing, fender mounts, flat mount disc, 12x100mm thru axle",
      shock: null,
      shifter: [
        {
          sizes: "44, 49, 52, 54, 56, 58, 61",
          value: "Shimano Claris ST-R2000-L, 8 speed, left"
        },
        {
          sizes: "44, 49, 52, 54, 56, 58, 61",
          value: "Shimano Claris ST-R2000-R, 8 speed, right"
        }
      ],
      frontDerailleur: "Shimano Claris R2000, FD-R2000, 8-speed, 31.8mm clamp",
      rearDerailleur: "Shimano Claris RD-R2000, long cage, 34T max cog",
      crank: [
        {
          sizes: "44, 49, 52, 54, 56",
          value: "Shimano RS200, 50/34 (compact), 165mm length"
        },
        {
          sizes: "58, 61",
          value: "Shimano RS200, 50/34 (compact), 175mm length"
        }
      ],
      chainring: null,
      cassette: "Shimano HG31, 11-32, 8 speed",
      chain: "Shimano Sora HG71, 8 speed",
      brakes: "Tektro C550 mechanical disc brake, dual piston, flat mount",
      brakeRotor: "Tektro wave, 6-bolt, 160mm",
      wheelFront: null,
      wheelRear: null,
      rim: "Bontrager Paradigm 23, Tubeless Ready, 24-hole, 23mm width, Presta valve",
      tires: "Bontrager Kwaremont Comp, Hard-Case Lite, wire bead, 60 tpi, 700x32mm",
      weight: "56 - 10.35 kg / 22.82 lbs"
    },
    overview: "Domane AL 2 is a lightweight road bike built for new riders who want speed, versatility, and confidence on the road. It features an Alpha Aluminum frame, an 8-speed Shimano Claris drivetrain, and a comfortable all-day geometry that’s great for group rides, fitness riding, or fast commutes. Rack, fender, and top tube mounts add everyday utility, and clearance for larger tires means you can venture off the pavement onto light gravel.",
    modelNumber: "5350595",
    images: [photos["trek-1-1-road"], photos["trek-madone-7"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/road-bikes/performance-road-bikes/domane/domane-al/f/F221-5/domane-al-2-gen-4/80164/",
    price: usdPrice(1199.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 79845,
    name: "Domane SL 4 Gen 5",
    slug: "domane-sl-4-gen-5",
    category: "Road",
    colors: [
      { name: "Matte Nightshade", swatch: ["#8b4fb3"] },
      { name: "Matte Deep Smoke", swatch: ["#000000"] },
    ],
    inStock: true,
    sizes: [
      "XS",
      "S",
      "M",
      "ML",
      "L",
      "XL"
    ],
    specs: {
      frame: "500 Series OCLV Carbon, internal cable routing, integrated frame bag mounts, T47, integrated chain keeper, fender mounts, flat mount disc, UDH 142x12mm thru axle",
      fork: "Domane SL carbon, tapered carbon steerer, internal brake routing, fender mounts, flat mount disc, carbon dropouts, 12x100mm thru axle",
      shock: null,
      shifter: "Shimano Tiagra R4020",
      frontDerailleur: "Shimano Tiagra R4000, braze-on, down swing",
      rearDerailleur: "Shimano Tiagra R4000",
      crank: [
        {
          sizes: "XS, S, M, ML",
          value: "Shimano Tiagra R4000, 50/34, 165mm length"
        },
        {
          sizes: "L, XL",
          value: "Shimano Tiagra R4000, 50/34, 170mm length"
        }
      ],
      chainring: null,
      cassette: "Shimano RS400, 11-36, 11 speed",
      chain: "Shimano LG500, 9/10/11 speed",
      brakes: null,
      brakeRotor: "Tektro TR160, 6-bolt, 160mm",
      wheelFront: null,
      wheelRear: null,
      rim: "Bontrager Paradigm 23, Tubeless Ready, 24-hole, 23mm width, Presta valve",
      tires: "Bontrager Kwaremont Comp, Hard-Case Lite, wire bead, 60 tpi, 700x32mm",
      weight: "ML - 9.10 kg / 20.07 lbs (with TLR sealant, no tubes)"
    },
    overview: "Domane SL 4 is a high-value, lightweight carbon endurance road bike built for smooth miles and everyday versatility. Its 500 Series OCLV Carbon frame, comfort-focused geometry, and clearance for wider tires work together to smooth rough roads and reduce fatigue on long rides. A Shimano Tiagra 2x11 drivetrain provides dependable shifting, while integrated mounts and all-road capability make it ready for group rides, fast commutes, or light gravel detours.",
    modelNumber: "5349738",
    images: [photos["trek-madone-7"], photos["trek-1-1-road"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/road-bikes/performance-road-bikes/domane/f/F221/domane-sl-4-gen-5/79845/",
    price: usdPrice(2399.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 46687,
    name: "Madone SLR 7 Gen 8",
    slug: "madone-slr-7-gen-8",
    category: "Road",
    colors: [
      { name: "Matte Deep Smoke", swatch: ["#000000", "#999999"] },
      { name: "Purple Phaze/Amethyst Marble", swatch: ["#8b4fb3"] },
      { name: "Serpentine", swatch: ["#6c0c15", "#d71729"] },
      { name: "Lidl-Trek Team Replica", swatch: ["#ffffff", "#006db3"] },
    ],
    inStock: true,
    sizes: [
      "XS",
      "S",
      "M",
      "ML",
      "L",
      "XL"
    ],
    specs: {
      frame: "900 Series OCLV Carbon, Full System Foil tube shaping, IsoFlow seat tube, RCS Headset System, electronic-only routing, removable aero chainkeeper, T47 BB, flat mount disc, UDH, 142x12mm thru axle",
      fork: "Madone Gen 8 one-piece carbon, tapered carbon steerer, internal brake routing, flat mount disc, 12x100mm chamfered thru axle",
      shock: null,
      shifter: [
        {
          sizes: "XS, S, M, ML, L, XL",
          value: "Shimano Ultegra R8171 Di2, 12 speed"
        },
        {
          sizes: "XS, S, M, ML, L, XL",
          value: "Shimano Ultegra R8170 Di2, 12 speed"
        }
      ],
      frontDerailleur: "Shimano Ultegra R8150 Di2, braze-on, down swing",
      rearDerailleur: "Shimano Ultegra R8150 Di2, 34T max cog",
      crank: [
        {
          sizes: "XS, S",
          value: "Shimano Ultegra R8100, 52/36, 160mm length"
        },
        {
          sizes: "XS, S, M, ML",
          value: "Shimano Ultegra R8100, 52/36, 165mm length"
        },
        {
          sizes: "M, ML",
          value: "Shimano Ultegra R8100, 52/36, 170mm length"
        },
        {
          sizes: "ML, L, XL",
          value: "Shimano Ultegra R8100, 52/36, 172.5mm length"
        },
        {
          sizes: "XL",
          value: "Shimano Ultegra R8100, 52/36, 175mm length"
        }
      ],
      chainring: null,
      cassette: "Shimano Ultegra R8101, 11-30, 12 speed",
      chain: "Shimano Ultegra/XT M8100",
      brakes: "Shimano Ultegra hydraulic disc, flat mount",
      brakeRotor: "Shimano CL800, centerlock, 160mm",
      wheelFront: "Bontrager Aeolus Pro 51, OCLV Carbon, Tubeless Ready, 100x12mm thru axle",
      wheelRear: [
        {
          sizes: "XS, S, M, ML, L, XL",
          value: "Bontrager Aeolus Pro 51, OCLV Carbon, Tubeless Ready, Shimano 11/12-speed freehub, 142x12mm thru axle"
        },
        {
          sizes: "XS, S, M, ML, L, XL",
          value: "Bontrager Aeolus Pro 51, OCLV Carbon, Tubeless Ready, SRAM XD-R driver, 142x12mm thru axle"
        }
      ],
      rim: null,
      tires: [
        {
          sizes: "XS, S, M, ML, L, XL",
          value: "Bontrager Aeolus RSL RD, Tubeless Ready, cotton construction, aramid bead, 170 tpi, 700x28mm"
        },
        {
          sizes: "XS, S, M, ML, L, XL",
          value: "Pirelli P Zero Race TLR RS, 120 tpi, tubeless compatible, 700x28mm"
        },
        {
          sizes: "XS, S, M, ML, L, XL",
          value: "Pirelli P Zero Race, 120 tpi, tubeless compatible, 700x28mm"
        }
      ],
      weight: "ML - 7.52 kg / 16.58 lbs (with TLR sealant, no tubes, no bottles/cages)"
    },
    overview: "Madone SLR 7 Gen 8 is an aero, featherlight road bike built to race. Its 900 Series OCLV Carbon frame cuts weight and adds aero gains, while IsoFlow tech boosts comfort without sacrificing speed. It’s race-ready with a wireless 2x12 Shimano Ultegra Di2 groupset, Bontrager Aeolus Pro 51 wheels, a Trek Aero RSL one-piece bar/stem, and RSL Aero Bottles and Cages for added drag reduction.",
    modelNumber: "5345358",
    images: [photos["trek-madone-race"], photos["trek-madone-7"], photos["trek-madone-detail"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/road-bikes/performance-road-bikes/madone/f/F213/madone-slr-7-gen-8/46687/",
    price: usdPrice(8999.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 49944,
    name: "Checkpoint ALR 3 Gen 3",
    slug: "checkpoint-alr-3-gen-3",
    category: "Gravel",
    colors: [
      { name: "Dark Carmine", swatch: ["#6c0c15"] },
      { name: "Daintree Green to Power Surge Fade", swatch: ["#224d19", "#7fff00"] },
    ],
    inStock: true,
    sizes: [
      "XS",
      "S",
      "M",
      "ML",
      "L",
      "XL"
    ],
    specs: {
      frame: "300 Series Alpha Aluminum, Internal cable routing, 3S chain keeper, T47, UDH, rack and fender mounts, integrated frame bag mounts, flat mount disc, 142x12mm chamfered thru axle",
      fork: "Trek Checkpoint, full carbon, tapered steerer, rack mounts, fender mounts, flat mount disc, 12x100mm thru axle",
      shock: null,
      shifter: "Shimano CUES 10 Speed Right STU303010R",
      frontDerailleur: null,
      rearDerailleur: "Shimano CUES U6000 GS",
      crank: [
        {
          sizes: "XS, S",
          value: "Shimano CUES FCU60301, 40T ring, 165mm length"
        },
        {
          sizes: "M, ML",
          value: "Shimano CUES FCU60301, 40T ring, 170mm length"
        },
        {
          sizes: "L, XL",
          value: "Shimano CUES FCU60301, 40T ring, 172.5mm length"
        }
      ],
      chainring: null,
      cassette: "Shimano CUES LG300, LINKGLIDE, 11-48, 10 speed",
      chain: "Shimano LG500, 9/10/11 speed",
      brakes: [
        {
          sizes: "XS, S, M, ML, L, XL",
          value: "Tektro C550 mechanical disc brake, dual piston, flat mount 0 offset"
        },
        {
          sizes: "XS, S, M, ML, L, XL",
          value: "Tektro C550 mechanical disc brake, dual piston, flat mount, No adaptor."
        },
        {
          sizes: "XS, S, M, ML, L, XL",
          value: "Shimano CUES U3030"
        }
      ],
      brakeRotor: "Tektro, centerlock, 160mm",
      wheelFront: null,
      wheelRear: null,
      rim: "Bontrager Paradigm 23, Tubeless Ready, 24-hole, 23mm width, Presta valve",
      tires: "Bontrager Girona Comp, wire bead, 60 tpi, 700x42mm",
      weight: "ML - 10.41 kg / 22.96 lbs (with TLR sealant, no tubes)"
    },
    overview: "Checkpoint ALR 3 is an adventure-ready aluminum gravel bike built for exploring beyond the pavement. Its modern endurance geometry keeps you comfortable over rough roads and long miles, while a carbon fork helps smooth out chatter and potholes. With clearance for up to 50mm tires, 10-speed Shimano CUES shifting, mechanical disc brakes, and plenty of mounts for bags and gear, it’s ready for everything from gravel detours to weekend escapes.",
    modelNumber: "5332751",
    images: [photos["gravel-bike-tunnel"], photos["gravel-bike-hilltop"], photos["gravel-bike-trail"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/bikepacking-touring-bikes/checkpoint/checkpoint-alr/f/F224-2/checkpoint-alr-3-gen-3/49944/",
    price: usdPrice(1499.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 47071,
    name: "Checkpoint SL 5 AXS Gen 3",
    slug: "checkpoint-sl-5-axs-gen-3",
    category: "Gravel",
    colors: [
      { name: "Trek Black/Matte Carbon Smoke", swatch: ["#000000", "#999999"] },
      { name: "Lava/Black Olive", swatch: ["#d71729", "#224d19"] },
    ],
    inStock: true,
    sizes: [
      "XS",
      "S",
      "M",
      "ML",
      "L",
      "XL"
    ],
    specs: {
      frame: "500 Series OCLV Carbon, IsoSpeed, downtube storage door, hidden fender mounts, rack mounts, integrated frame bag mounts, RCS Headset System, invisible cable routing, T47, flat mount disc, integrated chainkeeper, removable FD hanger, UDH, 142x12mm chamfered thru axle",
      fork: "Checkpoint full carbon, tapered carbon steerer, fender mounts, triple rack mounts, flat mount disc, 12x100mm chamfered thru axle",
      shock: null,
      shifter: "SRAM Apex AXS, 12 speed",
      frontDerailleur: null,
      rearDerailleur: "SRAM Apex XPLR eTap AXS, 44T max cog",
      crank: [
        {
          sizes: "XS, S",
          value: "SRAM Apex 1, 40T, DUB Wide, 165mm length"
        },
        {
          sizes: "M",
          value: "SRAM Apex 1, 40T, DUB Wide, 170mm length"
        },
        {
          sizes: "ML, L",
          value: "SRAM Apex 1, 40T, DUB Wide, 172.5mm length"
        },
        {
          sizes: "XL",
          value: "SRAM Apex 1, 40T, DUB Wide, 175mm length"
        }
      ],
      chainring: null,
      cassette: "SRAM XPLR PG-1231, 11-44, 12 speed",
      chain: "SRAM Apex, 12 speed",
      brakes: null,
      brakeRotor: "SRAM Paceline, rounded, centerlock, 160mm",
      wheelFront: "Bontrager Paradigm SL TLR rim with CL-712 100x12mm Centerlock Disc hub, 24H, Black spokes and nipples",
      wheelRear: "Bontrager Paradigm SL TLR rim with CL-712 142x12mm Centerlock Disc hub, 24H, Black spokes and nipples",
      rim: null,
      tires: "Bontrager Girona RSL, Tubeless Ready, GR puncture protection, aramid bead, 220 tpi, 700x42mm",
      weight: "ML - 9.50 kg / 20.95 lbs (with TLR sealant, no tubes)"
    },
    overview: "Checkpoint SL 5 AXS Gen 3 is an adventure-ready carbon gravel bike built to chase the horizon. Its lightweight frame features comfort-focused geometry, clearance for 50mm tires (as measured), and plenty of mounts for bags and gear. IsoSpeed tech helps soak up vibrations from rough roads, so you can float over chatter and potholes. Plus, it's equipped with a wireless SRAM Apex XPLR AXS drivetrain that offers plenty of gears for exploring the long, dusty road.",
    modelNumber: "5321633",
    images: [photos["gravel-bike-hilltop"], photos["gravel-bike-tunnel"], photos["gravel-bike-trail"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/bikepacking-touring-bikes/checkpoint/checkpoint-sl/f/F224-1/checkpoint-sl-5-axs-gen-3/47071/",
    price: usdPrice(2999.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 57827,
    name: "Check-OUT SL 5",
    slug: "check-out-sl-5",
    category: "Gravel",
    colors: [
      { name: "Dark Star/Dark Web", swatch: ["#000000"] },
      { name: "Era White/Blue Sage", swatch: ["#ffffff", "#13b3b3"] },
    ],
    inStock: true,
    sizes: [
      "S",
      "M",
      "ML",
      "L",
      "XL"
    ],
    specs: {
      frame: "500 Series OCLV Carbon, integrated frame bag mounts, integrated rack, T47, UDH, 142x12mm chamfered thru axle, 55mm travel",
      fork: "RockShox Rudy XL Ultimate, Charger Race Day 2 Solo Air spring, tapered steerer, 45mm offset, 12x100mm thru axle, 60mm travel",
      shock: "RockShox SIDluxe Ultimate 3P, 170mmx27.5mm",
      shifter: "Shimano GRX RX820, 12 speed",
      frontDerailleur: null,
      rearDerailleur: "Shimano GRX RX822, 51T max cog",
      crank: [
        {
          sizes: "S",
          value: "Shimano GRX RX610, 38T, 165mm length"
        },
        {
          sizes: "M, ML",
          value: "Shimano GRX RX610, 38T, 170mm length"
        },
        {
          sizes: "L, XL",
          value: "Shimano GRX RX610, 38T, 172.5mm length"
        }
      ],
      chainring: null,
      cassette: "Shimano XT M8200, 10-51, 12 speed",
      chain: "Shimano Ultegra/XT M8100",
      brakes: null,
      brakeRotor: "Shimano CL800, centerlock, 160mm",
      wheelFront: "Bontrager Paradigm Comp 25, Tubeless Ready, 25mm rim width, 100x12mm thru axle",
      wheelRear: "Bontrager Paradigm Comp 25, Tubeless Ready, 25mm rim width, Shimano Micro Spline freehub, 142x12 thru axle",
      rim: null,
      tires: "Bontrager Betasso RSL GX, Tubeless ready, aramid bead, 60 tpi, 700x55mm",
      weight: "ML - 11.97 kg / 26.39 lbs (with TLR sealant, no tubes, excluding rear rack)"
    },
    overview: "Check-OUT SL 5 is an adventure-ready full suspension gravel bike for getting way, way out there. Its carbon frame delivers 55mm of rear travel from a RockShox SIDluxe IsoStrut shock, while a RockShox Rudy XL fork smooths rowdy roads and trails with 60mm of travel. It comes ready to explore with Bontrager Paradigm Comp wheels, a 12-speed Shimano GRX drivetrain, and TranzX dropper post.",
    modelNumber: "5338104",
    images: [photos["gravel-bike-trail"], photos["gravel-bike-tunnel"], photos["gravel-bike-hilltop"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/road-bikes/gravel-bikes/check-out/f/F226/check-out-sl-5/57827/",
    price: usdPrice(5799.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 58592,
    name: "FX Sport AL 3",
    slug: "fx-sport-al-3",
    category: "Hybrid",
    colors: [
      { name: "Keswick", swatch: ["#4fb33b"] },
      { name: "Cobra Blood", swatch: ["#d71729"] },
      { name: "Buff Beige", swatch: ["#d2b48c"] },
    ],
    inStock: true,
    sizes: [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    specs: {
      frame: "Alpha Gold Aluminum, internal cable routing, rack & fender mounts, post mount disc, kickstand mount, 135x5mm QR",
      fork: "FX carbon, internal brake routing, fender mounts, rack mounts, ThruSkew 5mm QR",
      shock: null,
      shifter: "Shimano CUES U6000 w/optical gear display, 10 speed",
      frontDerailleur: null,
      rearDerailleur: "Shimano CUES U6000 GS",
      crank: [
        {
          sizes: "XS, S, M",
          value: "Prowheel alloy, 40T narrow-wide ring, 170mm length"
        },
        {
          sizes: "L, XL",
          value: "Prowheel alloy, 40T narrow-wide ring, 175mm length"
        }
      ],
      chainring: null,
      cassette: "Shimano CUES LG300, LINKGLIDE, 11-48, 10 speed",
      chain: "Shimano LG500, 9/10/11 speed",
      brakes: "Shimano hydraulic disc, MT201 lever, UR300 caliper",
      brakeRotor: "Shimano RT26, 6-bolt, 160mm",
      wheelFront: null,
      wheelRear: null,
      rim: "Bontrager Connection, double-wall, 32-hole, 20mm width, schrader valve",
      tires: "Bontrager Girona Comp, wire bead, 60 tpi, 700x42mm",
      weight: "M - 11.10 kg / 24.48 lbs"
    },
    overview: "FX Sport AL 3 is a lightweight hybrid bike built for riders who want to move smoothly between pavement and light gravel. Its lightweight Alpha Gold Aluminum frame and carbon fork keep the ride quick and efficient, while wide Bontrager Girona gravel tires add confidence when the pavement ends. A 10-speed Shimano CUES drivetrain and hydraulic disc brakes round things out with smooth shifting and reliable stopping power wherever the ride takes you.",
    modelNumber: "5339893",
    images: [photos["trek-fx-s5"], photos["trek-7200-hybrid"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/hybrid-bikes/active-fitness-bikes/fx/fx-sport/f/F421-1/fx-sport-al-3/58592/",
    price: usdPrice(999.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 40811,
    name: "Verve 3",
    slug: "verve-3",
    category: "Hybrid",
    colors: [
      { name: "Matte Trek Black", swatch: ["#000000"] },
      { name: "Hex Blue", swatch: ["#006db3"] },
    ],
    inStock: true,
    sizes: [
      "S",
      "M",
      "L",
      "XL"
    ],
    specs: {
      frame: "Alpha Gold Aluminum, internal cable routing, flat mount disc, rack & fender mounts, 135x5mm QR",
      fork: "Verve alloy, steel steerer, internal brake routing, 460mm axle-to-crown, ThruSkew",
      shock: null,
      shifter: "Shimano CUES U6000 w/optical gear display, 10 speed",
      frontDerailleur: null,
      rearDerailleur: "Shimano CUES U6000 GS",
      crank: [
        {
          sizes: "S, M",
          value: "Prowheel alloy, 40T narrow-wide ring, 170mm length"
        },
        {
          sizes: "L, XL",
          value: "Prowheel alloy, 40T narrow-wide ring, 175mm length"
        }
      ],
      chainring: null,
      cassette: "Shimano CUES LG300, LINKGLIDE, 11-48, 10 speed",
      chain: "Shimano LG500, 9/10/11 speed",
      brakes: "Shimano MT200 hydraulic disc",
      brakeRotor: "Shimano RT26, 6-bolt, 160mm",
      wheelFront: null,
      wheelRear: null,
      rim: "Bontrager Paradigm, Tubeless Ready, 32-hole, 21mm width, presta valve",
      tires: "Bontrager H2 Hard-Case Ultimate, wire bead, 60 tpi, 700x45mm",
      weight: "M - 14.05 kg / 30.98 lbs"
    },
    overview: "Verve 3 Disc is an easy-riding hybrid bike designed for comfort on roads, paths, and city streets. The highest-end model in the Verve family features a Shimano CUES 10-speed drivetrain, stable puncture-resistant tires, and vibration-reducing handlebars and grips that make your ride even more comfortable.",
    modelNumber: "5292914",
    images: [photos["trek-7200-hybrid"], photos["trek-navigator-comfort"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/hybrid-bikes/comfort-recreation-bikes/verve/f/F411/verve-3/40811/",
    price: usdPrice(999.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 81361,
    name: "Verve 1 Lowstep",
    slug: "verve-1-lowstep",
    category: "Hybrid",
    colors: [
      { name: "Era White", swatch: ["#ffffff"] },
      { name: "Blue Sage", swatch: ["#13b3b3"] },
    ],
    inStock: true,
    sizes: [
      "XS",
      "S",
      "M",
      "L"
    ],
    specs: {
      frame: "Alpha Gold Aluminum, internal cable routing, flat mount disc, rack & fender mounts, 135x5mm QR",
      fork: "Verve alloy, steel steerer, internal brake routing, 460mm axle-to-crown, ThruSkew",
      shock: null,
      shifter: "Shimano EF500, 8 speed",
      frontDerailleur: "Shimano Tourney TY606, 31.8/34.9mm clamp, top swing, dual pull",
      rearDerailleur: "Shimano Acera M3020-8, 40T max cog",
      crank: "Forged alloy, 46/30, 170mm length",
      chainring: null,
      cassette: "Shimano HG200, 12-32, 8 speed",
      chain: "KMC Z8.3",
      brakes: "Tektro MD-M280 mechanical disc",
      brakeRotor: "Tektro, 6-bolt, 160mm",
      wheelFront: null,
      wheelRear: null,
      rim: "Bontrager Connection, double-wall, 32-hole, 20mm width, schrader valve",
      tires: "Bontrager H2 Comp, wire bead, 30tpi, 700x45mm",
      weight: "M - 14.25 kg / 31.42 lbs"
    },
    overview: "Verve 1 Lowstep is the entry-level model in our comfort-focused Verve family, built to make riding easy and enjoyable. Its lightweight frame makes hopping on and off easy, while an upright riding position keeps you relaxed and in control. An 8-speed drivetrain delivers straightforward shifting, and disc brakes provide reliable stopping power in whatever weather.",
    modelNumber: "5351117",
    images: [photos["trek-navigator-comfort"], photos["trek-7200-hybrid"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/hybrid-bikes/comfort-recreation-bikes/verve/f/F411/verve-1-lowstep/81361/",
    price: usdPrice(599.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 56161,
    name: "FX+ 1",
    slug: "fx-plus-1",
    category: "Electric",
    colors: [
      { name: "Dark Star", swatch: ["#000000"] },
      { name: "Juniper", swatch: ["#224d19"] },
    ],
    inStock: true,
    sizes: [
      "S",
      "M",
      "L",
      "XL"
    ],
    specs: {
      frame: "Alpha Gold Aluminum, internal cable routing, internal battery, rack & fender mounts, flat mount disc brake, kickstand mount, 144.5mm OLD hub motor spacing",
      fork: "Alloy, internal brake routing, fender mounts, rack mounts, ThruSkew 5mm bolt-on skewer",
      shock: null,
      shifter: "Shimano M315, 8 speed",
      frontDerailleur: null,
      rearDerailleur: "Shimano ESSA U2000",
      crank: "Alloy, 40T steel chainring, 170mm length",
      chainring: null,
      cassette: "Shimano HG400, 11-45, 8 speed",
      chain: "KMC Z8.3",
      brakes: "Rush BH-286 hydraulic disc, 180mm rotor",
      brakeRotor: null,
      wheelFront: null,
      wheelRear: null,
      rim: "Alloy double wall, 36h",
      tires: "Bontrager GR0 Comp, wire bead, 60 tpi, 650x50mm",
      weight: "M - 22.10 kg / 48.73 lbs",
      motor: "Hub drive motor, 60 Nm, 500W, 36H, black",
      battery: "520Wh, integrated in down tube",
      eBikeClass: "Class 2",
      maxAssistSpeed: "20 mph"
    },
    overview: "FX+ 1 is a lightweight, versatile fitness e-bike built to make everyday rides faster and more fun. Pedal assist up to 20mph gives you a smooth, natural boost, and the thumb throttle makes getting up to speed feel effortless. Gravel tires add stability across surfaces, while integrated turn signals and a brake light help you stand out and ride with confidence.",
    modelNumber: "5335264",
    images: [photos["trek-verve-e-bike"], photos["trek-fx-s5"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/hybrid-bikes/electric-hybrid-bikes/fx/f/F465T/fx%2B-1/56161/",
    price: usdPrice(1999.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 79216,
    name: "Rail+ 5 Gen 5",
    slug: "rail-plus-5-gen-5",
    category: "Electric",
    colors: [
      { name: "Desert Sage/Brushed Chrome", swatch: ["#ddf2d8"] },
      { name: "Lithium/Gloss Black Splatter", swatch: ["#999999", "#a2613d"] },
    ],
    inStock: true,
    sizes: [
      "S",
      "M",
      "L",
      "XL"
    ],
    specs: {
      frame: "Alpha Platinum Aluminum, Removable Integrated Battery (RIB 2.0), tapered head tube, guided internal routing, Motor Armor, angle-adjust headset, Mino Link adjustable geometry, adjustable leverage rate, 34.9mm seat tube, ABP, UDH, Boost148, 12 mm thru axle, 160 mm travel",
      fork: "RockShox Psylo Silver RC, Solo Air, Motion Control, tapered steerer, 44mm offset, Boost 110, 15mm Maxle Stealth, 160mm travel",
      shock: "RockShox Deluxe Select, 205mm x 65mm",
      shifter: "Shimano Deore M6200",
      frontDerailleur: null,
      rearDerailleur: "Shimano Deore M8200, long cage",
      crank: "FSA alloy, 160mm length",
      chainring: "E*thirteen, 34T, steel",
      cassette: "Shimano M6200, 10-51, 12 speed",
      chain: "Shimano Deore M6100, 12 speed",
      brakes: "Shimano 4-piston hydraulic disc, MT4100 lever, MT420 caliper",
      brakeRotor: "Shimano RT64, centerlock, 203mm",
      wheelFront: null,
      wheelRear: null,
      rim: [
        {
          sizes: "S",
          value: "Bontrager Line TLR 30, 27.5'' Tubeless Ready, 28-hole, Presta valve"
        },
        {
          sizes: "M, L, XL",
          value: "Bontrager Line TLR 30, 29'' Tubeless Ready, 28-hole, Presta valve"
        }
      ],
      tires: [
        {
          sizes: "S",
          value: "Bontrager Gunnison Elite XR, Tubeless Ready, wire bead, 60 tpi, 27.5x2.40''"
        },
        {
          sizes: "M, L, XL",
          value: "Bontrager Gunnison Elite XR, Tubeless Ready, wire bead, 60 tpi, 29x2.40''"
        }
      ],
      weight: "M - 24.78 kg / 54.64 lbs (with TLR sealant, no tubes)",
      motor: "Bosch Performance Line CX (Europe and APAC: 25 km/h, US and ROW: 20 mph / 32 km/h)",
      battery: "Bosch PowerTube 800Wh, smart system",
      eBikeClass: "Class 1",
      maxAssistSpeed: "20 mph"
    },
    overview: "Rail+ 5 is an alloy enduro e-bike that delivers big value for big adventures. Its rugged Alpha Platinum Aluminum frame pairs with a RockShox Deluxe Select shock and Psylo Silver RC fork (160mm rear/front) to smooth out rough terrain. A 12-speed Shimano Deore drivetrain and 4-piston MT420 brakes deliver clean shifting and reliable stopping, while a TranzX dropper and tubeless-ready Bontrager Line TLR 30 wheels complete the build.",
    modelNumber: "5348322",
    images: [photos["trek-full-suspension-mtb"], photos["trek-fuel-full-suspension"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/mountain-bikes/electric-mountain-bikes/rail/f/F344/rail%2B-5-gen-5/79216/",
    price: usdPrice(4999.99),
    lastUpdated: LAST_UPDATED
  },
  {
    id: 64072,
    name: "Charter+ 4S",
    slug: "charter-plus-4s",
    category: "Electric",
    colors: [
      { name: "Dark Web", swatch: ["#000000"] },
      { name: "Fury Red", swatch: ["#d71729"] },
    ],
    inStock: true,
    sizes: [
      "M",
      "L",
      "XL"
    ],
    specs: {
      frame: "Premium Alpha Platinum Aluminum frame, top-load Bosch CompactTube battery, integrated cockpit routing, integrated rack and fenders, adjustable bolt on dropout",
      fork: "SR Suntour SF25-NVX32, coil spring, preload adjuster, 5mm ThruSkew, 63mm travel",
      shock: null,
      shifter: "Shimano U4000, 9 speed",
      frontDerailleur: null,
      rearDerailleur: "Shimano CUES U4000",
      crank: "ProWheel alloy, 170mm length",
      chainring: null,
      cassette: "Shimano LINKGLIDE LG300, 11-46, 9 speed",
      chain: "Shimano LG500, 9/10/11 speed",
      brakes: "Shimano MT200 hydraulic disc",
      brakeRotor: "Shimano RT30, centerlock, 180mm",
      wheelFront: null,
      wheelRear: null,
      rim: "Alloy double wall, 32H",
      tires: "Bontrager E6 Hard-Case Lite, reflective, wire bead, 60tpi, 27.5x2.4''",
      weight: "M - 30.65 kg / 67.58 lbs",
      motor: "Bosch Performance Line Sport, Smart System, 90Nm, 700W, 28 mph",
      battery: "Bosch PowerTube 540Wh",
      eBikeClass: "Class 3",
      maxAssistSpeed: "28 mph"
    },
    overview: "Charter+ is a luxury electric city bike that turns everyday rides into first-class experiences. An adjustable stem and front suspension deliver smooth comfort tailored to your fit, while a 28mph top speed and up to 45-mile range keep you moving fast and far. A sleek top-eject battery makes charging easy, and the bright headlight with high beam boosts visibility. With advanced security via the Bosch eBike Flow app, every detail is designed to elevate your ride.",
    modelNumber: "5343982",
    images: [photos["trek-verve-e-bike"], photos["trek-7200-hybrid"]],
    sourceUrl: "https://www.trekbikes.com/us/en_US/bikes/hybrid-bikes/electric-hybrid-bikes/charter/f/F467x/charter%2B-4s/64072/",
    price: usdPrice(3999.99),
    lastUpdated: LAST_UPDATED
  },
];

export const getBike = (slug: string) => bikes.find((b) => b.slug === slug);
