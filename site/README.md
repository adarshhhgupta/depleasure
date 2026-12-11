# Depleasure Hotels & Hospitality — Website (`site/`)

- **Live Website:** [https://depleasure.in](https://depleasure.in) · [https://depleasure.co.in](https://depleasure.co.in)
- **Cloudflare Workers URL:** [https://depleasure.adarshgupta9890.workers.dev](https://depleasure.adarshgupta9890.workers.dev)
- **Reservations / Contact:** `+91 99334 37437` · `+91 97342 13740` · `depleasurehotel@gmail.com`

Multi-property React 18 + Vite 5 website for **De Pleasure Hotels & Hospitality** (**Depleasure**), serving `depleasure.in` and `depleasure.co.in` across three properties:

- **Aqua Vista** — B1 Sector, near Jahaj Bari, New Digha, West Bengal (`/aqua-vista`, 59 rooms across 6 categories)
- **Balukona Beach Resort** — Mandarmani, West Bengal (`/balukona-beach-resort`, 8 rooms across 3 categories)
- **Norling Retreat** — 14/4 AJC Bose Road, Lal Kothi Road, near Circuit House, Darjeeling 734101 (`/norling-retreat`, 6 categories)

See the root [README.md](../README.md) for the full system, frontend, and deployment architecture diagrams.

## Commands

Run all commands from inside `site/`:

```bash
npm install        # install dependencies
npm run dev        # start local Vite dev server
npm run build      # output production bundle to site/dist/
npm run preview    # preview the built dist/ locally
```

## Deploy to Cloudflare Workers

`site/wrangler.jsonc` configures Cloudflare Workers Static Assets from `./dist` with `"not_found_handling": "single-page-application"`.

From inside `site/`:

```bash
npm run build
npx wrangler deploy
```

## How to edit content

All hotel facts, room categories, offers, dining notes, and reviews live in two plain JavaScript files:

- `src/data/properties.js` — property names, addresses, taglines, descriptions, highlights, fact rows, room categories, and hero slides.
- `src/data/content.js` — experiences, dining styles, event types, sample offers, sample reviews, and `WHATSAPP_NUMBER`.

Search for `// TODO: confirm with hotel` to find every placeholder item awaiting confirmation.

## How to swap in real photos

Images currently use sample `https://picsum.photos/seed/...` URLs via the single `pic()` helper in `src/data/properties.js`.

1. Place real hotel photographs in `site/public/images/` (e.g. `aqua-vista-hero.jpg`, `balukona-hero.jpg`, `norling-hero.jpg`).
2. Update `pic()` or replace the `images` arrays in `src/data/properties.js` and `diningImage` in `src/data/content.js` with `/images/<filename>.jpg`.

## Things still needed from the client

- **Real photographs:** exteriors, rooms, dining areas, and surroundings for all three properties.
- **Room details & rates:** confirmed room names, room counts, facilities (e.g., pool, parking, 24-hour desk), and starting rates (currently `"Rate on request"` / `"To be confirmed"`).
- **Phone, WhatsApp & email:** official reservation phone numbers, email addresses, and `WHATSAPP_NUMBER` in `src/data/content.js`.
- **Booking-engine / enquiry choice:** confirm whether `BookingBar` and `Contact` should hand off to a booking engine URL, WhatsApp (`wa.me`), or an email/CRM backend.
- **Verified guest reviews & offers:** replace `"Sample review"` and `"Sample offer"` entries in `src/data/content.js`.
- **Legal pages:** final Privacy Policy (`src/pages/PrivacyPage.jsx`) and Terms & Conditions (`src/pages/TermsPage.jsx`) copy.
