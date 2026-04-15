import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Container } from "@/components/layout/Container";
import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";

const badges = [
  "Experiencia en despacho",
  "Contabilidad + código",
  "Pensado para la realidad del SAT",
];

export function About() {
  return (
    <Section id="nosotros">
      <Container prose>
        <FadeInOnScroll>
          <SectionHeader
            eyebrow="Nosotros"
            title={
              <>
                Un equipo pequeño construyendo desde México,{" "}
                <span className="italic text-ink-1">para México.</span>
              </>
            }
          />
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.1}>
          <p className="mt-[var(--space-stack-xl)] text-[length:var(--text-body-lg)] leading-[var(--leading-body)] text-ink-2">
            Somos dos hermanos. Uno pasó años dentro de despachos contables
            mexicanos; el otro construyendo software. LanaAI es lo que nos
            hubiera gustado tener cuando se acercaba el día 17 de cada mes.
          </p>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.2}>
          <ul className="mt-[var(--space-stack-xl)] flex flex-wrap gap-2">
            {badges.map((b) => (
              <li
                key={b}
                className="rounded-[var(--radius-pill)] border border-line bg-surface-1 px-3.5 py-1.5 text-[length:var(--text-body-sm)] text-ink-2"
              >
                {b}
              </li>
            ))}
          </ul>
        </FadeInOnScroll>
      </Container>
    </Section>
  );
}
