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
              Estamos construyendo algo importante para los contadores de
              México.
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
