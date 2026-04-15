"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { clsx } from "@/lib/clsx";

const links = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#soluciones", label: "Soluciones" },
  { href: "#contacto", label: "Contacto" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={clsx(
        "fixed top-0 inset-x-0 z-50",
        "bg-ink-1/72 backdrop-blur-xl",
        "border-b border-ink-4/60",
      )}
    >
      <Container>
        <div className="h-16 flex items-center justify-between">
          <Link
            href="#top"
            className="font-display text-2xl leading-none tracking-[var(--tracking-tighter)] text-chalk-0"
          >
            Lana<em className="not-italic text-lime">·</em>AI
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={clsx(
                  "text-sm text-chalk-2 transition-colors duration-[var(--duration-fast)]",
                  "hover:text-chalk-0",
                )}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contacto"
              className={clsx(
                "inline-flex items-center rounded-[var(--radius-pill)]",
                "bg-lime text-ink-0 px-4 py-2 text-sm font-medium",
                "transition-transform duration-[var(--duration-fast)]",
                "hover:-translate-y-[1px]",
              )}
            >
              Acceso anticipado
            </a>
          </nav>

          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="md:hidden text-chalk-0"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {open && (
        <div className="md:hidden border-t border-ink-4/60 bg-ink-1">
          <Container>
            <div className="py-4 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base text-chalk-2 hover:text-chalk-0"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-[var(--radius-pill)] bg-lime text-ink-0 px-4 py-2 text-sm font-medium"
              >
                Acceso anticipado
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
