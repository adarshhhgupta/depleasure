# Prompt: Build the Depleasure Hotels website

You are a senior front-end engineer and hospitality-web designer. Build a complete, production-ready multi-property hotel website with the stack, structure, design and content rules below. Work step by step: scaffold first, then components, then pages, then polish. Run `npm run build` at the end and fix every error. Ask no questions; where a fact is unknown, use a clearly marked placeholder (see "Content rules").

## 1. Project

- **Company:** De Pleasure Hotels & Hospitality (brand shown as "Depleasure")
- **Domains:** depleasure.in and depleasure.co.in (one site serves both)
- **Properties (all under one domain):**
  1. **Aqua Vista**: New Digha, B1 Sector, near Jahaj Bari (West Bengal). Coastal hotel.
  2. **Balukona Beach Resort**: Mandarmani (West Bengal). Beach resort.
  3. **Norling Retreat**: 14/4 AJC Bose Road, Lal Kothi Road, near Circuit House, Darjeeling 734101. Hill hotel.
- **Goal:** a mature, premium, editorial hotel site (reference mood: Taj, ITC, Mayfair, Hilton: calm, serif headlines, generous whitespace, booking bar). Not playful, not template-looking. Guests should trust it; the owner should feel it is high-end.
- **Reference for features:** a previous project, Laxmi Group of Hotels, built with the same component set listed below. Match that feature set.

## 2. Stack

- React 18 + Vite 5, JavaScript (JSX), `react-router-dom` v6 (BrowserRouter)
- Plain CSS (`index.css` for variables/base, `App.css` for components). No UI frameworks.
- Google Fonts: **Cormorant Garamond** (headings) and **Inter** (body)
- Deploy target: Cloudflare Workers static assets. Provide `wrangler.jsonc` with `assets.directory: "./dist"` and `not_found_handling: "single-page-application"`.
- Put everything in a `site/` subfolder of the existing repo. **Do not modify or delete the existing `public/index.html` or root `wrangler.jsonc`** (they serve the live "under development" page).

## 3. Required file structure

```
site/
  index.html  package.json  vite.config.js  wrangler.jsonc  README.md  .gitignore
  src/
    main.jsx  App.jsx  App.css  index.css  useReveal.js
    data/properties.js   data/content.js
    components/
      Navbar.jsx  Hero.jsx  BookingBar.jsx  About.jsx  Properties.jsx
      Experiences.jsx  Culinary.jsx  Events.jsx  Offers.jsx  Gallery.jsx
      Feedback.jsx  Contact.jsx  Footer.jsx  ScrollToTop.jsx
    pages/
      HomePage.jsx  PropertyPage.jsx
      AquaVistaPage.jsx  BalukonaPage.jsx  NorlingPage.jsx
```

All 14 components and the three property pages are mandatory. `PropertyPage` is one shared template fed by `data/properties.js`; the three `*Page.jsx` files are thin wrappers.

## 4. Routes

`/` Home, `/aqua-vista`, `/balukona-beach-resort`, `/norling-retreat`, and `*` falls back to Home.
`ScrollToTop` must: scroll to top on route change, scroll smoothly to the element when the URL has a `#hash` (nav links like `/#gallery` must work from any page), and show a floating back-to-top button after ~700px of scroll.

## 5. Design system

- **Palette:** forest `#1f2a24`, forest-2 `#2c3a32`, ivory `#f6f1e7`, paper `#fbf8f2`, sand `#ebe3d3`, brass `#a67c3d`, brass-soft `#c9a666`, ink `#1e1d1a`, muted `#6e675b`. Define as CSS variables.
- **Type:** headings in Cormorant Garamond, weight 400, large and tight (`h1` up to ~6rem, `h2` ~2.3-3.7rem), with one italic brass-coloured word per heading for emphasis. Body in Inter. Small uppercase eyebrow labels with wide letter-spacing (.28em) in brass.
- **Buttons:** square (no rounded pills), uppercase, letter-spaced; solid forest primary, outlined and ghost variants; brass on hover.
- **Layout:** max width 1320px, generous vertical padding (`clamp(70px, 10vw, 125px)`), thin 1px hairline dividers, no heavy shadows or gradients.
- **Motion:** subtle only: reveal-on-scroll (fade + 26px rise via an IntersectionObserver hook `useReveal`), slow image zoom on card hover, hero cross-fade slideshow. Respect `prefers-reduced-motion`.
- **Responsive:** fully responsive; mobile menu (burger) below ~1100px; grids collapse to 1-2 columns.

