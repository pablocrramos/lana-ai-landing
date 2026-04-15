import { Clock3, ShieldAlert, Wrench } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Container } from "@/components/layout/Container";
import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";

const items = [
  {
    icon: Clock3,
    title: "Conciliación interminable",
    body: "La conciliación SAT vs. contabilidad toma horas cada mes.",
  },
  {
    icon: ShieldAlert,
    title: "Riesgo de cumplimiento",
    body: "Los errores de cumplimiento fiscal tienen consecuencias graves.",
  },
  {
    icon: Wrench,
    title: "Herramientas genéricas",
    body: "Los despachos contables no tienen herramientas diseñadas para ellos.",
  },
];

export function Problems() {
  return (
    <Section id="soluciones">
      <Container>
        <FadeInOnScroll>
          <SectionHeader
            eyebrow="01 · Por qué existe LanaAI"
            title={
              <>
                Tres fricciones que definen la contabilidad en México{" "}
                <span className="text-chalk-2">—</span> y cuestan dinero todos
                los meses.
              </>
            }
          />
        </FadeInOnScroll>

        <div className="mt-[var(--space-stack-2xl)] grid grid-cols-1 md:grid-cols-3 gap-[var(--space-gutter)]">
          {items.map((it, i) => (
            <FadeInOnScroll key={it.title} delay={i * 0.08}>
              <article className="group h-full rounded-[var(--radius-lg)] border border-ink-4/60 bg-ink-2 p-7 transition-colors duration-[var(--duration-base)] hover:border-lime-edge">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-ink-3 text-lime">
                    <it.icon size={18} strokeWidth={1.75} />
                  </div>
                  <span className="font-mono text-xs text-chalk-3">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[length:var(--text-h3)] leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-chalk-0">
                  {it.title}
                </h3>
                <p className="mt-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-chalk-2">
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
