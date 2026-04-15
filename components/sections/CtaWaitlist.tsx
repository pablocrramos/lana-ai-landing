import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Logo } from "@/components/ui/Logo";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { WHATSAPP_URL } from "@/lib/constants";

export function CtaWaitlist() {
  return (
    <Section id="contacto" bordered={false}>
      <Container>
        <FadeInOnScroll>
          <div
            className="
              relative overflow-hidden isolate
              rounded-[var(--radius-2xl)]
              bg-surface-3 text-surface-0
              px-6 py-14
              md:px-12 md:py-20
              lg:px-16 lg:py-24
            "
          >
            {/* Watermark logo — oversized, clipped by the card */}
            <Logo
              aria-hidden
              className="
                pointer-events-none absolute z-0
                -right-6 -bottom-20
                h-[140%] w-auto
                text-yellow/10
                md:-right-10 md:-bottom-24
              "
            />

            {/* Subtle top-left corner marker */}
            <span
              aria-hidden
              className="pointer-events-none absolute left-6 top-6 h-2 w-2 rounded-full bg-yellow md:left-10 md:top-10"
            />

            <div className="relative z-10 grid gap-[var(--space-stack-xl)] lg:grid-cols-[1.15fr_1fr] lg:gap-16 items-end">
              <div>
                <Eyebrow tone="dark">Acceso anticipado</Eyebrow>

                <h2
                  className="
                    mt-6 font-display font-normal
                    text-[length:var(--text-h2)] lg:text-[length:var(--text-h2-lg)]
                    leading-[var(--leading-display)] tracking-[var(--tracking-tighter)]
                    text-surface-0
                    max-w-[18ch]
                  "
                >
                  Estamos construyendo algo importante para los{" "}
                  <span className="text-yellow">contadores de México.</span>
                </h2>
              </div>

              <div className="flex flex-col gap-[var(--space-stack-lg)]">
                <p className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-ink-4">
                  Los primeros despachos y PYMES ya están en la lista. Déjanos
                  tu correo y te avisamos antes que a nadie.
                </p>

                <WaitlistForm tone="dark" />

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group inline-flex items-center gap-1.5 self-start
                    font-sans text-[length:var(--text-micro)] uppercase
                    tracking-[var(--tracking-button)] text-ink-4
                    transition-colors duration-[var(--duration-fast)]
                    hover:text-yellow
                  "
                >
                  <span>¿Prefieres WhatsApp? Escríbenos</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </div>
        </FadeInOnScroll>
      </Container>
    </Section>
  );
}
