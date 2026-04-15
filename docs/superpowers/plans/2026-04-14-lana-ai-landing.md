# LanaAI Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a single-page LanaAI marketing site (Spanish MX) with waitlist capture via `mailto:` + WhatsApp, no backend.

**Architecture:** Next.js 14 App Router, server components by default, client components only where Framer Motion / form state is needed. Sections live in `components/sections/`, composed in `app/page.tsx`. All tunable values (email, WhatsApp, links) centralized in `lib/constants.ts`.

**Tech Stack:** Next.js 14, TypeScript, Tailwind v3, shadcn/ui, Framer Motion, lucide-react, Space Grotesk + DM Sans via `next/font/google`.

**Working directory for all commands:** `/Users/pablocrramos/Desktop/reuniclus/lana-ai-landing`

---

### Task 1: Scaffold Next.js project

**Files:**
- Create: entire project tree under `lana-ai-landing/`

- [ ] **Step 1: Create Next.js app via `create-next-app`**

From `/Users/pablocrramos/Desktop/reuniclus/`:

The directory already exists with `docs/` and `.git/`. `create-next-app` refuses non-empty targets, so scaffold into a temp dir then merge in.

```bash
cd /Users/pablocrramos/Desktop/reuniclus
npx --yes create-next-app@latest __lana_tmp \
  --typescript --tailwind --eslint --app --no-src-dir \
  --import-alias "@/*" --use-npm --yes
```

Then merge into the real project, preserving existing `docs/` and `.git/`:

```bash
cd /Users/pablocrramos/Desktop/reuniclus/__lana_tmp
# Move everything including dotfiles, but skip .git from the temp scaffold
shopt -s dotglob
rm -rf .git
mv * /Users/pablocrramos/Desktop/reuniclus/lana-ai-landing/
cd /Users/pablocrramos/Desktop/reuniclus
rmdir __lana_tmp
```

Expected: `lana-ai-landing/package.json` exists, `app/page.tsx` exists, `docs/` and `.git/` still present.

- [ ] **Step 2: Verify scaffold and run dev server once**

```bash
cd /Users/pablocrramos/Desktop/reuniclus/lana-ai-landing
npm run build
```

Expected: build succeeds.

- [ ] **Step 3: Commit scaffold**

```bash
git add -A
git commit -m "chore: scaffold Next.js app with TypeScript + Tailwind"
```

---

### Task 2: Install additional dependencies

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install runtime deps**

```bash
npm install framer-motion lucide-react class-variance-authority clsx tailwind-merge
```

- [ ] **Step 2: Install shadcn dev dep and init**

```bash
npx --yes shadcn@latest init --yes --base-color neutral --css-variables
```

When prompted by remaining questions, accept defaults. This creates `components.json`, `lib/utils.ts`, and wires Tailwind CSS variables.

- [ ] **Step 3: Add shadcn Button and Input**

```bash
npx --yes shadcn@latest add button input
```

Expected: `components/ui/button.tsx` and `components/ui/input.tsx` exist.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: add framer-motion, lucide, shadcn ui (button, input)"
```

---

### Task 3: Global styles, fonts, theme tokens

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Modify: `tailwind.config.ts`

- [ ] **Step 1: Replace `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700"],
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LanaAI — Contabilidad inteligente, respaldada por expertos",
  description:
    "LanaAI combina la confiabilidad de contadores expertos con la velocidad de la IA para resolver la contabilidad en México.",
  metadataBase: new URL("https://lanaai.mx"),
  openGraph: {
    title: "LanaAI",
    description:
      "Contabilidad inteligente. Respaldada por expertos, potenciada por IA.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable}`}>
      <body className="bg-bg text-text antialiased font-body">{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Replace `app/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #0a0b0d;
  --surface: #0e1117;
  --border: #1c2128;
  --text: #f5f6f7;
  --text-muted: #8a8f98;
  --accent: #b6ff3c;
  --accent-foreground: #0a0b0d;
}

html {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }
}

::selection {
  background: var(--accent);
  color: var(--accent-foreground);
}
```

- [ ] **Step 3: Replace `tailwind.config.ts`**

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        border: "var(--border)",
        text: "var(--text)",
        "text-muted": "var(--text-muted)",
        accent: "var(--accent)",
        "accent-foreground": "var(--accent-foreground)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 4: Verify build**

```bash
npm run build
```

Expected: build succeeds.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: theme tokens, fonts, base layout"
```

---

### Task 4: Constants and motion wrapper

**Files:**
- Create: `lib/constants.ts`
- Create: `components/motion/FadeInOnScroll.tsx`

- [ ] **Step 1: Create `lib/constants.ts`**

```ts
export const WAITLIST_EMAIL = "hola@lanaai.mx";
export const WHATSAPP_NUMBER = "5215555555555"; // E.164 without leading +
export const LINKEDIN_URL = "https://linkedin.com/company/lanaai";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola, me interesa LanaAI."
)}`;

export function buildWaitlistMailto(userEmail?: string) {
  const subject = encodeURIComponent("Acceso anticipado LanaAI");
  const body = encodeURIComponent(
    `Hola, me interesa el acceso anticipado a LanaAI.${
      userEmail ? `\n\nMi correo: ${userEmail}` : ""
    }`
  );
  return `mailto:${WAITLIST_EMAIL}?subject=${subject}&body=${body}`;
}
```

