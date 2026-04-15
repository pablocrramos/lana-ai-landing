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
            eyebrow="Cómo funciona"
            title={
              <>
                Tres pasos.{" "}
                <span className="italic text-ink-1">IA al frente,</span>{" "}
                <span className="text-ink-3">humano al mando.</span>
              </>
            }
          />
        </FadeInOnScroll>

        <ol className="mt-[var(--space-stack-2xl)] grid grid-cols-1 md:grid-cols-3 gap-[var(--space-gutter)]">
          {steps.map((s) => (
            <FadeInOnScroll key={s.n}>
              <li className="h-full rounded-[var(--radius-md)] border border-line bg-surface-1 p-7">
                <span className="font-sans font-medium text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-button)] text-ink-3">
                  {s.n}
                </span>
                <h3 className="mt-4 font-display font-normal text-[length:var(--text-h3)] leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-ink-0">
                  {s.title}
                </h3>
                <p className="mt-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-ink-2">
                  {s.body}
                </p>
              </li>
            </FadeInOnScroll>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
