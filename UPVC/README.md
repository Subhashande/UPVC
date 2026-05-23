# uPVC Doors & Windows — Vite + React + TypeScript + Tailwind CSS

Production-ready website scaffold for a uPVC Doors & Windows company. Built with Vite, React, TypeScript, Tailwind CSS, ESLint, and Prettier. Includes responsive pages, React Router, colour swatches, Quote Calculator with a mock API, and SEO utilities.

## Requirements
- Vite + React + TypeScript
- Tailwind CSS (PostCSS)
- ESLint + Prettier
- React Router

## Getting Started
- Install: `npm install`
- Run dev: `npm run dev` then open the shown local URL
- Lint: `npm run lint`
- Typecheck: `npm run typecheck`
- Format: `npm run format`

## Build for Production
- Build: `npm run build`
- Preview build locally: `npm run preview`

## Project Structure
```
public/
  catalogue.pdf            # Replace with real brochure
  logo.svg                 # Placeholder logo
src/
  components/              # Reusable UI components
  pages/                   # Route pages
  data/                    # Static data (products, colours, specs, clients)
  mocks/apiMock.ts         # Client-side mock for /api/leads
  utils/seo.ts             # SEO helper hook
  utils/pricing.ts         # Pricing constants for Quote Calculator
  main.tsx, App.tsx        # App entry
index.html                 # Root document with font and meta
tailwind.config.ts         # Theme with brand colours
postcss.config.cjs         # Tailwind + Autoprefixer
tsconfig*.json             # TypeScript configs
eslint.config.js           # ESLint flat config
.prettierrc.json           # Prettier settings
```

## Replace Assets
- `public/catalogue.pdf` — replace with your real product catalogue brochure.
- Images in `src/data/products.ts` — replace the URLs with catalogue images.
- Clients logos in `src/data/clients.ts` — replace the placeholder URLs.
- Gallery images in `src/pages/Gallery.tsx` — update or point to real assets.
- Update brand name and contact details in:
  - `src/components/Footer.tsx` (address, phone, social links)
  - `src/components/QuoteCalculator.tsx` (WhatsApp link, pricing constants in `utils/pricing.ts`)
  - `src/pages/Contact.tsx` (phone number, WhatsApp, Google Maps iframe src)

## Hooking Up a Real Backend
- Replace the client-side mock in `src/mocks/apiMock.ts` with real API calls:
  - POST `/api/leads` — store lead with width/height/quantity and computed totals.
  - Use fetch with your backend URL and CORS as needed.
- For quick integrations:
  - WhatsApp: link to `https://wa.me/<phone>?text=<encoded_message>`
  - Google Sheets: expose an endpoint using Apps Script or a service like SheetDB.
  - Email: use a transactional service (SendGrid/Mailgun) from your backend.

## SEO
- Per-page titles/descriptions via `useSEO(title, description)` hook.
- Update the global description in `index.html` for the homepage.

## Accessibility
- Semantic headings, labelled forms, `alt` text for images, focusable buttons/links.

## Notes
- Tailwind theme includes brand colours: Golden Oak, Mahogany, Walnut, Matt Black, Anthracite Grey.
- UI is mobile-first, fully responsive, with subtle animations and hover states.
