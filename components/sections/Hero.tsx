"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { WHATSAPP_URL } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-36 pb-[var(--space-section-y)] lg:pt-48 lg:pb-[var(--space-section-y-lg)]"
    >
      {/* ambient lime glow, top-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-48 h-[640px] w-[640px] rounded-full blur-[120px] opacity-40"
        style={{
          background:
            "radial-gradient(closest-side, rgba(196,255,62,0.55), transparent 72%)",
        }}
      />

      {/* hairline dataflow */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.12]"
        viewBox="0 0 800 400"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0,300 C150,260 250,340 400,280 C550,220 650,320 800,260"
          stroke="var(--color-lime)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      <Container>
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 font-mono text-[length:var(--text-eyebrow)] uppercase tracking-[var(--tracking-eyebrow)] text-chalk-2"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime" />
            Pre-lanzamiento · México
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-[var(--space-stack-xl)] font-display text-[length:var(--text-h1)] lg:text-[length:var(--text-h1-lg)] leading-[var(--leading-display)] tracking-[var(--tracking-tighter)] text-chalk-0 max-w-5xl"
          >
            Contabilidad inteligente.
            <br />
            <span className="text-chalk-2">Respaldada por contadores,</span>
            <br />
            <em className="italic text-lime">potenciada por IA.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-[var(--space-stack-lg)] max-w-2xl text-[length:var(--text-lead)] leading-[var(--leading-body)] text-chalk-2"
          >
            Automatizamos lo repetitivo — CFDIs, conciliación, complementos —
            para que el contador haga el trabajo que realmente importa.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-[var(--space-stack-xl)] max-w-xl"
          >
            <WaitlistForm />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-[var(--space-stack-md)] text-sm text-chalk-2"
          >
            O{" "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-chalk-0 underline decoration-lime decoration-2 underline-offset-[6px] hover:text-lime transition-colors"
            >
              escríbenos por WhatsApp →
            </a>
          </motion.p>
        </div>
      </Container>
    </section>
  );
}
