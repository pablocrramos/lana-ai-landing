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
    <section
      id="top"
      className="relative overflow-hidden pt-40 pb-24 md:pt-48 md:pb-32"
    >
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
