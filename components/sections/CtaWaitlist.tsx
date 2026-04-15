import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { WHATSAPP_URL } from "@/lib/constants";

export function CtaWaitlist() {
  return (
    <Section id="contacto">
      <Container>
        <FadeInOnScroll>
          <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-lime-edge bg-ink-2 p-8 md:p-14">
            {/* subtle lime wash */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full blur-[100px]"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(196,255,62,0.20), transparent 70%)",
              }}
            />

            <div className="relative max-w-3xl mx-auto text-center">
              <div className="font-mono text-[length:var(--text-eyebrow)] uppercase tracking-[var(--tracking-eyebrow)] text-lime">
                04 · Acceso anticipado
              </div>
              <h2 className="mt-6 font-display text-[length:var(--text-h2)] lg:text-[length:var(--text-h2-lg)] leading-[var(--leading-display)] tracking-[var(--tracking-tighter)] text-chalk-0">
                Estamos construyendo algo importante para los contadores de
                México.
              </h2>
              <p className="mt-5 text-[length:var(--text-body-lg)] text-chalk-2">
                Los primeros despachos y PYMES ya están en la lista. Déjanos tu
                correo y te avisamos antes que a nadie.
              </p>

              <div className="mt-[var(--space-stack-xl)] max-w-xl mx-auto">
                <WaitlistForm variant="on-surface" />
              </div>

              <p className="mt-[var(--space-stack-lg)] text-sm text-chalk-2">
                ¿Prefieres WhatsApp?{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-chalk-0 underline decoration-lime decoration-2 underline-offset-[6px] hover:text-lime transition-colors"
                >
                  Escríbenos →
                </a>
              </p>
            </div>
          </div>
        </FadeInOnScroll>
      </Container>
    </Section>
  );
}
