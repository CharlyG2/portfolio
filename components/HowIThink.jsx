"use client";

import Reveal, { RevealGroup } from "./Reveal";

// Solo 2 colores — los de la paleta de marca, alternados. Antes había 6
// colores random (azul, verde, ámbar, rosa, naranja) sin relación con el
// resto del sitio. Esto es lo que un reclutador ve como "los colores no
// cuadran" — un sistema real usa pocos colores con una regla, no muchos
// porque sí.
const RUST = "#AC5142";
const SAGE = "#3D5A56";

const steps = [
  {
    n: "01",
    color: RUST,
    title: "Entiendo antes de diseñar",
    text: "Los datos me dicen dónde se rompe algo y las personas, por qué. En el funnel de salud, la analítica mostró el paso donde se caía la gente y las entrevistas explicaron la causa.",
  },
  {
    n: "02",
    color: SAGE,
    title: "Diseño con las restricciones del negocio",
    text: "Negocio, tecnología y plazos entran desde el día uno. Beliv tuvo 3 días y el menor costo posible, y eso definió cómo lo diseñamos.",
  },
  {
    n: "03",
    color: SAGE,
    title: "Valido antes de defender",
    text: "Pongo a prueba mis ideas antes de enamorarme de ellas: con usuarios sintéticos para descartar rápido y con personas reales para confirmar.",
  },
  {
    n: "04",
    color: RUST,
    title: "Diseño junto a desarrollo",
    text: "Si no se puede construir ni mantener, no está terminado. En el Design System acordamos con desarrollo qué hace que un componente esté listo para producción.",
  },
];

export default function HowIThink() {
  return (
    <section id="como-pienso" className="bg-paperSoft py-24 md:py-32 border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Reveal>
          <p className="eyebrow text-rust mb-4">cómo pienso</p>
          <h2 className="font-serif font-medium text-2xl md:text-3xl text-ink max-w-lg mb-12">
            Cuatro principios que guían mi trabajo.
          </h2>
        </Reveal>

        <RevealGroup className="grid sm:grid-cols-2 gap-4">
          {steps.map((s) => (
            <Reveal key={s.n} className="h-full">
              <div
                className="group rounded-2xl border p-6 h-full transition-[transform,box-shadow,border-color] duration-slow ease-out-expo hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(34,29,24,0.35)]"
                style={{
                  borderColor: `${s.color}40`,
                  background: "#FFFFFF",
                }}
              >
                <span
                  className="inline-block font-serif font-semibold text-4xl transition-transform duration-slow ease-out-expo origin-bottom-left group-hover:scale-110"
                  style={{ color: s.color }}
                >
                  {s.n}
                </span>
                <h3 className="font-serif font-medium text-xl text-ink mt-3 mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
