# LanaAI Landing Page

Marketing landing for LanaAI (pre-launch). Next.js 16 App Router, TypeScript, Tailwind CSS v4, Framer Motion, lucide-react.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## What to replace before shipping

All tunable values live in **`lib/constants.ts`**:

| Constant          | Purpose                                                    |
| ----------------- | ---------------------------------------------------------- |
| `WAITLIST_EMAIL`  | Target for the waitlist `mailto:` link.                    |
| `WHATSAPP_NUMBER` | E.164 number (no `+`, no spaces) for `wa.me` links.        |
| `LINKEDIN_URL`    | Company LinkedIn page.                                     |

Other places to update for launch:

- `app/layout.tsx` — `metadata.metadataBase`, title, description, og image.
- `public/` — add favicon and og image.
- `components/sections/Footer.tsx` — replace `#` hrefs on `Aviso de privacidad` / `Términos` when those pages exist.

## Structure

- `app/page.tsx` — composes the sections.
- `app/layout.tsx` — root layout, fonts, metadata.
- `app/globals.css` — Tailwind v4 entry + theme tokens.
- `components/sections/*` — one file per section (Nav, Hero, Problems, Approach, About, CtaWaitlist, Footer).
- `components/motion/FadeInOnScroll.tsx` — shared scroll-entrance wrapper.
- `lib/constants.ts` — single source of truth for external URLs / contact.

## Design tokens

Defined in `app/globals.css` under `:root` and mapped to Tailwind utilities via `@theme inline`:

| CSS variable           | Tailwind class  | Purpose                          |
| ---------------------- | --------------- | -------------------------------- |
| `--bg`                 | `bg-bg`         | Page background (near-black)     |
| `--surface`            | `bg-surface`    | Cards / contrasting surfaces     |
| `--border-color`       | `border-border` | Subtle borders                   |
| `--text`               | `text-text`     | Primary text                     |
| `--text-muted`         | `text-text-muted` | Secondary text                 |
| `--accent`             | `bg-accent` / `text-accent` | Electric green accent |
| `--accent-foreground`  | `text-accent-foreground`    | Text on accent       |

Fonts are Space Grotesk (display) + DM Sans (body), loaded via `next/font/google`.
