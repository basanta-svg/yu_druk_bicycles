# YuDruk Bicycle — Website Frontend Overview

_Prepared 7 October 2026 · Website designed and developed by aBit Private Limited_

## 1. What the website is

A marketing and shop website for **YuDruk Bicycle**, an **authorised Trek dealer** with a bicycle shop and service workshop in **Thimphu and Paro, Bhutan**.

Visitors can browse Trek bikes and parts & gear, compare full specifications, add items to a cart, book a service,. **There is no online payment.** Every order, booking and enquiry is sent to the shop on **WhatsApp**, or through the visitor's own email app for the contact form.

The site is frontend-only for now. All content lives in data files inside the project, ready to be replaced by data from the in-house **POS system** later (see §10).

## 2. Technology

| Part | What is used |
|---|---|
| Framework | **Next.js 16.3** (App Router, Turbopack), **React 19** |
| Language | **TypeScript** (strict types for all data) |
| Styling | **Tailwind CSS v4**: utility classes only, no UI component library |
| Fonts | **Unbounded** (headings, mostly uppercase) and **Geist** (body text), via `next/font` |
| Icons | Hand-written inline SVG icons (Lucide-style thin line) in `src/components/icons.tsx` |
| Images | `next/image` with a **custom loader**: Unsplash photos are resized by Unsplash's CDN; local files in `/public` are served as-is |
| State | React state + a small **localStorage cart store** (no Redux or other state library) |
| Backend | None. WhatsApp links (`wa.me`) and `mailto:` links hand orders and messages to the shop |
| Quality | ESLint (`eslint-config-next`), TypeScript type-check, production build, headless-Chrome screenshots at 360–1440px |

Runtime dependencies are just `next`, `react` and `react-dom`. The codebase is about **9,500 lines** of TypeScript/TSX.

## 3. How to run it

Working folder: `D:\yudrukbicycle`

```powershell
npm install      # first time only
npm run dev      # development server → http://localhost:3000 (also on the local network)
npm run build    # production build (run before handing work over)
npm run start    # serve the production build
npm run lint     # code checks — must be clean
```

**Tips**

- Run `npm run dev` in your own terminal for long sessions.
- Don't run `npm run build` while `npm run dev` is running, because both use the `.next` folder. If the dev server ever shows _"Jest worker encountered child process exceptions"_, stop it, delete the `.next` folder and start it again.

## 4. How it is built: architecture

```
Browser
  │
  ├─ Pages (src/app/…/page.tsx)          ← Next.js App Router; most pages are pre-built (static/SSG)
  │     └─ Page shell: ShopProvider → UtilityBar → SiteHeader → content → SiteFooter
  │
  ├─ Components (src/components/…)      ← reusable UI, grouped by area (home, shop, product, bikes…)
  │     └─ "use client" only where interaction is needed (filters, cart, sliders, menus, forms)
  │
  ├─ Content & data (src/data/…)        ← ALL text, products, bikes, prices, contacts live here
  │
  └─ Helpers (src/lib/…)                ← cart store, site search, price formatting, image loader
```

**Principles followed throughout**

- **Content is separate from layout.** Changing a price, a phone number or an FAQ answer means editing one data file, not a page.
- **Server-first.** Pages are rendered and pre-built on the server for speed and SEO. Only interactive parts run in the browser.
- **Mobile-first, responsive.** Checked at 360, 390, 768, 1024 and 1440px, with no sideways scrolling and enlarged tap targets.
- **One design system.** The same tokens, type scale, buttons and card styles are used everywhere (see §6).
- **Reuse over copies.** For example, the Trek bike page and the shop product page share the same gallery, tabs, share menu and related-items row.
- **Accessible.** Semantic HTML, labelled buttons, keyboard-operable menus and dropdowns, and "reduced motion" respected.

## 5. Pages (site map)

