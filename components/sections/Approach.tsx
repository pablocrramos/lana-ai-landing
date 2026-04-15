import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Container } from "@/components/layout/Container";
import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";

const steps = [
  {
    n: "01",
    title: "Conectamos",
    body: "Con CONTPAQi, Aspel, el SAT y tus bancos. Sin exportar layouts ni subir XMLs a mano.",
  },
  {
    n: "02",
    title: "Analizamos",
    body: "La IA lee cada CFDI, cruza movimientos bancarios, detecta inconsistencias y anticipa obligaciones.",
  },
  {
    n: "03",
    title: "Validamos",
    body: "Un contador revisa, ajusta y firma. Tú apruebas — con el trabajo ya hecho.",
  },
];

export function Approach() {
  return (
    <Section>
      <Container>
        <FadeInOnScroll>
          <SectionHeader
            eyebrow="02 · Cómo funciona"
            title={
              <>
                Un flujo de tres pasos. <span className="italic">IA al frente,</span>{" "}
                <span className="text-chalk-2">humano al mando.</span>
              </>
            }
          />
        </FadeInOnScroll>

        <ol className="mt-[var(--space-stack-2xl)] grid grid-cols-1 md:grid-cols-3 gap-[var(--space-gutter)]">
          {steps.map((s, i) => (
            <FadeInOnScroll key={s.n} delay={i * 0.08}>
              <li className="relative h-full rounded-[var(--radius-lg)] border border-ink-4/60 bg-ink-2 p-7">
                <span
                  className="absolute -top-3 left-6 bg-ink-1 px-2 font-mono text-xs uppercase tracking-[var(--tracking-eyebrow)] text-lime"
                  aria-hidden
                >
                  Paso {s.n}
                </span>
                <div className="flex h-full flex-col pt-2">
                  <h3 className="font-display text-[length:var(--text-h3)] leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-chalk-0">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-chalk-2">
                    {s.body}
                  </p>
                </div>
              </li>
            </FadeInOnScroll>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
