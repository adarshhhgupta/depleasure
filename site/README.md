# Depleasure Hotels & Hospitality — Website (`site/`)

The production application: React 18 + Vite 5 single-page site for **De Pleasure Hotels & Hospitality**, served at [depleasure.in](https://depleasure.in) and [depleasure.co.in](https://depleasure.co.in).

For architecture diagrams, the tech stack, the media pipeline, the booking flow and performance numbers, see the root [README.md](../README.md).

## Commands

Run from inside `site/`:

```bash
npm install        # install dependencies
npm run dev        # Vite dev server with hot reload (http://localhost:5173)
npm run build      # production bundle to dist/
npm run preview    # serve dist/ locally
npx wrangler deploy  # publish to Cloudflare Workers
```

Enquiry form keys go in `site/.env` (copy `.env.example`). That file is git-ignored.

## Where content lives

| File | Holds |
| :--- | :--- |
| `src/data/properties.js` | Property names, addresses, descriptions, highlights, fact rows, room categories, hero slides |
| `src/data/content.js` | Contact details, experiences, dining, events, offers, guest reviews |
| `src/data/booking.js` | WhatsApp numbers and listing links used by the booking flow |
| `src/data/maps.js` | Map pin coordinates and directions links |
| `src/data/photos.js` | Photo manifest per property: categories, captions, room tags, tour sequences |
| `src/data/videos.js` | Guest stories and property film entries |
| `src/data/amenities.js` | Amenity lists shown on the home page and each property page |

Search for `TODO: confirm with hotel` to find every item still awaiting client confirmation.

## Photos

Photos are not edited by hand in the code. To add or replace a photo:

1. Put the optimised full-size WebP in `public/images/p/<property>/` (the `PICTURES/` folder holds the raw originals and is git-ignored).
2. Run `python scripts/images.py` from `site/`. This creates the responsive sizes (`s/`, `t/`, `m/`, `h/`) and regenerates `src/data/imageMeta.js`.
3. Add or update the entry in `src/data/photos.js`.
4. Run `npm run build`, then deploy.

Browsers cache photos for 7 days (`public/_headers`). Give a replacement photo a new file name if it must show immediately.

## Still needed from the client

- Confirmed room rates (currently "Rate on request") and room counts.
- Per-property WhatsApp numbers in `src/data/booking.js`.
- Amenities marked "to confirm".
- Verified guest reviews to replace the sample entries in `src/data/content.js`.
- Final Privacy Policy (`src/pages/PrivacyPage.jsx`) and Terms (`src/pages/TermsPage.jsx`) copy.
