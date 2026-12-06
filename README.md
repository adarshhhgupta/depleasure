# Depleasure

Official repository for the **Depleasure** website (`depleasure.in` / `depleasure.co.in`).

Currently displaying the "Website Under Development" landing page while the full site is being built.

## Project Structure

```text
.
├── public/
│   └── index.html     # Landing page served in production
└── wrangler.jsonc     # Cloudflare Workers static assets configuration
```

## Deployment

Hosted on **Cloudflare Workers** using static assets from the `public/` directory:

```bash
npx wrangler deploy
```
