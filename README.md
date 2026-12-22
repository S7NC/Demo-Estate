# haven. Real Estate Demo

A complete, responsive Nuxt 4 / Vue 3 / TypeScript real estate demo with an editorial green-and-neutral visual identity. Includes 21 fictional Cape Town listings: 13 for sale and 8 for rent, including four industrial properties.

## Run

Use Node.js 22.22.3+ (or a supported newer LTS). A matching `.nvmrc` is included.

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## Features

- Search by suburb, address, property name or type.
- Sale, rental, commercial and property-category browsing.
- Budget, minimum-price, bedroom and just-listed filters.
- Price and newest sorting, grid/list views and pagination.
- Shareable filter URLs and persistent browser-local saved properties.
- Individual listing routes with three-photo galleries, features, agent profiles and location maps.
- Interactive bond repayment estimates on properties for sale.
- Validated general enquiries and viewing requests, including optional viewing dates.
- Responsive layouts, keyboard-accessible native dialogs, reduced-motion support and custom 404 page.
- Local fonts, Lucide icons, remote Unsplash imagery and OpenStreetMap embeds.

## Demo Data

Edit `app/data/properties.ts` to change the listings, prices, images or agents.

All properties, addresses, agents and availability are illustrative, not verified real listings. Photography is illustrative and does not necessarily depict the stated property or location. All prices are denominated in euros (EUR); rental prices are monthly. Demo amounts are illustrative, not exchange-rate conversions.

Saved property IDs are stored in the visitor's `localStorage` under `haven-saved`.

`POST /api/enquiries` validates submissions and stores them in `.data/enquiries/` through Nitro's filesystem storage. No email, SMS or real agent contact is sent. The confirmation explicitly explains this. Do not enter sensitive personal information in the demo.

## Verify

```bash
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The Playwright suite runs against desktop and mobile Chromium, covering listings, filtering, pagination, sorting, saved properties, galleries, the calculator, enquiry submission, server validation, 404 handling and viewport overflow. It starts a development server automatically unless one is already running on port 3000.

For a production preview:

```bash
npm run build
npm run preview
```

## Deployment Notes

This is a functional demonstration, not a production brokerage platform. Before public launch, replace the mock listings, verify image rights and listing details, integrate a CRM/email provider, add spam prevention and rate limiting, and define a privacy/retention policy. The local filesystem enquiry store requires a persistent Node deployment; use a database or durable storage on ephemeral/serverless hosts. External imagery and maps require internet access.
