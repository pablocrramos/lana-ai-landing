import { FadeInOnScroll } from "@/components/motion/FadeInOnScroll";

const steps = [
  {
    n: "01",
    title: "Conectamos",
    body: "Conectamos con tus sistemas contables (CONTPAQi, Aspel, SAT).",
  },
  {
    n: "02",
    title: "Analizamos",
    body: "La IA analiza, detecta inconsistencias y genera alertas.",
  },
  {
    n: "03",
    title: "Validamos",
    body: "Un contador experto valida y actúa — tú solo apruebas.",
  },
];

export function Approach() {
  return (
    <section className="py-24 md:py-32 border-t border-border">
      <div className="max-w-content mx-auto px-6">
        <FadeInOnScroll>
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight max-w-2xl">
            Cómo funciona
          </h2>
        </FadeInOnScroll>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <FadeInOnScroll key={s.n} delay={i * 0.08}>
              <div className="h-full rounded-lg border border-border bg-surface p-6">
                <span className="font-display text-accent text-sm">{s.n}</span>
                <h3 className="mt-3 font-display font-medium text-lg">
                  {s.title}
                </h3>
                <p className="mt-2 text-text-muted">{s.body}</p>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
