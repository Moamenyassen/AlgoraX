# AlgoraX

Company website for AlgoraX and its two products, **Reach** (AI sales route planning) and **Mindo** (an ecommerce app that learns shopper behaviour). Built with React 19, Vite and Tailwind CSS, in English and Arabic (`/ar/...`).

## Develop

```bash
npm install
npm run dev      # local dev server
npm run lint
npm run build    # production build in dist/
```

## Content and contact details

All text, in both languages, lives in `src/data/content.js`. The site is contacted through WhatsApp only: the number lives in `src/data/contact.js`, and every WhatsApp button reads it. If the number changes, also regenerate the QR code in `src/assets/whatsapp-qr.svg` (it encodes `https://wa.me/<number>`).

## Pages

`npm run build` pre-renders every page in both languages (`scripts/prerender.js`) into `dist/`, plus `404.html`, `sitemap.xml` and `_headers` for Cloudflare Pages. Pages are listed in `src/routes.js`.

## Deploy

The site is hosted on **Cloudflare Pages**, connected to this repository. Every push to `main` builds and publishes automatically.

Cloudflare Pages settings:

- Framework preset: None
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variables: `NODE_VERSION=22` (the old `VITE_EMAILJS_*` keys are no longer used and can be deleted)

Cloudflare serves `dist/404.html` for unknown addresses and applies the cache rules in `public/_headers`.
