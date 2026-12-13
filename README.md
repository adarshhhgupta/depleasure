# De Pleasure Hotels & Hospitality — Web Platform

A production marketing and booking-funnel website for a three-property hospitality group in West Bengal and Darjeeling. Built as a fast, animated single-page application on a React 18 / Vite 5 front end, delivered from the Cloudflare edge, with a Python media pipeline that turns raw client photography into responsive, performance-tuned assets.

- **Live:** [depleasure.in](https://depleasure.in) · [depleasure.co.in](https://depleasure.co.in) (both apex and `www`)
- **Edge deployment:** [depleasure.adarshgupta9890.workers.dev](https://depleasure.adarshgupta9890.workers.dev)
- **Repository:** [github.com/adarshhhgupta/depleasure](https://github.com/adarshhhgupta/depleasure)

| Property | Location | Route | Inventory |
| :--- | :--- | :--- | :--- |
| **Aqua Vista** | New Digha, West Bengal | `/aqua-vista` | 59 rooms, 6 categories |
| **Balukona Beach Resort** | Mandarmani, West Bengal | `/balukona-beach-resort` | 8 rooms, 3 categories |
| **Norling Retreat** | Darjeeling, West Bengal | `/norling-retreat` | 6 categories |

---

## Highlights

- **Performance-first media pipeline.** A Python/Pillow build step generates 480 px, 960/1440/1920 px and portrait-crop variants of every photo, plus 20 px blur placeholders and average colours. The browser downloads only the size its viewport needs.
- **Measured load reduction.** Home page bytes before first paint dropped from ~4.5 MB to ~0.45 MB; the hero logo went from 420 KB to 27 KB (see [Performance](#performance)).
- **Eased, physics-based scrolling.** [Lenis](https://lenis.darkroom.engineering/) smooths wheel input on fine-pointer devices, while touch devices keep native momentum. Scroll-linked CSS variables (`--p`) drive hero shrink-to-card, sticky horizontal galleries and a scroll-lit statement, all from one batched `requestAnimationFrame` loop.
- **Immersive room tours.** A custom room viewer with pointer-parallax, drag-to-look, auto-walkthrough, keyboard control, scene preloading, and a fullscreen API, all mounted through a React portal.
- **Video in production.** Guest stories and property films use `<video>` with posters, lazy preloading, and silent looping previews. Adaptive HLS streaming (`hls.js`) is loaded only when the browser lacks native support.
- **Accessible by default.** Full `prefers-reduced-motion` fallbacks, `aria` labelling on every interactive photo and control, focus-visible rings, keyboard-navigable lightboxes, and `alt` text drawn from captions.
- **SEO and structured data.** Per-route `<title>` and meta description, `schema.org` `Hotel` JSON-LD with postal address per property, and self-hosted fonts to avoid third-party render blocking.
- **Conversion flow.** Booking bar pre-selects the property, opens a bottom sheet on phones, and hands off to WhatsApp with pre-filled details, direct listing links, or the enquiry form (EmailJS, keys kept out of the repo).
- **Zero-server deployment.** Static assets are served from Cloudflare Workers Static Assets with SPA fallback, HTTP cache policy in `_headers` (1-year immutable for hashed bundles and fonts, 7-day SWR for photos), and automatic TLS on both domains.

---

## Tech Stack

| Layer | Technology | Why |
| :--- | :--- | :--- |
| UI | **React 18** (hooks, portals, `StrictMode`) | Component model; portals for lightbox and tour overlays |
| Routing | **React Router v6** (`BrowserRouter`, nested `Routes`) | Client-side routes per property; hash-anchor scrolling |
| Build | **Vite 5** + `@vitejs/plugin-react` | Fast HMR dev server, Rollup production bundles (~106 KB gzipped JS) |
| Motion | **Lenis**, CSS `@keyframes`, CSS scroll variables, Web Animations on `transform`/`opacity` only | Smooth scroll without layout thrash; GPU-friendly animation |
| Video | **hls.js** (lazy-loaded), native `<video>` | Adaptive streaming fallback where MSE is not native |
| Enquiries | **@emailjs/browser** | Form delivery without a backend; public key injected via env |
| Icons | **lucide-react** | Tree-shaken SVG icons |
| Media pipeline | **Python 3 + Pillow** (`site/scripts/images.py`) | Generates responsive WebP sizes, blur placeholders, colour fallbacks and a typed metadata module |
| Fonts | **Self-hosted WOFF2** (Latin + Latin-Ext subsets, Chonburi / Damion / Kanit) | No third-party request on the critical path; `font-display: swap`; preloaded |
| Hosting | **Cloudflare Workers Static Assets** + **Wrangler 4** | Global edge delivery, config-as-code (`wrangler.jsonc`) |
| DNS / TLS | **Cloudflare DNS**, Universal SSL, email records preserved | Single control plane for both domains |
| Source control | **Git / GitHub** (`main`) | Versioned history, public repo |

---

## System Architecture

```mermaid
flowchart LR
    subgraph Client["Visitor's browser"]
        UI["React SPA<br/>(BrowserRouter)"]
        Scroll["Lenis + scroll engine<br/>(--p variables)"]
        Media["Responsive <img> / <picture><br/>srcset + blur + colour"]
        Tour["Room tour · lightbox · HLS player"]
    end

    subgraph Edge["Cloudflare edge"]
        DNS["DNS + Universal SSL<br/>depleasure.in · depleasure.co.in"]
        Assets["Workers Static Assets<br/>SPA fallback · _headers cache policy"]
    end

    subgraph Build["Build & delivery pipeline"]
        Src["site/src (JSX, CSS, data modules)"]
        Pics["PICTURES/ (raw client photos, git-ignored)"]
        Py["scripts/images.py<br/>Pillow: resize · WebP · blur · colour"]
        Vite["Vite 5 / Rollup<br/>hashed JS + CSS"]
        Dist["site/dist/"]
    end

    subgraph Third["Third-party services"]
        EJS["EmailJS (enquiry form)"]
        WA["WhatsApp click-to-chat"]
        Maps["Google Maps embed / directions"]
    end

    Pics --> Py --> Src
    Src --> Vite --> Dist --> Assets
    Visitor(("Visitor")) --> DNS --> Assets --> UI
    UI --> Scroll
    UI --> Media
    UI --> Tour
    UI -. "form submit" .-> EJS
    UI -. "Book" .-> WA
    UI -. "map" .-> Maps
```

---

## Front-End Application Architecture

```mermaid
flowchart TD
    Entry["main.jsx<br/>BrowserRouter · fonts.css · index.css · App.css"] --> App["App.jsx<br/>route shell · reveal observer · glass pointer highlight"]
    App --> Scroll["scroll.js<br/>one rAF loop · Lenis · scroll lock · --p progress"]
    App --> Chrome["Navbar · Footer · ScrollToTop · MobileDock"]
    App --> Routes["Routes"]

    Routes --> Home["HomePage"]
    Routes --> Prop["PropertyPage<br/>(shared template for 3 properties)"]
    Routes --> Legal["Privacy · Terms"]

    Home --> Hero["Hero<br/>crossfading slides, loaded on demand"]
    Home --> Sections["About · Properties (sticky horizontal) · Experiences · Dining · Events · Offers · Gallery · Reviews · Contact"]
    Prop --> Tour["RoomTour (portal)"]
    Prop --> PG["PhotoGallery (filter · masonry · lightbox)"]
    Prop --> Map["PropertyMap (lazy Google Maps)"]
    Prop --> Book["BookChoice / BookingBar (WhatsApp · listing · enquiry)"]

    Sections --> Img["Img.jsx<br/>srcSet builder · tone · preload"]
    Hero --> Img
    PG --> Img
    Tour --> Img

    Data["src/data/*<br/>properties · photos · imageMeta (generated) · videos · maps · booking · amenities · content"] --> Routes
    Data --> Sections
    Warm["warm.js<br/>background fetch of remaining photos after idle"] -. "after settle" .-> Img
```

### Key modules

| Module | Responsibility |
| :--- | :--- |
| `src/scroll.js` | Single scroll loop: measures driven elements once, writes `--p` per frame, drives Lenis, and locks scrolling while menus, sheets or viewers are open (via `MutationObserver` on `<html>` classes). |
| `src/components/Img.jsx` | Builds `srcset`/`sizes` from generated metadata; `HeroImg` emits a `<picture>` with a portrait source for phones; photos fade in over their average colour. |
| `src/data/imageMeta.js` | **Generated** by `scripts/images.py`: dimensions, thumbnail widths, average colour and base64 blur placeholder per image. Never hand-edited. |
| `src/components/RoomTour.jsx` | Room-by-room viewer: pointer-driven parallax, auto-advance, keyboard shortcuts, next-scene preloading, fullscreen. Opened from any component by a `open-tour` window event. |
| `src/components/PhotoGallery.jsx` | Filterable masonry grid, lightbox with swipe and keys, neighbour preloading. |
| `src/components/Showcase.jsx`, `VideoStories.jsx` | Video sections: posters first, HLS via `hls.js` only where needed. |
| `src/warm.js` | After a page settles, quietly fetches the remaining images top-to-bottom; skipped under `saveData` or 2G. |
| `src/components/Contact.jsx` | EmailJS submission; service, template and public keys come from `VITE_EMAILJS_*` environment variables. |
| `index.html` | Preloads the page's main hero image and two font files before the JS bundle executes. |

---

## Media Pipeline

Client photography lives in `PICTURES/` (git-ignored, ~490 MB of originals). Optimised derivatives are committed under `site/public/images/`.

```mermaid
flowchart LR
    Raw["PICTURES/<br/>originals"] --> Crop["Manual curation<br/>+ crop / upscale"]
    Crop --> Full["images/p/&lt;property&gt;/*.webp<br/>≤ 2000 px, q 76"]
    Full --> Script["scripts/images.py"]
    Script --> S["s/ · 480 px"]
    Script --> T["t/ · 800 px thumbs"]
    Script --> M["m/ · 1280 px (if source > 1400)"]
    Script --> H["h/ · 960 / 1440 / 1920 px + portrait crop"]
    Script --> Meta["src/data/imageMeta.js<br/>size · colour · blur"]
    S & T & M & H --> Runtime["Img.jsx picks the smallest sharp candidate"]
    Meta --> Runtime
```

Re-run after adding or replacing photos:

```bash
cd site
python -m pip install pillow
python scripts/images.py
```

Variants newer than their source are skipped, so re-runs are quick.

---

## Enquiry & Booking Flow

```mermaid
flowchart TD
    Start(["Visitor on a property page"]) --> Choose{"Book"}
    Choose -->|"Dates + guests"| BB["BookingBar<br/>property pre-selected"]
    BB --> Sheet{"Device"}
    Sheet -->|"Phone"| Bottom["Bottom sheet"]
    Sheet -->|"Desktop"| Inline["Inline capsule"]
    Bottom --> Pick
    Inline --> Pick["BookChoice"]
    Pick -->|"Fastest reply"| WA["WhatsApp<br/>pre-filled message with dates and guests"]
    Pick -->|"Best rate"| Listing["Official listing on booking site"]
    Pick -->|"Questions"| Form["Contact form"]
    Form --> EJS["EmailJS template to hotel inbox"]
```

---

## Deployment & Release Workflow

```mermaid
flowchart LR
    Dev["Edit site/src<br/>or add photos"] --> Img{"Photos changed?"}
    Img -->|"yes"| Py["python scripts/images.py"]
    Img -->|"no"| Local
    Py --> Local["npm run dev<br/>(localhost:5173)"]
    Local --> Build["npm run build<br/>(site/dist)"]
    Build --> Commit["git commit · git push origin main"]
    Build --> Deploy["npx wrangler deploy<br/>(site/wrangler.jsonc)"]
    Commit --> GH[("GitHub: main")]
    Deploy --> CF[("Cloudflare Workers")]
    CF --> Live(["depleasure.in · depleasure.co.in"])
```

Commands are run from `site/`:

```bash
npm install          # dependencies
npm run dev          # Vite dev server with HMR
npm run build        # production bundle to dist/
npm run preview      # serve dist/ locally
npx wrangler deploy  # publish to Cloudflare (run `npx wrangler login` once per machine)
```

Environment variables (see `site/.env.example`):

| Variable | Purpose |
| :--- | :--- |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key (safe to ship; `.env` itself is git-ignored) |

---

## Performance

Measured with headless Chrome, throttled network (10 Mbps / 40 ms desktop; 4 Mbps / 100 ms mobile), 4× CPU throttle during scroll sampling.

| Page | Metric | Before | After |
| :--- | :--- | ---: | ---: |
| Home, desktop | Bytes before first paint | 4.5 MB | 0.45 MB |
| Home, desktop | Largest Contentful Paint | 6.2 s | 0.9 s |
| Home, mobile | Bytes before first paint | 5.0 MB | 0.66 MB |
| Home, mobile | Largest Contentful Paint | 7.7 s | 1.1 s |
| Aqua Vista, mobile | Largest Contentful Paint | 4.6 s | 1.1 s |

Other choices that keep it fast:

- Fonts subset to Latin and Latin-Ext WOFF2 (~20 KB each) and preloaded.
- Animations use only `transform` and `opacity`; blurred backdrops were removed from scrolling content.
- Hashed JS/CSS and fonts are `immutable` for a year; photos cache for 7 days with stale-while-revalidate.
- Photos sit in fixed aspect-ratio frames, which limits layout shift while images load.

---

## Accessibility & Quality

- `prefers-reduced-motion` disables Lenis, parallax, hero drift, room-tour movement and entrance animations.
- Keyboard: lightbox and tour support `←` `→` `Esc` `Space`; menus close on `Esc`; focus rings on all controls.
- Screen readers: decorative images use empty `alt`; meaningful photos use their caption; sliders expose `role="tablist"` and `aria-selected`.
- Form inputs use 16 px text on phones to prevent iOS zoom.
- Structured data: `Hotel` JSON-LD per property with `PostalAddress`.

---

## Repository Structure

```text
.
├── README.md                    # This file
├── .gitignore                   # Excludes PICTURES/, node_modules/, dist/, .env, .wrangler/
├── wrangler.jsonc               # Root Worker config (serves the archived under-development page)
├── public/index.html            # "Website under development" fallback page
├── design/                      # Static HTML design explorations
└── site/                        # Production application
    ├── index.html               # Shell: meta, favicons, critical preloads, inline hero preloader
    ├── package.json
    ├── vite.config.js
    ├── wrangler.jsonc           # Worker config: ./dist with SPA fallback
    ├── public/
    │   ├── _headers             # Cache policy for assets, fonts and images
    │   ├── fonts/               # Self-hosted WOFF2 subsets
    │   ├── images/              # Responsive photo variants (generated) + logo
    │   └── videos/              # Guest stories, property films, HLS showcase
    ├── scripts/
    │   └── images.py            # Media pipeline (Pillow)
    └── src/
        ├── main.jsx · App.jsx · App.css · index.css · fonts.css
        ├── scroll.js            # Lenis + batched scroll-progress loop
        ├── warm.js              # Idle background image warm-up
        ├── useReveal.js         # Intersection-based reveal hook
        ├── components/          # Hero, BookingBar, BookChoice, PropertyMap, RoomTour,
        │   │                    # PhotoGallery, Img, Showcase, VideoStories, Amenities, …
        │   └── ui/              # LiquidButton (glass CTA)
        ├── data/                # properties, photos, imageMeta (generated), videos,
        │                        # maps, booking, amenities, content
        └── pages/               # HomePage, PropertyPage, legal pages
```

---

## Engineering Decisions

- **No backend.** The site is static. Enquiries go through EmailJS, bookings through WhatsApp or the official listings. This removes server cost and an attack surface, and suits a three-property brand.
- **Data as modules, not a CMS.** Copy, rooms, photos and maps are typed JS modules, reviewed in pull requests. A CMS can be added later without touching components.
- **Generated code is marked.** `imageMeta.js` and the `photos` manifest come from scripts, so the pipeline can be re-run instead of hand-edited.
- **One scroll loop.** All scroll-linked effects share a single `requestAnimationFrame` pass instead of each component listening to `scroll`.
- **Progressive enhancement.** Lenis, HLS and the room tour load only where supported; everything else falls back to native behaviour.

---

## Open Items

Tracked in `site/README.md` and by `// TODO: confirm with hotel` comments in the source: confirmed room rates, WhatsApp numbers per property, amenities marked "to confirm", verified guest reviews, and final legal copy.
