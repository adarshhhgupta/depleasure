# Depleasure Hotels & Hospitality

Official web repository for **De Pleasure Hotels & Hospitality** (**Depleasure**).

- **Live Website:** [https://depleasure.in](https://depleasure.in) · [https://depleasure.co.in](https://depleasure.co.in)
- **Cloudflare Workers URL:** [https://depleasure.adarshgupta9890.workers.dev](https://depleasure.adarshgupta9890.workers.dev)
- **GitHub Repository:** [https://github.com/adarshhhgupta/depleasure](https://github.com/adarshhhgupta/depleasure)
- **Reservations / Contact:** `+91 99334 37437` · `+91 97342 13740` · `depleasurehotel@gmail.com`

## Properties

| Property | Location | Live Route | Rooms |
| :--- | :--- | :--- | :--- |
| **Aqua Vista** | B1 Sector, near Jahaj Bari, New Digha, West Bengal | [`/aqua-vista`](https://depleasure.in/aqua-vista) | 59 rooms across 6 categories |
| **Balukona Beach Resort** | Mandarmani, West Bengal | [`/balukona-beach-resort`](https://depleasure.in/balukona-beach-resort) | 8 rooms across 3 categories |
| **Norling Retreat** | 14/4 AJC Bose Road, Lal Kothi Road, near Circuit House, Darjeeling 734101 | [`/norling-retreat`](https://depleasure.in/norling-retreat) | 6 categories |

---

## System, DNS & Deployment Architecture

Both domains are registered on GoDaddy and delegated to Cloudflare DNS (preserving Google Workspace `MX` and `TXT` email records on `depleasure.co.in`). Cloudflare terminates TLS/SSL and routes all apex and `www` traffic to the `depleasure` Worker serving the compiled React + Vite SPA from `site/dist/`.

```mermaid
flowchart TB
    Visitor["Visitor Browser (HTTPS)"]

    subgraph GoDaddy["GoDaddy Domain Registrar"]
        GD1["depleasure.in (NS -> chase / deb.ns.cloudflare.com)"]
        GD2["depleasure.co.in (NS -> laila / stan.ns.cloudflare.com)"]
    end

    subgraph CloudflareDNS["Cloudflare DNS & Edge SSL"]
        CF1["Zone: depleasure.in (apex + www)"]
        CF2["Zone: depleasure.co.in (apex + www + Google Workspace MX/TXT)"]
    end

    subgraph Worker["Cloudflare Worker: depleasure"]
        CFG["site/wrangler.jsonc (assets: ./dist, SPA fallback)"]
        DIST["site/dist/ (index.html, JS, CSS, logo.png, favicons)"]
    end

    subgraph Source["Local Workspace & GitHub (main)"]
        SITE["site/ (React 18 + Vite 5 + React Router v6)"]
        FALLBACK["public/index.html + root wrangler.jsonc (archived under-dev page)"]
    end

    GD1 --> CF1
    GD2 --> CF2
    Visitor --> CF1
    Visitor --> CF2
    CF1 --> Worker
    CF2 --> Worker
    CFG --> DIST
    SITE -->|"npm run build"| DIST
    SITE -->|"npx wrangler deploy"| Worker
```

---

## Frontend Application Architecture

The application in `site/` uses a single-page React 18 architecture with client-side routing (`BrowserRouter`), centralized content modules (`src/data/`), shared glass/editorial CSS (`src/index.css`, `src/App.css`), and a pointer/scroll animation engine inside `App.jsx`.

```mermaid
flowchart TD
    Entry["site/index.html + src/main.jsx (BrowserRouter)"] --> App["src/App.jsx (Reveal Observer, Scroll --p Engine, Pointer Highlight)"]

    App --> Chrome["Persistent Chrome: Navbar, Footer, ScrollToTop, MobileDock"]
    App --> Routes["React Router v6 Routes"]

    Routes --> Home["/ -> HomePage.jsx"]
    Routes --> AV["/aqua-vista -> AquaVistaPage.jsx"]
    Routes --> BK["/balukona-beach-resort -> BalukonaPage.jsx"]
    Routes --> NR["/norling-retreat -> NorlingPage.jsx"]
    Routes --> Legal["/privacy, /terms -> PrivacyPage.jsx, TermsPage.jsx"]
    Routes --> Fallback["* -> HomePage.jsx"]

    AV --> PropTemplate["PropertyPage.jsx (Shared Template + View Filter + Hotel JSON-LD)"]
    BK --> PropTemplate
    NR --> PropTemplate

    Home --> Sections["Hero, BookingBar, About, Properties, Experiences, Culinary, Events, Offers, Gallery, Feedback, Contact"]
    PropTemplate --> BookingBar["BookingBar.jsx (Pre-selected Property)"]

    DataProp["src/data/properties.js (Properties, Rooms, Hero Slides, pic helper)"] --> Home
    DataProp --> PropTemplate
    DataContent["src/data/content.js (Contact Info, Experiences, Dining, Events, Offers, Reviews)"] --> Home
    DataContent --> Chrome
```

---

## Development & Release Workflow

1. **Edit** data or UI components inside `site/src/` (`src/data/properties.js` and `src/data/content.js` hold all copy and contact details).
2. **Preview locally** at `http://localhost:5173/` with Vite hot reload (`npm run dev`).
3. **Build** the production bundle into `site/dist/` (`npm run build`).
4. **Commit & push** source changes to `main` on GitHub (`git push origin main`).
5. **Deploy live** to both `depleasure.in` and `depleasure.co.in` from `site/` (`npx wrangler deploy`).

```mermaid
flowchart LR
    Edit["1. Edit site/src/ & site/public/"] --> Dev["2. Preview locally (npm run dev -> localhost:5173)"]
    Dev --> Build["3. Build bundle (npm run build -> site/dist)"]
    Build --> Git["4. Commit & push (git push origin main)"]
    Build --> Deploy["5. Deploy to edge (cd site && npx wrangler deploy)"]
    Deploy --> Live["Live on depleasure.in & depleasure.co.in"]
```

---

## Repository Structure

```text
.
├── README.md                    # Repository overview, architecture, and workflow
├── wrangler.jsonc               # Root Wrangler config (archived ./public under-dev page)
├── public/
│   └── index.html               # Standalone "Website Under Development" fallback page
├── design/                      # Static HTML design exploration concepts
├── PICTURES/                    # Raw client-supplied property photos (local staging)
└── site/                        # Production React 18 + Vite 5 website
    ├── index.html               # HTML shell, Google Fonts, favicons, SEO meta
    ├── package.json
    ├── vite.config.js
    ├── wrangler.jsonc           # Production Worker config (./dist + SPA fallback)
    ├── public/
    │   ├── favicon.png          # P-emblem browser favicon (64x64)
    │   ├── apple-touch-icon.png # Touch icon (180x180)
    │   └── images/logo.png      # Transparent De Pleasure Hotels & Hospitality logo
    └── src/
        ├── main.jsx             # App entry with BrowserRouter
        ├── App.jsx              # Routes, IntersectionObserver reveal, scroll & glass effects
        ├── App.css              # Component & layout styles
        ├── index.css            # Palette variables, base reset, focus styles
        ├── useReveal.js         # Reveal-on-scroll hook
        ├── data/
        │   ├── properties.js    # Properties, addresses, rooms, heroSlides, pic()
        │   └── content.js       # Phones, email, experiences, dining, events, offers, reviews
        ├── components/          # Navbar, Hero, BookingBar, About, Properties, Experiences,
        │                        # Culinary, Events, Offers, Gallery, Feedback, Contact,
        │                        # Footer, ScrollToTop, MobileDock
        └── pages/               # HomePage, PropertyPage, AquaVistaPage, BalukonaPage,
                                 # NorlingPage, PrivacyPage, TermsPage
```

---

## Local Commands & Deployment

Run inside `site/`:

```powershell
cd site
npm install        # install dependencies
npm run dev        # start local dev server at http://localhost:5173/
npm run build      # output production bundle to site/dist/
npm run preview    # preview production dist/ locally
npx wrangler deploy # deploy site/dist/ to Cloudflare Workers (depleasure.in & depleasure.co.in)
```

*(First time on a new machine, run `npx wrangler login` once before `npx wrangler deploy`.)*

### Adding or replacing photos

The site serves several sizes of every photo. After changing anything in `site/public/images/`, run `python scripts/images.py` from `site/` (needs Pillow) to rebuild the sizes and `src/data/imageMeta.js`. New property photos also need an 800px thumbnail in the `t/` folder and an entry in `src/data/photos.js`.

Browsers keep images for 7 days (`site/public/_headers`), so give a replacement photo a new file name if it must appear immediately.

## Remaining Client Items (`// TODO: confirm with hotel`)

- Replace placeholder `picsum.photos` images with real property photographs in `site/public/images/`.
- Confirm starting room rates (currently `"Rate on request"`), WhatsApp click-to-chat number (`WHATSAPP_NUMBER`), and property amenities marked `"to confirm"`.
- Confirm booking-engine / form submission integration (`BookingBar.jsx` & `Contact.jsx`).
- Replace `"Sample offer"` and `"Sample review"` entries in `site/src/data/content.js`.
- Finalize legal copy in `site/src/pages/PrivacyPage.jsx` and `site/src/pages/TermsPage.jsx`.
