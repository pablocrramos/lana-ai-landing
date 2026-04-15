import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Container } from "@/components/layout/Container";
import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";

const badges = [
  "Fundado por hermanos",
  "Contabilidad + Tecnología",
  "Hecho en México, para México",
];

export function About() {
  return (
    <Section id="nosotros">
      <Container prose>
        <FadeInOnScroll>
          <SectionHeader
            eyebrow="03 · Nosotros"
            title={
              <>
                Un equipo pequeño construyendo desde México,{" "}
                <span className="italic text-lime">para México.</span>
              </>
            }
          />
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.1}>
          <p className="mt-[var(--space-stack-xl)] text-[length:var(--text-body-lg)] leading-[var(--leading-body)] text-chalk-1">
            Somos dos hermanos: uno con años de experiencia contable en el
            terreno, otro construyendo software. Unimos esas dos disciplinas
            para resolver la realidad fiscal mexicana — la que se vive todos
            los días en despachos, entre CFDIs y cierres de mes.
          </p>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.2}>
          <ul className="mt-[var(--space-stack-xl)] flex flex-wrap gap-2">
            {badges.map((b) => (
              <li
                key={b}
                className="rounded-[var(--radius-pill)] border border-ink-4/60 bg-ink-2 px-3.5 py-1.5 text-sm text-chalk-2"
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
