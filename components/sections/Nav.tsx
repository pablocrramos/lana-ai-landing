"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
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
        "bg-surface-0/75 backdrop-blur-xl",
        "border-b border-line",
      )}
    >
      <Container>
        <div className="h-16 flex items-center justify-between">
          <Link
            href="#top"
            aria-label="LanaAI"
            className="font-display text-2xl leading-none text-ink-0 tracking-[var(--tracking-tighter)]"
          >
            lana<span className="italic text-ink-2">/</span>ai
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[length:var(--text-body-sm)] text-ink-2 hover:text-ink-0 transition-colors duration-[var(--duration-fast)]"
              >
                {l.label}
              </a>
            ))}
            <Button href="#contacto" variant="accent" size="sm">
              Acceso anticipado
            </Button>
          </nav>

          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="md:hidden text-ink-0"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {open && (
        <div className="md:hidden border-t border-line bg-surface-0">
          <Container>
            <div className="py-5 flex flex-col gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base text-ink-1 hover:text-ink-0"
                >
                  {l.label}
                </a>
              ))}
              <Button
                href="#contacto"
                variant="accent"
                size="sm"
                onClick={() => setOpen(false)}
                className="self-start"
              >
                Acceso anticipado
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
