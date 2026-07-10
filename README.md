# 10 Point Barbers

A production-ready website for **10 Point Barbers**, a classic barbershop in Hillsboro, Oregon. The design fuses classic American barbershop, hunting lodge, and desert Southwest aesthetics.

Built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS** — no UI libraries, no booking system. Phone and walk-ins only.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

```bash
npm run build   # production build + type check
npm run start   # serve the production build
```

### Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — accept the defaults and click **Deploy**.

Alternatively, from the CLI: `npx vercel`.

## Before Launch — Replace These Placeholders

Every placeholder in the codebase has a `// TODO:` comment directly above it. Search the project for `TODO` to find them all.

| Placeholder | Where it appears |
| --- | --- |
| `[PHONE_NUMBER]` | `components/Navbar.tsx`, `components/Hero.tsx`, `components/Contact.tsx`, `components/Footer.tsx` |
| `[STREET_ADDRESS]` and `[ZIP_CODE]` | `components/Contact.tsx` |
| `[YEAR]` | "Est." label in `components/Hero.tsx` and the copyright line in `components/Footer.tsx` |
| `[HOURS]` × 3 | Monday, Tuesday–Friday, and Saturday rows in `components/Contact.tsx` |
| `[PRICE]` × 6 | Each service in `components/Services.tsx` |
| `[BARBER_NAME_1]`, `[BARBER_NAME_2]`, `[BARBER_NAME_3]` | `components/Barbers.tsx` |
| `[SHORT_BIO_PLACEHOLDER]` × 3 | Each barber bio in `components/Barbers.tsx` |
| Instagram + Facebook URLs | Social icon links in `components/Contact.tsx` (currently `#`) |
| Google Maps embed URL | The `<iframe>` in `components/Contact.tsx` (currently centered on Hillsboro generally) |

### Adding Real Barber Headshots

1. Drop photos into `/public/` — e.g. `public/barber-1.jpg` (square crops, at least 300×300px, work best).
2. In `components/Barbers.tsx`, replace the placeholder antler circle with a Next.js `<Image>`:

```tsx
import Image from "next/image";

<Image
  src="/barber-1.jpg"
  alt="Barber name"
  width={112}
  height={112}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..." // or import the image statically for automatic blur
  className="h-28 w-28 rounded-full object-cover"
/>
```

Tip: importing the image statically (`import barber1 from "@/public/barber-1.jpg"`) gives you `placeholder="blur"` for free with no `blurDataURL` needed.

### Getting the Real Google Maps Embed URL

1. Search the shop's address on [Google Maps](https://maps.google.com).
2. Click **Share → Embed a map** and copy the URL from the `src` attribute of the provided iframe.
3. Paste it into the `<iframe src>` in `components/Contact.tsx`.

## Design Reference

### Colors (`tailwind.config.ts`)

| Token | Hex | Use |
| --- | --- | --- |
| `cream` | `#F5EFE0` | Primary background |
| `parchment` | `#EDE3CC` | Card backgrounds, Services section |
| `espresso` | `#1C1008` | Primary text, dark sections |
| `rust` | `#B84A2F` | Primary accent — CTAs, highlights |
| `olive` | `#4E5E30` | Secondary accent — badges, borders |
| `sand` | `#C9A96E` | Decorative mid-tone tan |
| `charcoal` | `#2B2B2B` | Alternate dark section background |

### Fonts (loaded via `next/font/google`)

| Tailwind class | Font | Use |
| --- | --- | --- |
| `font-display` | Oswald | Wordmark, section titles, buttons — always uppercase, wide tracking |
| `font-serif` | Crimson Text | Body copy, subheadlines (often italic) |
| `font-mono` | Courier Prime | Prices, labels, phone numbers |

### Brand Components (`components/ui/`)

- `AntlerIcon` — 10-point buck antler SVG (navbar, hero watermark, footer, barber photo placeholders)
- `BarberStripe` — barber-pole stripe in rust/cream/olive (hero bottom edge, footer top edge)
- `SouthwestBorder` — geometric diamond-and-triangle pattern (section dividers, card accents, hero texture)
