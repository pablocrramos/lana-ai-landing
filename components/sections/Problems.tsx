import { Clock3, ShieldAlert, Wrench } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Container } from "@/components/layout/Container";
import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";

const items = [
  {
    icon: Clock3,
    title: "Conciliación interminable",
    body: "Cruzar CFDIs recibidos contra la balanza, mes tras mes. Horas que se repiten sin que nadie las recupere.",
  },
  {
    icon: ShieldAlert,
    title: "El SAT no perdona",
    body: "Un complemento mal timbrado, una DIOT incompleta, un acuse que no llega: el SAT cruza información con todos.",
  },
  {
    icon: Wrench,
    title: "Software detenido en 2005",
    body: "CONTPAQi y Aspel lideran por inercia. Los despachos modernos piden más que menús de doscientas opciones.",
  },
];

export function Problems() {
  return (
    <Section id="soluciones">
      <Container>
        <FadeInOnScroll>
          <SectionHeader
            eyebrow="Por qué existe LanaAI"
            title={
              <>
                Tres fricciones que definen el cierre de mes{" "}
                <span className="italic text-ink-1">en México.</span>
              </>
            }
          />
        </FadeInOnScroll>

        <div className="mt-[var(--space-stack-2xl)] grid grid-cols-1 md:grid-cols-3 gap-[var(--space-gutter)]">
          {items.map((it) => (
            <FadeInOnScroll key={it.title}>
              <article className="group h-full rounded-[var(--radius-md)] border border-line bg-surface-1 p-7 transition-colors duration-[var(--duration-base)] hover:border-line-strong hover:bg-surface-2">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] bg-surface-0 border border-line text-ink-1">
                  <it.icon size={16} strokeWidth={1.75} />
                </div>
                <h3 className="mt-6 font-display font-normal text-[length:var(--text-h3)] leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-ink-0">
                  {it.title}
                </h3>
                <p className="mt-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-ink-2">
                  {it.body}
                </p>
              </article>
            </FadeInOnScroll>
          ))}
        </div>
      </Container>
    </Section>
  );
}