- [ ] **Step 2: Create `components/motion/FadeInOnScroll.tsx`**

```tsx
"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
} & Omit<HTMLMotionProps<"div">, "children">;

export function FadeInOnScroll({ children, delay = 0, className, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add constants and FadeInOnScroll motion wrapper"
```

---

### Task 5: Nav component

**Files:**
- Create: `components/sections/Nav.tsx`

- [ ] **Step 1: Create `components/sections/Nav.tsx`**

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#soluciones", label: "Soluciones" },
  { href: "#contacto", label: "Contacto" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-bg/70 backdrop-blur border-b border-border">
      <div className="max-w-content mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="#top" className="font-display font-bold text-xl tracking-tight">
          Lana<span className="text-accent">.</span>AI
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-text-muted hover:text-text transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="inline-flex items-center rounded-md bg-accent text-accent-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition"
          >
            Solicitar acceso anticipado
          </a>
        </nav>

        <button
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="md:hidden text-text"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-bg">
          <div className="max-w-content mx-auto px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base text-text-muted hover:text-text"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-md bg-accent text-accent-foreground px-4 py-2 text-sm font-medium"
            >
              Solicitar acceso anticipado
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat: Nav with mobile menu"
```

---

### Task 6: Hero section

**Files:**
- Create: `components/sections/Hero.tsx`

- [ ] **Step 1: Create `components/sections/Hero.tsx`**

```tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { buildWaitlistMailto, WHATSAPP_URL } from "@/lib/constants";

export function Hero() {
  const [email, setEmail] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildWaitlistMailto(email || undefined);
  };

  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full blur-3xl opacity-30"
        style={{
          background:
            "radial-gradient(closest-side, rgba(182,255,60,0.55), transparent 70%)",
        }}
      />
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.08]"
        viewBox="0 0 800 400"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0,300 C150,260 250,340 400,280 C550,220 650,320 800,260"
          stroke="var(--accent)"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
      </svg>

      <div className="relative max-w-content mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display font-bold text-4xl md:text-6xl leading-[1.05] tracking-tight max-w-4xl"
        >
          Contabilidad inteligente.{" "}
          <span className="text-text-muted">Respaldada por expertos,</span>{" "}
          <span className="text-accent">potenciada por IA.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-lg md:text-xl text-text-muted max-w-2xl"
        >
          La contabilidad en México es lenta, manual y propensa a errores.
          LanaAI lo está cambiando.
        </motion.p>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 flex flex-col sm:flex-row gap-3 max-w-xl"
        >
          <label htmlFor="hero-email" className="sr-only">
            Correo electrónico
          </label>
          <input
            id="hero-email"
            type="email"
            required
            placeholder="tu@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 rounded-md bg-surface border border-border px-4 py-3 text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="submit"
            className="rounded-md bg-accent text-accent-foreground px-6 py-3 font-medium hover:opacity-90 transition"
          >
            Quiero acceso anticipado
          </button>
        </motion.form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-4 text-sm text-text-muted"
        >
          O{" "}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text underline decoration-accent underline-offset-4 hover:text-accent"
          >
            escríbenos por WhatsApp →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat: Hero section with email capture and WhatsApp link"
```

---

### Task 7: Problems section

**Files:**
- Create: `components/sections/Problems.tsx`

- [ ] **Step 1: Create `components/sections/Problems.tsx`**

```tsx
import { Clock3, ShieldAlert, Wrench } from "lucide-react";
import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";

