import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import HowIBuiltThis from "@/components/HowIBuiltThis";
import Screenshot from "@/components/Screenshot";
import { Rounds, Steps, Learnings } from "@/components/CaseKit";

export const metadata = pageMetadata({
  title: "Este portafolio: proceso y sistema — Charly Gourves",
  description:
    "Cómo diseñé y construí este portafolio en forma de museo 3D: decisiones, sistema visual y lo que aprendí en el proceso.",
  path: "/casos/este-portafolio",
});

function TypeSystem() {
  return (
    <div className="not-prose grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl bg-ink p-6 md:p-8 text-paper">
        <p className="font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] text-[#5FE3D0]">Fraunces · títulos y cifras</p>
        <p className="mt-4 font-serif text-6xl md:text-7xl font-semibold leading-none">Aa 90%</p>
        <p className="mt-4 text-sm text-[#D9D0C1]">Títulos, cifras y la identidad del museo.</p>
      </div>
      <div className="rounded-2xl border border-line bg-surface p-6 md:p-8">
        <p className="font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] text-signalInk">Inter · lectura e interfaz</p>
        <p className="mt-4 font-sans text-6xl md:text-7xl font-medium leading-none text-ink tracking-tight">Aa 123</p>
        <p className="mt-4 text-sm text-muted">Lectura, interfaz, etiquetas y datos con cifras tabulares.</p>
      </div>
      <p className="md:col-span-2 font-sans tabular-nums text-xs text-mutedLight">
        Solo dos familias: la jerarquía sale del peso, el tamaño y el espaciado, no de sumar fuentes. Más consistente y más liviano de cargar.
      </p>
    </div>
  );
}

export default function PortfolioCase() {
  return (
    <CaseLayout slug="este-portafolio">
      <CaseHeader
        eyebrow="bonus · este portafolio"
        title="Este mismo portafolio, como caso de estudio"
        tldr="Dirigí cada decisión de diseño (paleta, tipografía, estructura, copy e interacciones) e iteré con Claude para implementar el código, con Cursor para probarlo y GitHub Desktop + Vercel para publicarlo."
        stats={[
          { n: "5", l: "secciones rediseñadas por feedback real" },
          { n: "3", l: "herramientas en el flujo: Claude, Cursor, GitHub Desktop" },
          { n: "2", l: "tipografías en todo el sitio, dentro de un sistema de diseño propio" },
        ]}
        summary={[
          { k: "Problema", t: "Un CV no muestra cómo pienso ni cómo reacciono cuando algo no funciona." },
          { k: "Lo que hice", t: "Dirigí cada decisión de diseño y usé IA para implementar, revisando cada resultado." },
          { k: "Resultado", t: "Un museo 3D que se recorre, una versión rápida para leer y un sitio medido como producto." },
        ]}
      />

      <CaseSection
        wide
        tag="resultado"
        title="Un museo que se recorre, y una versión rápida para leer"
        lead="Cada caso de estudio es una obra con su ficha y su resultado. Para quien prefiere leer rápido, el mismo contenido vive en la versión rápida."
      >
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr] items-start">
          <Screenshot src="/images/portafolio/museo.jpg" alt="Portada del portafolio: un museo 3D con los casos de estudio como obras" caption="El museo: cada obra es un proyecto" width={1440} height={860} />
          <Screenshot src="/images/portafolio/version-rapida.jpg" alt="Versión rápida del portafolio, con el nombre y los títulos en tipografía grande" caption="La versión rápida, para leer sin recorrer" width={1440} height={860} />
        </div>
      </CaseSection>

      <CaseSection
        wide
        tag="proceso"
        title="Iterar de verdad, no aceptar la primera versión"
        lead="La portada pasó por más de ocho versiones. Estas son algunas de las que se descartaron."
      >
        <Rounds
          items={[
            { k: "Versión", t: "Texto a dos columnas" },
            { k: "Versión", t: "Collage de capturas" },
            { k: "Versión", t: "Hero tipográfico con paralaje" },
          ]}
          result={{ k: "Hoy", t: "Un museo 3D", d: "Ninguna versión anterior mostraba el trabajo como yo quería." }}
        />
        <p className="font-sans tabular-nums text-xs text-mutedLight">
          Hubo un momento en que prioricé los efectos por sobre la claridad y tuve que revertir antes de seguir. Saber cuándo cortar un camino también es criterio de producto.
        </p>
      </CaseSection>

      <CaseSection
        wide
        tag="cómo lo hice"
        title="Diseñar y dirigir la implementación con IA"
        lead="No vengo del desarrollo. En vez de aprender React desde cero, dirigí cada decisión y usé Claude para escribir el código, revisando cada resultado."
      >
        <HowIBuiltThis />
      </CaseSection>

      <CaseSection
        wide
        tag="sistema"
        title="Un Design System pequeño, pero real"
        lead="Tokens propios, una paleta por caso de estudio y componentes reutilizables, con el mismo principio con el que he trabajado los Design Systems a lo largo de mi trayectoria."
      >
        <TypeSystem />
      </CaseSection>

      <div id="medicion" className="scroll-mt-20">
        <CaseSection
          wide
          tag="medición"
          title="Si lo diseño, lo mido: también mi portafolio"
          lead="El sitio está medido como cualquier producto, con eventos propios que son el funnel real del portafolio."
        >
          <Steps
            cols={4}
            items={[
              { icon: "globe", t: "Visitas y atención", d: "GA4 y Vercel Web Analytics: países, tiempo y casos más leídos." },
              { icon: "map", t: "Obras abiertas", d: "Qué obras del museo se abren." },
              { icon: "list", t: "Descargas del CV", d: "Cuántas veces se descarga." },
              { icon: "chat", t: "Contacto", d: "Correo, WhatsApp o LinkedIn." },
            ]}
          />
          <p className="font-sans tabular-nums text-xs text-mutedLight">
            Las cifras de la portada salen en vivo de GA4 cada hora. Mientras el tráfico es bajo, muestro la calidad de la atención (tiempo por visita y países) en vez del conteo de visitas.
          </p>
        </CaseSection>
      </div>

      <CaseSection wide tag="aprendizajes" title="Dirigir bien también es una habilidad de producto">
        <Learnings
          items={[
            { t: "La calidad depende de quién decide.", d: "No de quién escribe cada línea de código, sino de quién toma las decisiones correctas y sabe cuándo pedir un cambio." },
            { t: "Es el mismo trabajo de todos los días.", d: "Dirigir, revisar y decidir: lo que hago como Product Designer, aplicado a un proyecto propio." },
          ]}
        />
      </CaseSection>
    </CaseLayout>
  );
}
