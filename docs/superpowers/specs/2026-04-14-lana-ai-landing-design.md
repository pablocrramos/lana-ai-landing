# LanaAI Landing Page — Design Spec

**Date:** 2026-04-14
**Status:** Approved (first iteration)
**Scope:** Single-page marketing site for LanaAI, pre-launch. No backend. Spanish (MX) copy.

---

## 1. Goal

Communicate who LanaAI is, build credibility, and capture waitlist leads via `mailto:` / WhatsApp. The product does not exist yet; the site sells the vision, not features.

## 2. Tech Stack

- Next.js 14+ (App Router) + TypeScript (strict)
- Tailwind CSS v3
- shadcn/ui (`Button`, `Input` only)
- Framer Motion (minimal: entrance fades + one hero sequence)
- lucide-react (icons)
- `next/font/google`: Space Grotesk (display) + DM Sans (body)
- Package manager: npm
- ESLint + Prettier

## 3. Project Layout

```
lana-ai-landing/
  app/
    layout.tsx          # fonts, metadata, global styles
    page.tsx            # composes sections
    globals.css         # tailwind + CSS variables
  components/
    sections/
      Nav.tsx
      Hero.tsx
      Problems.tsx
      Approach.tsx
      About.tsx
      CtaWaitlist.tsx
      Footer.tsx
    motion/
      FadeInOnScroll.tsx
    ui/
      button.tsx        # shadcn
      input.tsx         # shadcn
  lib/
    constants.ts        # WAITLIST_EMAIL, WHATSAPP_NUMBER, LINKEDIN_URL
    utils.ts            # shadcn `cn` helper
  public/
    favicon.ico
  README.md
  package.json
  tailwind.config.ts
  tsconfig.json
  next.config.ts
  postcss.config.mjs
  components.json       # shadcn config
  .eslintrc / eslint.config.mjs
  .prettierrc.json
  .gitignore
```

## 4. Design System

**Palette** (CSS variables in `globals.css`):
- `--bg` `#0A0B0D` (page background, near-black)
- `--surface` `#0E1117` (cards, section contrast)
- `--border` `#1C2128`
- `--text` `#F5F6F7`
- `--text-muted` `#8A8F98`
- `--accent` `#B6FF3C` (electric green — used sparingly: primary CTA, key underlines, icon highlights)
- `--accent-foreground` `#0A0B0D`

**Typography:**
- Display (headings): Space Grotesk, weights 500/700
- Body: DM Sans, weights 400/500
- Base size 16px; headline scales 40 → 64px responsive

**Spacing rhythm:** Tailwind defaults; section vertical padding `py-24 md:py-32`, max content width `max-w-6xl mx-auto px-6`.

**Motion:**
- Hero: staggered fade-up (80ms stagger) on headline → subhead → CTA, on mount
- Sections: single `whileInView` fade-up, 24px travel, 500ms, `ease-out`, `once: true`
- No parallax, no floating shapes, no particles

## 5. Sections (copy exactly as in brief)

### 5.1 Nav
- Fixed top, translucent dark with blur
- Left: `LanaAI` wordmark (Space Grotesk 700, accent dot after "Lana")
- Links (desktop): `Nosotros`, `Soluciones`, `Contacto` — smooth-scroll to anchors
- Right CTA button: **"Solicitar acceso anticipado"** → scrolls to `#contacto`
- Mobile: hamburger → simple slide-down menu

### 5.2 Hero
- Headline: **"Contabilidad inteligente. Respaldada por expertos, potenciada por IA."**
- Subhead: **"La contabilidad en México es lenta, manual y propensa a errores. LanaAI lo está cambiando."**
- Inline email form (input + button **"Quiero acceso anticipado"**) → builds `mailto:` link on submit
- Secondary text link: **"O escríbenos por WhatsApp →"** → `wa.me/...`
- Visual: subtle radial gradient (accent → transparent) top-right + minimalist SVG line art (data-flow motif) with a slow dash-offset animation. No stock photos.