| Route | Page | Notes |
|---|---|---|
| `/` | Homepage | Hero slider, category tiles, "Simply Explore" products (with tabs), **"Find your kind of ride" slider** (5 Trek bike types), sale row with live countdown, servicing teaser, blog posts |
| `/bikes` | Bikes | 15 **Trek** bikes, category tabs (Mountain · Road · Gravel · Hybrid · Electric), sort; `?type=` opens a tab |
| `/bikes/[slug]` | Trek bike page (15) | Gallery with zoom + full-screen view, Nu. price, stock status, Trek colour swatches, sizes, qty, Add to cart, Buy on WhatsApp, share, Description / Specifications tabs, related bikes |
| `/shop` | Shop | Trek bikes + parts & gear (49 items) with sidebar filters (availability, category, **brand = Trek**, colour, size, price slider), filter chips, sort, pagination, mobile filter drawer; `?category=`, `?brand=`, `?deals=1` |
| `/shop/[slug]` | Product page (34) | Parts & gear: gallery, options, cart, WhatsApp, tabs, related products |
| `/service` | Bike Servicing | Steps, 4 service packages, repair price list, booking form (→ WhatsApp), Thimphu & Paro service centres with maps |
| `/cart` | Cart | Items saved in the browser, quantity, totals, **Enquire on WhatsApp** with the full order |
| `/search` | Search results | Full results for `?q=`; quick search also opens from the header (or `/`, Ctrl+K) |
| `/about`, `/team` | About Us, Our Team | Story, split sections, partner strip; team cards |
| `/blog`, `/blog/[slug]` | Blog | Featured post + grid, 4 articles |
| `/faq`, `/terms` | FAQ, Terms & Conditions | Accordion; terms with sticky contents list |
| `/contact` | Contact | Details, socials, contact form (opens the visitor's email app), map |
| 404 | Not found | Custom "4 (spinning wheel) 4" page |

**Navigation.** The header shows Home · Shop · **Bikes** · Servicing · Contact, plus search and cart. The ☰ side menu adds About ▾ and Blog.

**Redirects** (`next.config.ts`). Removed pages send visitors somewhere useful: old sample-bike URLs and `/bike-hire` go to `/bikes`, and old team profiles go to `/team`.

## 6. Design system

Defined once in `src/app/globals.css` (Tailwind v4 `@theme` and `@utility`):

- **Colours:** accent orange `#FF4E00`, black, white, light grey cards `#F2F2F2`, muted grey `#7D7D7D`, thin `neutral-200` borders.
- **Type scale:** `t-h1` 77px · `t-h2` 48 · `t-h3` 38 · `t-h4` 24 · `t-h5` 14 · `eyebrow` 10px · `t-body` 15/24. All scale down smoothly on phones.
- **Layout:** `container-x` (1300px max width, 28px side padding) and `section-y` (64–110px vertical spacing, used on every homepage section).
- **Buttons:** `btn` + `btn-primary` (solid orange) or `btn-outline` (orange border that fills on hover).
- **Cards:** shop, bike and homepage product cards share one look: photo with hover swap and arrows, colour dots, brand, name, category, In stock / Out of stock, price, orange action button.
- **Motion:** `<Reveal>` fade/slide-in on scroll; hover zooms; all disabled for visitors who prefer reduced motion.
- **Brand assets:** stacked "YUDRUK / BICYCLE." logo (`Logo.tsx`); site icon, favicon and Apple touch icon made from it.

## 7. Content & data layer (`src/data`)

| File | Contents |
|---|---|
| `site.ts` | WhatsApp number, site URL, contact details, Thimphu & Paro locations, social links, WhatsApp/email message builders |
| `bikes.ts` | **15 Trek bikes**: name, category, price (USD from Trek → Nu.), colours with swatch colours, sizes, full specs, overview text, Trek model no., stock flag, photos, source URL |
| `shop.ts` | 34 parts & gear products (sample data), categories, colours, sizes, sort options |
| `catalogue.ts` | Combines Trek bikes + parts into one list for the Shop page (filters, categories, brands, price range) |
| `productDetail.ts` | Builds each shop product page (description, specs, gallery, related items) |
| `home.ts` | Navigation, hero slides, tiles, homepage products, bike-type slider tiles, sale countdown, footer links |
| `service.ts`, `blog.ts`, `team.ts`, `faq.ts`, `terms.ts`, `about.ts` | Page content |

### How the Trek bike data was gathered

- **Source:** only the official **trekbikes.com** (US site). robots.txt was checked first and allows product pages.
- **Selection:** 3 bikes per category (Mountain, Road, Gravel, Hybrid, Electric), fetched politely with pauses.
- **Extraction:** product pages load their specs with JavaScript, so they were opened in a headless Chrome browser. The values were copied **exactly**: price, colours (with Trek's own swatch colours), sizes, full spec sheet, overview text and model number.
- **Missing values:** anything Trek doesn't list is stored as empty and hidden on the page, e.g. the Fuel EX weight, and brakes on three bikes where only rotors are listed.
- **Prices:** converted from USD to Ngultrum with one constant, `USD_TO_NU` (96.3, October 2026), in `bikes.ts`.
- **Snapshot date:** data taken **7 Oct 2026**. Re-check prices and specs before launch.

### Images

- **Site photos:** Unsplash photos, each checked for visible third-party brand text.
- **Trek bike photos:** freely licensed photos from **Wikimedia Commons**, stored in `public/images/bikes/`. They are **illustrative** (older Trek models of the same type, or brand-free bikes), not the exact model.
- Credits for the bike photos are kept in `bikes.ts`. Several licences (CC BY / CC BY-SA) require crediting the photographer wherever the photo is shown, so replace these with real product photos (e.g. from the POS) before going live, or add a photo-credits page.

## 8. How the key features work

- **Cart** (`src/lib/cartStore.ts`): saved in the visitor's browser (localStorage) and synced across pages and tabs. "Added to cart" toast. The cart page sends the whole order as one WhatsApp message.
- **WhatsApp ordering:** "Buy on WhatsApp" / "Enquire on WhatsApp" open a chat pre-filled with product, colour, size, quantity, price and page link. Out-of-stock items switch to "Ask about restock".
- **Stock status:** green "In stock" / red "Out of stock" on every card and product page. Out of stock shows a "Sold out" badge, a greyed photo and a disabled "Add to cart". Trek bikes use an `inStock` flag (currently all in stock, until the POS provides real stock).
- **Shop filters** (`useShopFilters.ts`): category, brand, colour, size, price range, on sale, in stock, six sort orders, 12 per page, all on one combined list of bikes and products.
- **Site search** (`src/lib/searchIndex.ts`): one index of bikes, products, articles, categories, brands and pages, ranked by how well titles match. Shortcut keys `/` and Ctrl+K.
- **Service booking & contact:** forms with validation. Service bookings go to WhatsApp; the contact form opens the visitor's email app.
- **Homepage sliders:** hero slider; the "Find your kind of ride" slider with arrow buttons and swipe; a live sale countdown (`SALE_ENDS_AT`).

## 9. Folder structure

```
D:\yudrukbicycle
├─ src/
│  ├─ app/                 pages (one folder per route), layout.tsx (fonts, metadata), globals.css (design system), icons
│  ├─ components/
│  │  ├─ home/             header, nav dropdown, footer, hero, tiles, bike-type slider, product rows, cart context…
│  │  ├─ bikes/            Bikes page view, bike card, bike page (summary, specs, colour dots)
│  │  ├─ shop/             shop view, filter sidebar, filter logic, pagination, product card
│  │  ├─ product/          shared product-page parts: gallery, summary, tabs, share menu, related row
│  │  ├─ about/ blog/ cart/ contact/ faq/ search/ service/ team/
│  │  └─ (root)            Breadcrumb, Logo, QtyStepper, SortMenu, StockStatus, WhatsAppButton, icons
│  ├─ data/                all content and catalogue data (see §7)
│  └─ lib/                 cartStore, searchIndex, format (prices, image URLs), unsplashLoader
├─ public/images/bikes/    15 Trek bike photos (Wikimedia Commons)
├─ next.config.ts          image loader, redirects, dev settings
├─ CLAUDE.md               detailed developer notes (working rules, status, open items)
└─ PROJECT_OVERVIEW.md     this file
```

## 10. Planned: POS integration

The site is structured so the in-house POS can become the single source of products later.

- **Products & bikes:** `bikes.ts`, `shop.ts` and `catalogue.ts` define the exact fields the pages need (name, category, price in Nu., colours, sizes, stock, images, specs). A POS feed only has to fill the same shape.
- **Stock:** each item already has an in-stock flag that drives badges, buttons and filters.
- **Images & names:** cards and product pages simply display whatever image paths and names the data provides.
- **Cart & orders:** today the cart becomes a WhatsApp message. With a POS/API, the same cart data can be posted as an order instead.

## 11. Open items before launch

- [ ] Set `SITE_URL` in `site.ts` to the live domain (used in WhatsApp product links).
- [ ] Replace the illustrative bike photos and the sample parts & gear products with real products, photos and stock (POS).
- [ ] Re-check Trek prices and specs, and update `USD_TO_NU` or switch to POS prices.
- [ ] Social media links, exact map pins, addresses and opening hours for Thimphu & Paro.
- [ ] Real service and repair prices, team names and photos.
- [ ] Legal review of Terms & Conditions; FAQ details (payments, delivery, returns).
- [ ] Optional: send the contact form directly (email service and server route) instead of opening the visitor's email app.
- [ ] Hosting and deployment (e.g. any Node.js host or Vercel), then a final Lighthouse check (speed, accessibility, SEO).

---

_For day-to-day development details (working rules, every change made, and known placeholders) see `CLAUDE.md` in the same folder._
