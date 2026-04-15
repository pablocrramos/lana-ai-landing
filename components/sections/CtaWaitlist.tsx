import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { WHATSAPP_URL } from "@/lib/constants";

export function CtaWaitlist() {
  return (
    <Section id="contacto">
      <Container>
        <FadeInOnScroll>
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-[var(--space-stack-lg)]">
            <Eyebrow>Acceso anticipado</Eyebrow>

            <h2 className="font-display font-normal text-[length:var(--text-h2)] lg:text-[length:var(--text-h2-lg)] leading-[var(--leading-display)] tracking-[var(--tracking-tighter)] text-ink-0">
              Estamos construyendo algo importante{" "}
              <span className="italic text-ink-1">
                para los contadores de México.
              </span>
            </h2>

            <p className="text-[length:var(--text-body-lg)] leading-[var(--leading-body)] text-ink-2">
              Los primeros despachos y PYMES ya están en la lista. Déjanos tu
              correo y te avisamos antes que a nadie.
            </p>

            <div className="mt-[var(--space-stack-md)] w-full max-w-lg">
              <WaitlistForm />
            </div>

            <p className="text-[length:var(--text-body-sm)] text-ink-3">
              ¿Prefieres WhatsApp?{" "}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-1 underline decoration-line-strong underline-offset-[5px] hover:text-ink-0 hover:decoration-ink-0 transition-colors"
              >
                Escríbenos →
              </a>
            </p>
          </div>
        </FadeInOnScroll>
      </Container>
    </Section>
  );
}
