import { Clock3, ShieldAlert, Wrench } from "lucide-react";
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
    <section id="soluciones" className="py-24 md:py-32 border-t border-border">
      <div className="max-w-content mx-auto px-6">
        <FadeInOnScroll>
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight max-w-2xl">
            Por qué existe LanaAI
          </h2>
        </FadeInOnScroll>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <FadeInOnScroll key={it.title} delay={i * 0.08}>
              <div className="h-full rounded-lg border border-border bg-surface p-6">
                <it.icon className="text-accent" size={22} />
                <h3 className="mt-4 font-display font-medium text-lg">
                  {it.title}
                </h3>
                <p className="mt-2 text-text-muted">{it.body}</p>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