const items = [
  {
    icon: Clock3,
    title: "Conciliación interminable",
    body: "La conciliación SAT vs. contabilidad toma horas cada mes.",
  },
  {
    icon: ShieldAlert,
    title: "Riesgo de cumplimiento",
    body: "Los errores de cumplimiento fiscal tienen consecuencias graves.",
  },
  {
    icon: Wrench,
    title: "Herramientas genéricas",
    body: "Los despachos contables no tienen herramientas diseñadas para ellos.",
  },
];

export function Problems() {
  return (
    <section id="soluciones" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-content mx-auto px-6">
        <FadeInOnScroll>
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight max-w-2xl">
            Por qué existe LanaAI
          </h2>
        </FadeInOnScroll>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <FadeInOnScroll key={it.title} delay={i * 0.08}>
              <div className="h-full rounded-lg border border-border bg-surface p-6">
                <it.icon className="text-accent" size={22} />
                <h3 className="mt-4 font-display font-medium text-lg">{it.title}</h3>
                <p className="mt-2 text-text-muted">{it.body}</p>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat: Problems section"
```

---

### Task 8: Approach section

**Files:**
- Create: `components/sections/Approach.tsx`

- [ ] **Step 1: Create `components/sections/Approach.tsx`**

```tsx
import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";

const steps = [
  {
    n: "01",
    title: "Conectamos",
    body: "Conectamos con tus sistemas contables (CONTPAQi, Aspel, SAT).",
  },
  {
    n: "02",
    title: "Analizamos",
    body: "La IA analiza, detecta inconsistencias y genera alertas.",
  },
  {
    n: "03",
    title: "Validamos",
    body: "Un contador experto valida y actúa — tú solo apruebas.",
  },
];

export function Approach() {
  return (
    <section className="py-24 md:py-32 border-t border-border">
      <div className="max-w-content mx-auto px-6">
        <FadeInOnScroll>
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight max-w-2xl">
            Cómo funciona
          </h2>
        </FadeInOnScroll>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <FadeInOnScroll key={s.n} delay={i * 0.08}>
              <div className="h-full rounded-lg border border-border bg-surface p-6">
                <span className="font-display text-accent text-sm">{s.n}</span>
                <h3 className="mt-3 font-display font-medium text-lg">{s.title}</h3>
                <p className="mt-2 text-text-muted">{s.body}</p>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat: Approach section"
```

---

### Task 9: About section

**Files:**
- Create: `components/sections/About.tsx`

- [ ] **Step 1: Create `components/sections/About.tsx`**

```tsx
import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";

const badges = [
  "Fundado por hermanos",
  "Contabilidad + Tecnología",
  "Hecho en México, para México",
];

export function About() {
  return (
    <section id="nosotros" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-content mx-auto px-6 max-w-3xl">
        <FadeInOnScroll>
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
            Nosotros
          </h2>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.1}>
          <p className="mt-6 text-lg text-text-muted leading-relaxed">
            Somos un equipo pequeño de dos hermanos construyendo LanaAI desde
            México. Combinamos experiencia contable con tecnología, para
            resolver la realidad fiscal mexicana.
          </p>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.2}>
          <div className="mt-8 flex flex-wrap gap-2">
            {badges.map((b) => (
              <span
                key={b}
                className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-text-muted"
              >
                {b}
              </span>
            ))}
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat: About section"
```

---

### Task 10: CtaWaitlist section

**Files:**
- Create: `components/sections/CtaWaitlist.tsx`

- [ ] **Step 1: Create `components/sections/CtaWaitlist.tsx`**

```tsx
"use client";

import { useState } from "react";
import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";
import { buildWaitlistMailto, WHATSAPP_URL } from "@/lib/constants";

export function CtaWaitlist() {
  const [email, setEmail] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildWaitlistMailto(email || undefined);
  };

  return (
    <section id="contacto" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-content mx-auto px-6">
        <FadeInOnScroll>
          <div className="rounded-2xl border border-accent/40 bg-surface p-8 md:p-12 text-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight max-w-3xl mx-auto">
              Estamos construyendo algo importante para los contadores de México.
            </h2>
            <p className="mt-4 text-lg text-text-muted">
              Sé de los primeros en probarlo.
            </p>

            <form
              onSubmit={onSubmit}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
            >
              <label htmlFor="cta-email" className="sr-only">
                Correo electrónico
              </label>
              <input
                id="cta-email"
                type="email"
                required
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-md bg-bg border border-border px-4 py-3 text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="submit"
                className="rounded-md bg-accent text-accent-foreground px-6 py-3 font-medium hover:opacity-90 transition"
              >
                Quiero acceso anticipado
              </button>
            </form>

            <p className="mt-6 text-sm text-text-muted">
              ¿Prefieres WhatsApp?{" "}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text underline decoration-accent underline-offset-4 hover:text-accent"
              >
                Escríbenos →
              </a>
            </p>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat: CtaWaitlist section"
```

---

### Task 11: Footer

**Files:**
- Create: `components/sections/Footer.tsx`

- [ ] **Step 1: Create `components/sections/Footer.tsx`**

```tsx
import { Linkedin, MessageCircle } from "lucide-react";
import { LINKEDIN_URL, WHATSAPP_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-content mx-auto px-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="font-display font-bold text-lg">
            Lana<span className="text-accent">.</span>AI
          </div>
          <p className="mt-2 text-sm text-text-muted max-w-md">
            Contabilidad inteligente. Respaldada por expertos, potenciada por IA.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm text-text-muted">
          <a href="#" className="hover:text-text">
            Aviso de privacidad
          </a>
          <a href="#" className="hover:text-text">
            Términos
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-text"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hover:text-text"
          >
            <MessageCircle size={18} />
          </a>
        </div>
      </div>

      <div className="max-w-content mx-auto px-6 mt-8 text-xs text-text-muted">
        © 2026 LanaAI. Hecho en México.
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "feat: Footer"
```

---

### Task 12: Compose page

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Replace `app/page.tsx`**

```tsx
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Problems } from "@/components/sections/Problems";
import { Approach } from "@/components/sections/Approach";
import { About } from "@/components/sections/About";
import { CtaWaitlist } from "@/components/sections/CtaWaitlist";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problems />
        <Approach />
        <About />
        <CtaWaitlist />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Build and lint**

```bash
npm run build
npm run lint
```

Expected: both succeed with no errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: compose full landing page"
```

---

### Task 13: README with replacement guide

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Replace `README.md`**

```markdown
# LanaAI Landing Page

Marketing landing for LanaAI (pre-launch). Next.js 14 App Router, TypeScript, Tailwind, shadcn/ui, Framer Motion.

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

| Constant | Purpose |
| --- | --- |
| `WAITLIST_EMAIL` | Target for the waitlist `mailto:` link. |
| `WHATSAPP_NUMBER` | E.164 number (no `+`, no spaces) for `wa.me` links. |
| `LINKEDIN_URL` | Company LinkedIn page. |

Other places to update for launch:
- `app/layout.tsx` — `metadata.metadataBase`, title, description, og image.
- `public/` — add favicon and og image.
- `components/sections/Footer.tsx` — replace `#` hrefs on `Aviso de privacidad` / `Términos` when those pages exist.

## Structure

- `app/page.tsx` composes the sections.
- `components/sections/*` — one file per section.
- `components/motion/FadeInOnScroll.tsx` — shared scroll entrance.
- `lib/constants.ts` — single source of truth for external URLs / contact.
```

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "docs: README with run + replacement guide"
```

---

### Task 14: Final verification

- [ ] **Step 1: Full verification**

```bash
cd /Users/pablocrramos/Desktop/reuniclus/lana-ai-landing
npm run lint
npm run build
```

Expected: no errors, no warnings beyond standard Next.js notices.

- [ ] **Step 2: Start dev server and open in browser**

```bash
npm run dev
```

Visit http://localhost:3000. Verify:
- Nav sticks, links smooth-scroll to anchors
- Hero headline renders with all three color weights, SVG path animates in once
- Problems and Approach sections fade in on scroll, icons render
- About section shows badges
- CTA card renders with accent border; both forms open `mailto:` when submitted
- WhatsApp links open `wa.me` in new tab
- Mobile (DevTools 375px): nav hamburger opens/closes, sections stack cleanly, no horizontal overflow

- [ ] **Step 3: Final commit if any cleanup needed**

If any fixes were required, commit them with a descriptive message. Otherwise skip.

---

## Done

All seven sections rendering, builds cleanly, lints cleanly, ready for design-system work in the next iteration.