### 5.3 Problems (`#soluciones` anchor starts here)
Three cards, icon + single sentence:
1. **Conciliación interminable** — "La conciliación SAT vs. contabilidad toma horas cada mes."
2. **Riesgo de cumplimiento** — "Los errores de cumplimiento fiscal tienen consecuencias graves."
3. **Herramientas genéricas** — "Los despachos contables no tienen herramientas diseñadas para ellos."

Icons (lucide): `Clock3`, `ShieldAlert`, `Wrench`.

### 5.4 Approach
Section heading: **"Cómo funciona"**
Three numbered steps, horizontal on desktop / stacked on mobile:
1. **Conectamos** — "Conectamos con tus sistemas contables (CONTPAQi, Aspel, SAT)."
2. **Analizamos** — "La IA analiza, detecta inconsistencias y genera alertas."
3. **Validamos** — "Un contador experto valida y actúa — tú solo apruebas."

### 5.5 About (`#nosotros` anchor)
Section heading: **"Nosotros"**
Short paragraph + three inline badges:
> "Somos un equipo pequeño de dos hermanos construyendo LanaAI desde México. Combinamos experiencia contable con tecnología, para resolver la realidad fiscal mexicana."

Badges: `Fundado por hermanos` · `Contabilidad + Tecnología` · `Hecho en México, para México`

### 5.6 CtaWaitlist (`#contacto` anchor)
Full-width section, accent-bordered card:
- Heading: **"Estamos construyendo algo importante para los contadores de México."**
- Subhead: **"Sé de los primeros en probarlo."**
- Email input + button **"Quiero acceso anticipado"**
- Below: **"¿Prefieres WhatsApp? Escríbenos →"** link

### 5.7 Footer
- Row 1: wordmark + tagline "Contabilidad inteligente. Respaldada por expertos, potenciada por IA."
- Row 2: `Aviso de privacidad` · `Términos` (placeholders, href="#") · LinkedIn icon · WhatsApp icon
- Row 3: `© 2026 LanaAI. Hecho en México.`

## 6. Behavior

- **Email capture:** submitting the form opens `mailto:${WAITLIST_EMAIL}?subject=Acceso%20anticipado%20LanaAI&body=Hola%2C%20me%20interesa%20el%20acceso%20anticipado.%20Mi%20correo%3A%20<value>`. No network call.
- **WhatsApp link:** `https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20me%20interesa%20LanaAI`.
- **Smooth scroll:** `scroll-behavior: smooth` on `html`.
- **Focus states:** visible accent-green outline on all interactive elements.
- **SEO:** `metadata` in `layout.tsx` with title, description, og:image (placeholder).

## 7. Constants (single file to edit)

`lib/constants.ts`:
```ts
export const WAITLIST_EMAIL = "hola@lanaai.mx";       // REPLACE
export const WHATSAPP_NUMBER = "5215555555555";       // REPLACE (E.164 no +)
export const LINKEDIN_URL = "https://linkedin.com/company/lanaai"; // REPLACE
```

README documents these as the only values to change for real launch.

## 8. Accessibility

- Semantic landmarks (`<nav>`, `<main>`, `<footer>`, `<section aria-labelledby>`)
- All interactive elements keyboard-reachable, focus-visible ring
- Color contrast: text/bg ≥ 7:1, accent on dark passes AA for large text
- Form inputs labeled (sr-only where visual label absent)
- `prefers-reduced-motion`: disable entrance animations

## 9. Responsiveness

- Breakpoints: Tailwind defaults (`sm`, `md`, `lg`)
- Nav collapses to hamburger below `md`
- Hero stacks vertically below `md`; problems/approach grids go single-column

## 10. Out of Scope (first iteration)

- Backend form submission / CRM integration
- Analytics
- Multi-language
- Blog, pricing, detailed product pages
- Design system tokens beyond the palette above (explicit per user — refined later)

## 11. Deliverables

1. Scaffolded Next.js project at `/Users/pablocrramos/Desktop/reuniclus/lana-ai-landing`
2. All seven sections implemented per above
3. `README.md` with run instructions + placeholder replacement guide
4. `npm run dev` renders the page cleanly; `npm run build` succeeds; `npm run lint` passes