## 6. Component specs

- **Navbar:** sticky. Thin forest top bar ("Book direct for the best available rate" + Contact link), then logo wordmark "Depleasure / HOTELS & HOSPITALITY", menu: About, Properties (hover dropdown listing the three properties), Experiences, Dining, Events, Offers, Gallery, Reviews, Contact, plus a "Reserve" outlined button. Burger menu on mobile.
- **Hero:** full-viewport slideshow (3 slides, auto-advance 6s, dots), dark gradient overlay, kicker "Three properties · One standard of care", H1 "Stay where the *horizon* meets the everyday.", short lead, two buttons (Explore our stays / Check availability).
- **BookingBar:** overlaps the bottom of the hero (negative margin). Fields: destination (select of 3 properties), arrival, departure, guests, "Check availability" button. Validate dates (departure after arrival) and show an inline status message. Leave a clearly commented hook where a real booking engine/WhatsApp/email hand-off will be connected.
- **About:** two-column; group story; three stats (3 properties, coasts and hills, 1 team).
- **Properties:** three image cards linking to each property page (image, place, name, tagline, "View property →").
- **Experiences:** dark forest band with a 4-column list of experiences.
- **Culinary:** image + heading "Tables set with *local* flavour" + a list of dining styles (Bengali table, coastal catch, hill kitchen).
- **Events:** sand-coloured band; weddings, family gatherings, corporate retreats; "Plan an event" button to `/#contact`.
- **Offers:** three offer cards, each tagged "Sample offer".
- **Gallery:** masonry-style CSS grid (4 columns, some tiles span 2) built from all property images; click opens a full-screen lightbox (click or ✕ to close). If an image fails to load, show a coloured fallback tile with its caption, never a blank box.
- **Feedback:** dark band, auto-rotating guest quote (7s) with dots, each labelled "Sample review".
- **Contact:** two columns: addresses of all three properties plus "Phone & WhatsApp: to be added", and an enquiry form (name, phone/email, property select, message) with validation and inline confirmation.
- **Footer:** four columns (brand blurb, Properties, Explore, Contact), copyright line "© year Depleasure Hotels & Hospitality" and "Operated by De Pleasure Hotels & Hospitality".
- **PropertyPage template:** full-bleed hero with property image, name, tagline → BookingBar → About block (address eyebrow, description, highlight chips, three fact rows) → Rooms grid (image, name, description, "Rate on request", Reserve link) → "Discover our other stays" cards for the other two properties.

## 7. Data files

`data/properties.js` exports `properties` (slug, path, name, place, address, tagline, desc, facts[], highlights[], rooms[], images[4]) and `heroSlides`. `data/content.js` exports experiences, dishes, eventTypes, offers, reviews. All copy lives in these two files so non-developers can edit it.

## 8. Content rules (important)

- **Never invent** prices, phone numbers, emails, star ratings, awards, review authors or amenities. Where unknown, use "Rate on request", "To be confirmed", or "Sample offer / Sample review", and mark in code with `// TODO: confirm with hotel`.
- Only use facts given in this prompt (names, addresses, nearby landmarks above).
- Images: use sample placeholder photos (e.g. `https://picsum.photos/seed/<name>/<w>/<h>`) behind one `pic()` helper, with a note in the README to replace them with the hotels' own photographs placed in `public/images/`. Do not scrape photos from booking sites.

## 9. Quality bar

- Semantic HTML, alt text on all images, keyboard-accessible buttons/menus, visible focus states, sufficient contrast.
- Meta tags in `index.html` (title, description, theme-color), per-property page titles are a nice-to-have.
- Lazy-load below-the-fold images.
- No console errors; `npm run build` passes.

## 10. Deliverables

1. The full `site/` project as above.
2. `README.md` with: install/dev/build commands, how to deploy (`npx wrangler deploy` from `site/`), how to edit content, how to swap in real photos, and a short list of "things still needed from the client" (real photos, rates, phone/WhatsApp, booking-engine choice, verified reviews, legal pages).
3. A short final summary of what was built and any assumptions made.

## 11. Nice-to-have (only after everything above works)

- Per-route `document.title` and meta description.
- WhatsApp click-to-chat button wired to a single constant in `data/content.js`.
- JSON-LD `Hotel` structured data for each property page.
- Simple privacy and terms placeholder pages linked from the footer.
