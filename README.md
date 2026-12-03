# Nestora — Lifestyle Subscription Prototype

A clickable React prototype for a subscription that bundles a furnished flat, phone, laptop, ride and home extras into one simpler, cheaper monthly package.

> Bengaluru · Young professionals · Investor demo
> All data and pricing are illustrative. No real payments or backend.

**Live demo:** https://shauryasrivatava.github.io/nestora-prototype/

Every push to `master` rebuilds and redeploys via `.github/workflows/deploy.yml`.

## What's in the demo

- **Homes:** 1BHK–5BHK with Essential / Comfort / Premium / Luxury furniture tiers
- **Tech & mobility:** phone, laptop, bike or car
- **Add-ons:** recliners, work-from-home setups and movie rooms (movie rooms unlock at 3BHK+)
- **Pricing:** live bundle discounts across up to 5 categories, plus 6/12/24-month tenure savings
- **Flow:** landing → 5-step configurator → cart → simulated checkout → confirmation → member dashboard

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Notes

- Photos are curated Pexels URLs defined in `src/data/images.js`, with local SVG fallbacks in `public/images/`.
- Swap a photo by changing its URL in `src/data/images.js` — no component changes needed.
- Prototype only: no accounts, payments, inventory or backend.
