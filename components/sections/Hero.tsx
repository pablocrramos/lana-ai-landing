"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import RibbonWave from "@/components/decor/RibbonWave";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WHATSAPP_URL } from "@/lib/constants";

export function Hero() {
 return (
  <section id="top" className="relative overflow-hidden pt-28 lg:pt-36 pb-0">
   <Container>
    <div className="relative mx-auto max-w-hero text-center">
     <motion.h1
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="mt-0.5 font-display font-normal text-ink-0 text-[length:var(--text-h1)] sm:text-[length:var(--text-h1-lg)] lg:text-[length:var(--text-hero-lg)] leading-[var(--leading-display)] tracking-[var(--tracking-tighter)]"
     >
      Contabilidad inteligente
      <br />
      <span>Respaldada por contadores</span>
      <br />
     </motion.h1>

     <motion.p
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="mt-7 mx-auto max-w-xl text-[length:var(--text-body-lg)] leading-[var(--leading-body)] text-ink-2"
     >
      Automatizamos lo repetitivo — CFDIs, conciliación, complementos y el
      contador solo el trabajo que importa.
     </motion.p>

     <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
      className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5"
     >
      <Button href="#contacto" variant="primary">
       Acceso anticipado
      </Button>
      {/* <a
       href={WHATSAPP_URL}
       target="_blank"
       rel="noopener noreferrer"
       className="text-[length:var(--text-body-sm)] text-ink-2 underline underline-offset-[6px] decoration-line-strong hover:text-ink-0 hover:decoration-ink-0 transition-colors"
      >
       O escríbenos por WhatsApp →
      </a> */}
     </motion.div>
    </div>
   </Container>

   {/* SplineWaves ribbon — edge-to-edge, feathered top + bottom so it blends
       into the cream above and the next section below */}
   <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.6, delay: 0.4, ease: "easeOut" }}
    aria-hidden
    className="relative mt-6 lg:mt-10 w-full h-[32vh] min-h-[260px] sm:h-[34vh] lg:h-[38vh]"
    style={{
     maskImage:
      "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
     WebkitMaskImage:
      "linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%)",
    }}
   >
    <RibbonWave />
   </motion.div>
  </section>
 );
}
