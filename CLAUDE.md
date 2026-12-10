@AGENTS.md

# YuDruk Bicycle — project notes

Marketing + e-commerce-style website for **YuDruk Bicycle**, a bicycle shop & service workshop in Thimphu and Paro, Bhutan.
Built with Next.js (App Router) + TypeScript + Tailwind CSS v4. No backend: orders, bookings and enquiries go to the shop by **WhatsApp** (or the visitor's email app).

_Last updated: 2026-10-07_

## Run it

Working directory: `D:\yudrukbicycle` (Windows, PowerShell).

```powershell
npm run dev     # http://localhost:3000 (also http://<LAN-IP>:3000)
npm run build   # production build — run before reporting work as done
npm run lint    # ESLint — must be clean
npm run start   # serve the production build
```

- Next.js **16.3** (Turbopack), React 19, Tailwind v4 (`@import "tailwindcss"` + `@theme`/`@utility` in `globals.css`), Node 26.
- Next 16 differs from older versions — check `node_modules/next/dist/docs/` before using an API (see AGENTS.md). Notes learned so far:
  - `params` / `searchParams` are Promises; type pages with the global `PageProps<"/route/[slug]">` / `LayoutProps`.
  - `next/image`: use `preload` (not `priority`). Images use a **custom loader** (`src/lib/unsplashLoader.ts`, set in `next.config.ts`) that asks Unsplash's CDN for the right width.
- `/shop` is dynamic (reads `?category=` / `?deals=`); everything else is static / SSG.

## Working rules (from the owner)

- **Don't run git commands** (no add/commit/push) unless explicitly asked. Only the initial create-next-app commit exists.
- Show a short plan before big changes; ask only for decisions that genuinely need the owner (e.g. content/contact details).
- Keep the design system exactly; mobile-first; functional components; Tailwind only (no UI libraries).
- **YuDruk is an authorised Trek dealer** (owner confirmed 2026-10-07): Trek names/model names are used on `/bikes`. Trek bike data must come ONLY from trekbikes.com (exact values; null if not listed) — never from memory or other sites; don't download/hotlink Trek images.
- Elsewhere: **no other third-party logos or brand names** in content or photos. Every Unsplash photo is visually checked (including zoomed) for readable brand text before use — several were rejected/replaced for this reason (see "Photos" below).
- Prices are in **Bhutanese Ngultrum** (`formatPrice` → "Nu. 1,12,000", Indian digit grouping).
- After changes: `npm run lint` + `npm run build`, then check pages (headless Chrome at 360/390/768/1024/1440 widths).

## Design system

- Font: **Unbounded** (`font-display`, loaded in `src/app/layout.tsx`), mostly UPPERCASE. Body copy uses Geist (`font-sans`).
- Colours (`@theme` in `globals.css`): `accent` #FF4E00, black, white, `card` #F2F2F2 (light grey), `muted` #7D7D7D; borders `neutral-200`.
- Type utilities: `t-h1` (77px) `t-h2` (48) `t-h3` (38) `t-h4` (24) `t-h5` (14), `eyebrow` (10px grey), `t-body` (15/24) — all clamp() down on mobile.
- Layout utilities: `container-x` (1300px max + 28px side padding), `section-y` (~64–110px vertical). Homepage: every content section uses `section-y` (Bike Types has top only — tiles run edge-to-edge at the bottom) and section headings sit `mb-10 md:mb-12` above their content.
- Buttons: `btn` + `btn-primary` (solid orange) or `btn-outline` (1.5px orange border, ~17px radius, fills orange on hover).
- Motion: `<Reveal>` fade/slide-in on scroll (`from="left|right|bottom"`), respects `prefers-reduced-motion`.
- Icons: inline SVG components in `src/components/icons.tsx` (Lucide-style thin line). Add new icons there.
- Browser/app icon: `src/app/icon.svg` (black rounded square, white geometric "Y", orange dot — from the logo), plus `favicon.ico` (48px PNG-in-ICO) and `apple-icon.png` (180px, full-bleed) rendered from it. Replaced the default Next.js favicon.
- `next.config.ts` has `devIndicators: false` (hides the dev-only "N" button; errors still show).
- Logo: `src/components/Logo.tsx` — SVGs in `src/assets/Yu-Druk logo/` (2026-12-10; `tone="white"|"black"` sets the "Bicycles" text colour), used in header, side menu and footer. `app/icon.svg`, `icon.png`, `favicon.ico`, `apple-icon.png` are generated from the dragon mark (first path of the SVG).

## Site map

| Route | What |
|---|---|
| `/` | Homepage: hero slider, category tiles (full-cover photos: Our Bikes → /bikes · Bike Servicing → /service "Book a Service" · Helmets & Gear · Bike Parts), "Simply Explore" products, "Find your kind of ride" **slider** (`BikeTypes.tsx`, client: 5 edge-to-edge tiles for the Trek categories — Mountain · Road · Gravel · Hybrid · Electric — 4 visible on desktop, ‹ › arrows in the heading row (disabled at the ends), snap-scroll/swipe; count + in-stock "from" price from `bikes.ts`; tiles → `/bikes?type=`; data `bikeTypeCards` in `home.ts`, Electric = orange bolt tile), sale row with live countdown (`SALE_ENDS_AT` in `home.ts`), servicing teaser (`ServicingSection.tsx`: packages → `/service#packages`, Book → `/service#book`), blog |
| `/about` | About Us (title banner, intro, split blocks, partner logo strip, blog row) |
| `/team` | Our Team — 6 placeholder members (monogram tiles, role, short bio). Profile pages were removed; `/team/:slug` redirects to `/team` |
| `/shop` | Shop = **15 Trek bikes + parts & gear** (`src/data/catalogue.ts` combines `bikes.ts` + `shop.ts` into `ShopItem`s; Trek bikes render with `BikeCard`, products with `ShopProductCard`). Sidebar filters: availability (on sale / in stock), category (Featured, Mountain/Road/Gravel/Hybrid/Electric Bikes, then parts & gear), colour (bike swatches mapped to nearest colour family), size (letter sizes only), price slider (max from catalogue), removable chips, sort, `?deals=1`, pagination (12/page), mobile drawer. The 12 old sample bikes were removed 2026-10-07 (their `/shop/<slug>` and old `/bikes/<slug>` URLs 308 → `/bikes`) |
| `/shop/[slug]` | Product detail (34 parts & gear products): gallery + lightbox + zoom, options, qty, Add to cart, **Buy on WhatsApp**, share, tabs (description/info — reviews removed on request), related products |
| `/bikes` | **15 Trek bikes** from `src/data/bikes.ts` (3 each: Mountain · Road · Gravel · Hybrid · Electric) with category tabs + sort (recommended / price). `?type=mountain|road|gravel|hybrid|electric` preselects a tab; old slugs `road-gravel`→Road, `hybrid-city`→Hybrid still work (homepage tiles, footer). Cards: `components/bikes/BikeCard.tsx` |
| `/bikes/[slug]` | Trek bike page (SSG, 15) — **same layout as `/shop/[slug]`** (`components/bikes/BikeView.tsx`): `ProductGallery` (zoom + lightbox), `BikeSummary` (like ProductSummary: Nu. price, stock status, Trek overview, colour swatch circles (Trek's own swatch colours, two-tone = top/bottom half via `ColorDot`) + size buttons, qty + Add to cart + Buy on WhatsApp, share, meta: Trek model no./category/brand/specs source), `DetailTabs` Description (Trek overview) / Specifications (`BikeSpecs`, grouped tables, per-size values), then `RelatedRow` "Related bikes" with `BikeCard`s |
| `/search` | Full search results (`?q=`), type tabs, product cards; linked from the search overlay ("View all results") |
| 404 | `src/app/not-found.tsx` — "4(spinning wheel)4", quick links |
| `/service` | Bike servicing: steps, 4 packages, repair price list, booking form (→ WhatsApp), **Thimphu & Paro service centres** with maps |
| `/blog`, `/blog/[slug]` | Blog index (featured + "More stories" grid; categories removed on request) and 4 articles; author bylines link to `/team#<member>` |
| `/faq` | FAQ (5 topics, accordion) |
| `/terms` | Terms & Conditions (13 sections, sticky TOC) — placeholder legal wording |
| `/contact` | Contact details, socials, contact form (→ visitor's email app), Google Map |
| `/cart` | Cart table (stacked cards on mobile), totals, **Enquire on WhatsApp** (full cart in the message) |

Header nav (`homeNav` in `src/data/home.ts`): desktop bar = Home · Shop · Bikes (→ /bikes) · Servicing (`/service`) · Contact. About ▾ (About Us, Our Team, FAQ, Terms & Conditions) and Blog have `menuOnly: true` — they appear only in the ☰ side menu (full list: Home · About · Shop · Bikes · Servicing · Blog · Contact). Search icon + cart button on the right. Desktop dropdown = `NavDropdown.tsx`; side menu (☰) shows About / Bikes sub-links on hover or via the arrow toggle (one open at a time; closes when the pointer leaves the list).

## Where things live

- `src/app/*/page.tsx` — pages. Most pages use the same shell: `ShopProvider` → `UtilityBar` → `SiteHeader variant="solid" active="…"` → content → `SiteFooter`. The homepage uses the overlay (transparent) header.
- `src/data/` — **all content**:
  - `site.ts` — `WHATSAPP_NUMBER`, `SITE_URL`, `CONTACT` (phone, email, address, hours, map), `LOCATIONS` (Thimphu & Paro shops/service centres — used by footer + service page), `SOCIAL_LINKS`, WhatsApp/email message builders.
  - `bikes.ts` — **Trek bikes** (`Bike` interface: id = Trek product code, name, slug, category, price `{usd, nu}`, specs, colors, inStock, sizes, overview, modelNumber, images, sourceUrl, lastUpdated). Generated from trekbikes.com on 2026-10-07 — values exact; `SpecValue` is a string, a per-size list `{sizes, value}[]`, or null. `USD_TO_NU` = 96.3 (mid-market Oct 2026) converts prices — update it when the rate moves. Each bike also has `colors: {name, swatch[]}[]` (swatch hex values as rendered on trekbikes.com, 2026-10-07), `inStock` (placeholder: all true — set false to show Out of stock / Sold out / Ask about restock like the shop; will come from the POS), `overview` (Trek's overview paragraph), `modelNumber` (Trek model no.) and `images: BikePhoto[]` → the `photos` table in bikes.ts (src, author, licence, source).
  - `shop.ts` — **34 parts & gear products** (sample data, made-up brands), categories, colours, sizes, sort options, `productSlug`, `effectivePrice`. No bikes any more.
  - `catalogue.ts` — Shop page list: `shopItems` (Trek bikes first, then products), `filterCategories`, `filterBrands` (Trek), `shopPriceMax`, `bikeShopCategory()`.
  - `productDetail.ts` — builds the shop product page object (parts & gear; text generated per group).
  - `home.ts` — nav, hero slides, category tiles, homepage products (`exploreProducts` mixes parts with 3 Trek bikes via `fromBike`; `saleProducts` = parts on sale), `bikeTypeCards`, footer columns.
  - `about.ts`, `blog.ts`, `team.ts`, `faq.ts`, `terms.ts`, `service.ts`.
- `src/lib/` — `cartStore.ts` (localStorage cart, `useSyncExternalStore`), `searchIndex.ts` (site search), `format.ts` (`formatPrice`, `unsplash()`), `unsplashLoader.ts`.
- `src/components/` — grouped by area (`home`, `about`, `shop`, `product`, `bikes`, `blog`, `cart`, `contact`, `service`, `team`, `faq`, `search`) plus shared `Breadcrumb`, `Logo`, `QtyStepper`, `SortMenu`, `WhatsAppButton`, `icons`.

## How the key features work

- **Stock status**: `isInStock` (shop.ts) = not `badge: "Sold"`. `components/StockStatus.tsx` = plain text label (green dot + green "In stock" / RED "Out of stock" (product page: "Temporarily out of stock"), no pill/border — owner preference) on every product card (shop, bikes, search, Bike Finder, homepage) and under the price on product pages; product meta list also has "Availability:". Out of stock → Add to cart disabled "Sold out", WhatsApp button = "Ask about restock", card badge "Sold out". No quantities yet. 8 sample products are out of stock: Scout HT 24, Jomolhari Tourer, Volt Range Pack 700, Steel Classic Frame, V-Brake Commuter Kit, Cork Touring Grips, Bar-End Mirror, Club Ride Jersey.
- **Card "Add to cart" popup** (2026-12-08): every product card (homepage `ProductCard`, shop/search/related `ShopProductCard`, `BikeCard`) has a "+" button then a "→" view-product link (`components/QuickAddButton.tsx`) that opens a popup (portal to body) to pick colour / size / qty, then adds to the cart with the same id/name/options as the product pages. Data built by `src/data/quickAdd.ts` (`quickAddFromShop`, `quickAddFromBike`; homepage `Product.quickAdd`). Single-colour shop products show no colour choice (like the product page); Add is disabled until required options are picked. Sold-out cards show only the "→" link.
- **Cart panel** (2026-12-08): the header cart button (and the toast's "View cart") opens `components/cart/CartDrawer.tsx`, rendered by `ShopProvider` (`openCart()` in `useShop`): slides in from the right, half the screen on ≥640px (min 420px), 92% on phones; items with qty/remove, subtotal, "View cart" → `/cart`, Enquire on WhatsApp.
- **Cart**: `src/lib/cartStore.ts` stores items in localStorage (`yudruk-cart-v1`), synced across pages/tabs. `ShopContext` exposes it via `useShop()` and shows the "Added to cart · View cart" toast. Header cart button links to `/cart`. No checkout — the cart page sends the order on WhatsApp.
- **WhatsApp**: all enquiries go to `WHATSAPP_NUMBER` (`97517444917` = +975 17444917). Messages: product "Buy on WhatsApp" (name, qty, colour, price, product link), cart enquiry, service booking, help/chat links. Product links use `SITE_URL` (empty → current origin, i.e. localhost while developing).
- **Contact form**: validates, then opens the visitor's email app (`mailto:`) addressed to `CONTACT.email` (info@trekbhutan.com). No server-side sending yet.
- **Search**: header search icon, `/` or Ctrl+K opens `SearchOverlay`; `searchIndex.ts` indexes products, bikes, blog text, categories, brands and pages. Before typing it shows popular searches + all categories.
- **Shop filters**: `useShopFilters.ts` (category, colours, sizes, price applied on "Filter", sort, pagination). `/shop?category=X` pre-selects a category (Brand filter + `?brand=` removed 2026-12-08; the "Trek" search result opens `/bikes`) (used by product meta links/breadcrumbs).
- **Redirects** (`next.config.ts`): 5 old sample `/bikes/<slug>` URLs → matching `/shop/<slug>` (the catch-all `/bikes/:slug` redirect was removed 2026-10-07 — other `/bikes/<slug>` are Trek pages); `/team/<slug>` → `/team`; `/bike-hire` → `/bikes` (Bike Hire page removed 2026-10-07).
- **Footer**: feature row, 4 link columns (real links), Thimphu + Paro locations (from `LOCATIONS`), copyright + credit "Website designed and developed by **aBit Private Limited**" → https://abit.bt.

## Photos

- **Trek bike photos** (`public/images/bikes/`, 15 files, 1280px): from **Wikimedia Commons** (free licences CC0 / CC BY / CC BY-SA; credit lines in the `photos` table. **On-page credits + "illustrative" note + price-conversion notes were removed on request 2026-10-07** — products/images will come from the in-house POS later; CC BY/BY-SA photos legally need credit while shown, so replace them with POS/own photos before launch or add a credits page). Unsplash blocks automated search (bot protection), so it wasn't used for these. They're **illustrative**: older/other Trek models of the same type where Commons has one (Marlin 5, Trek 3700, Trek Fuel full-sus ×2, Trek 1.1, Madone ×3, FX S5, Trek 7200, Navigator, Verve+ e-bike), brand-free bikes for gravel (3). Rail+ (e-MTB) uses a non-electric Trek full-sus photo — no free e-MTB photo found. Replace with real Trek/shop photos when available (edit the `photos` table).
- `unsplash()` passes local paths ("/…") through unchanged, and the image loader serves local files as-is.
- All photos are Unsplash, referenced by photo id (`unsplash("1234-abcd")`). They're loaded from Unsplash's CDN (not stored in `/public`).
- **2026-10-06 audit:** several catalogue photos DO show readable brand text and should be replaced: `img.mtbOrange` 1563990308267 ("SCHWALBE" tyre + branded battery), `img.mtbRed` 1575585269294 ("ROCKSHOX" fork, "WTB" rims, frame brand — also the /bikes PageTitle), `img.citySilver` 1571068316344 (frame + "RAZOR" rims), `img.shoe` 1491553895911 (Nike swoosh), `img.commuter` 1501147830916 (Nike shoe), `img.gravelSunset` 1511994298241 (frame/bag lettering, smaller), `img.mtbTire` 1572111504021 (frame lettering — also the /service PageTitle), `img.brakeRed` 1648817709811 ("Torque…" rotor text), `img.cruiser` 1568849676085 (street-sign text).
- Rejected for visible brand logos/text (don't reuse): peloton race shot, aero-helmet rider, two e-bike photos (battery brand names), downhill rider, energy-drink BMX, workshop crankset photo, road-race photo, "Rapha" jersey rider, tyre-branded gravel bike banner, fork with model text banner.
- Team members use monogram tiles (no stock faces of strangers as named staff). `TeamMember.photo` is ready for real photos.

## Status — done

Homepage · About · Our Team · Shop (Trek bikes + 34 parts & gear; filters/sort/pagination/drawer) · 34 product pages + 15 Trek bike pages · Bikes · Service (packages, booking, Thimphu & Paro centres) · Blog + 4 articles · FAQ · Terms · Contact (form, socials, map) · Cart (localStorage, WhatsApp enquiry) · site search · About dropdown (desktop + side menu) · mobile responsiveness audited at 360/390/768/1024 (no horizontal overflow; tap targets enlarged) · footer credit to aBit.

Removed on request: newsletter sign-ups (homepage, About, footer — no backend), product reviews + star ratings + "Top rated" sort, team specialties, wishlist (everywhere), compare buttons, header user icon, utility-bar "Find a Dealer / EN-RU / Shipping", homepage "Ride further" marquee + photo carousel, team profile pages, Bike Hire page + homepage "Tuned By Riders" feature banner (2026-10-07), old placeholder `/bikes` data and the old emerald Navbar.

## Open items / placeholders (need the owner)

- **Social links**: `SOCIAL_LINKS` in `site.ts` are `#` — need Instagram, TikTok, YouTube URLs.
- **Exact map pins & addresses**: Thimphu ("Norzin Lam") and Paro ("Main Town, Paro") are approximate; Paro phone currently uses the main number.
- **Opening hours** (contact page + `LOCATIONS`) are placeholders.
- **Service & repair prices** (`src/data/service.ts`) are placeholders.
- **Team** names/roles/bios/photos (`src/data/team.ts`) are placeholders (names match blog authors).
- **FAQ & Terms** content includes assumptions (payment methods, delivery, 30-day returns, 48-h holds, free first service) — Terms need legal review.
- **Products/catalogue** (`shop.ts`) are sample data with generic brands; product galleries reuse photos; real product photography recommended.
- **Trek bikes**: used everywhere (Bikes, Shop, homepage, Bike Finder, search) since 2026-10-07; the 12 sample bikes are gone. Parts & gear in the shop are still sample data with made-up brands (not in the Brand filter). Trek data is a 2026-10-07 snapshot — re-check prices/specs on trekbikes.com before launch. Missing on Trek's pages (null): Fuel EX 9.8 weight + shifter; brakes on Domane SL 4, Checkpoint SL 5 AXS, Check-OUT SL 5 (only rotors listed). Bike photos are illustrative Commons photos (see Photos) — real product photography recommended.
- **`SITE_URL`** must be set to the live domain before launch (WhatsApp product links).
- **Contact form email**: currently opens the visitor's email app. True background sending needs a mail service (e.g. Resend/SMTP) + server route.
- No real payments/checkout, wishlist, compare or accounts (by design for now).
- The dev server started from Claude Code stops after ~2 h, or sooner when the PC runs low on memory (it often has under 1 GB free). Run `npm run dev` in your own terminal for longer sessions.
- **Dev-server crash ("Jest worker encountered 2 child process exceptions" / EPIPE / 500s from stale code, or every `/shop/<slug>` and `/bikes/<slug>` page suddenly 404s — seen 2026-12-08 after the server was killed for low memory):** a killed `npm run dev` can leave orphan `next … start-server.js` + Turbopack worker processes on :3000. Fix: stop only this project's node chain (check the command line contains `yudrukbicycle`), delete `.next`, run `npm run dev` again. **Never run `npm run build` while the dev server is running** (both use `.next`); stop dev first, build, then restart dev.

## Session log — 2026-10-07

In order:
1. Ran on localhost.
2. Removed the Bike Hire page (redirect `/bike-hire` → `/bikes`).
3. Side-menu logo 16 → 24px.
4. "View All Products" CTA under Simply Explore; removed the feature-banner gradient, then the whole "Tuned By Riders" banner.
5. Uniform `section-y` spacing on the homepage; Blog section padding.
6. **Trek data** taken from trekbikes.com only:
   - robots.txt checked; specs read with headless Chrome because the pages render them with JavaScript
   - 15 bikes; prices converted at USD_TO_NU 96.3
   - overview text, model numbers and swatch colours also from Trek
7. Bike photos from Wikimedia Commons. Unsplash blocks automated access, so it wasn't used.
8. Bike card and page moved to the shop product layout; the shared parts were extracted (`DetailTabs`, `SharePopover`, `RelatedRow`).
9. Removed on request: the price-conversion note and the photo-credit / "illustrative" lines. **CC BY/BY-SA photos legally need credit while shown**, so replace them before launch.
10. Colour swatch circles (Trek swatch hex) and In stock / Out of stock for bikes (`inStock` placeholder, all true).
11. Header "Bikes" made label-only (menu: Bikes, Bike Finder).
12. Homepage bike-type tiles became a slider of the 5 Trek types.
13. **Shop:** the 12 sample bikes were replaced by the Trek bikes (`catalogue.ts`); Brand filter = Trek only; Bike Finder and search moved to Trek.
14. Wrote `PROJECT_OVERVIEW.md`, a non-technical overview of how the frontend was built.

## Discussed but not built yet (frontend gaps for bicycles, 2026-10-07)

**Owner input still needed:**
- what customers ask about first
- whether to start the quick wins
- what product data the POS will provide

Suggested order:

1. **Quick wins** (no owner input needed):
   - Open Graph / WhatsApp share previews per bike
   - `sitemap.xml` + `robots.txt`
   - Product JSON-LD
   - resized/WebP versions of `public/images/bikes` (currently 1280px originals, 400–990 KB, served as-is by the custom loader)
   - "Book a test ride" button on each bike page
   - filters on `/bikes` (price, size, in stock, material, wheel size)
   - per-bike size chart from Trek's Sizing section (trekbikes.com only)
2. **Need the owner:**
   - payment / delivery / warranty / instalment info on bike pages
   - bring back Compare (removed earlier on request)
   - kids' and women's bikes
   - "Complete your ride" accessories
   - Bhutan-specific notes per bike
   - geometry tables
3. **Need the POS:**
   - real photos per colour
   - Nu. prices
   - stock per size and colour (grey out unavailable combinations)
   - analytics on WhatsApp clicks
- **2026-10-19:** Bike Finder page removed (route, component, data, links); footer trimmed to real pages only.
