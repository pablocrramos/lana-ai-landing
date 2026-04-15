import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";

const badges = [
  "Fundado por hermanos",
  "Contabilidad + Tecnología",
  "Hecho en México, para México",
];

export function About() {
  return (
    <section id="nosotros" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-3xl mx-auto px-6">
        <FadeInOnScroll>
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
            Nosotros
          </h2>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.1}>
          <p className="mt-6 text-lg text-text-muted leading-relaxed">
            Somos un equipo pequeño de dos hermanos construyendo LanaAI desde
            México. Combinamos experiencia contable con tecnología, para
            resolver la realidad fiscal mexicana.
          </p>
        </FadeInOnScroll>

        <FadeInOnScroll delay={0.2}>
          <div className="mt-8 flex flex-wrap gap-2">
            {badges.map((b) => (
              <span
                key={b}
                className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-text-muted"
              >
                {b}
              </span>
            ))}
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
