import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import HowIBuiltThis from "@/components/HowIBuiltThis";

export const metadata = pageMetadata({
  title: "Este portafolio: proceso y sistema — Charly Gourves",
  description:
    "Cómo diseñé y construí este portafolio en forma de museo 3D: decisiones, sistema visual y lo que aprendí en el proceso.",
  path: "/casos/este-portafolio",
});

export default function PortfolioCase() {
  return (
    <CaseLayout slug="este-portafolio">
      <CaseHeader
        eyebrow="bonus · este portafolio"
        title="Este mismo portafolio, como caso de estudio"
        tldr="Dirigí cada decisión de diseño (paleta, tipografía, estructura, copy e interacciones) e iteré con Claude para implementar el código, con Cursor para probarlo en local y GitHub Desktop + Vercel para publicarlo."
        stats={[
          { n: "5", l: "secciones rediseñadas por feedback real" },
          { n: "3", l: "herramientas en el flujo: Claude, Cursor, GitHub Desktop" },
          { n: "2", l: "tipografías en todo el sitio, dentro de un sistema de diseño propio" },
        ]}
      />

      <CaseSection tag="contexto" title="Un PDF no alcanza para mostrar cómo trabajo">
        <p>
          Un CV no muestra cómo pienso ni cómo reacciono cuando algo no
          funciona. Por eso construí el portafolio dirigiendo cada decisión
          de diseño y usando IA para la implementación: un flujo que, de
          paso, muestra cómo trabajo hoy.
        </p>
      </CaseSection>

      <CaseSection tag="proceso" title="Iterar de verdad, no aceptar la primera versión">
        <p>
          La portada pasó por más de ocho versiones: texto a dos columnas,
          collage de capturas, fondo oscuro con manchas de color, un hero
          tipográfico con paralaje. Ninguna mostraba el trabajo como yo
          quería, así que el sitio terminó convirtiéndose en un museo 3D
          que se recorre: cada caso de estudio es una obra, con su ficha y
          su resultado. Para quien prefiere leer rápido, el mismo contenido
          vive en la versión rápida.
        </p>
        <p>
          Varias direcciones se descartaron por completo cuando dejaron de
          funcionar, incluido un momento en el que prioricé los efectos por
          sobre la claridad y tuve que revertir a una versión más simple antes
          de seguir. Ese tipo de decisión también es parte del criterio de
          producto: saber cuándo un camino no está funcionando y cortar a
          tiempo.
        </p>
      </CaseSection>

      <CaseSection tag="cómo lo hice" title="Diseñar y dirigir la implementación con IA">
        <p>
          No vengo del desarrollo, pero tenía claro cómo quería que se
          sintiera la experiencia. En vez de aprender React desde cero, dirigí cada
          decisión de diseño y usé Claude para escribir el código,
          revisando cada resultado. Así fue el flujo, paso a paso:
        </p>
        <HowIBuiltThis />
      </CaseSection>

      <CaseSection tag="sistema" title="Un Design System pequeño, pero real">
        <p>
          El sitio tiene su propio sistema de tokens: una paleta de color
          por caso de estudio (cada proyecto tiene su propia identidad
          visual), tipografía y componentes reutilizables. La tipografía se
          resuelve con solo dos familias, como en un producto real: Fraunces
          para títulos, cifras y la identidad del museo, e Inter para todo lo
          demás (lectura, interfaz, etiquetas y datos con cifras tabulares).
          La jerarquía sale del peso, el tamaño y el espaciado, no de sumar
          fuentes, lo que hace el sistema más consistente y más liviano de
          cargar. Es el mismo principio con el que he trabajado los Design
          Systems a lo largo de mi trayectoria, aplicado ahora a un proyecto
          propio.
        </p>
      </CaseSection>

      <div id="medicion" className="scroll-mt-20">
        <CaseSection tag="medición" title="Si lo diseño, lo mido: también mi portafolio">
          <p>
            El sitio está medido como cualquier producto: Google Analytics 4 y
            Vercel Web Analytics registran visitas, países, tiempo de atención y
            qué casos se leen más. Además mido eventos propios, que son el
            funnel real del portafolio: qué obras del museo se abren, cuántas
            veces se descarga el CV y cuándo alguien me contacta por correo,
            WhatsApp o LinkedIn.
          </p>
          <p>
            Las cifras de la portada salen en vivo de GA4 y se actualizan cada
            hora. Mientras el tráfico es bajo no muestro el conteo de visitas,
            sino la calidad de la atención (tiempo por visita y países), que es
            lo que de verdad dice si el contenido funciona.
          </p>
        </CaseSection>
      </div>

      <CaseSection tag="aprendizajes" title="Dirigir bien también es una habilidad de producto">
        <p>
          Construir este sitio confirmó algo que ya sabía gracias a la
          experiencia que he ido ganando durante años: la calidad de un producto no depende de quién
          escribe cada línea de código, depende de quién toma las
          decisiones correctas y sabe cuándo pedir un cambio. Ese fue mi
          trabajo aquí y es, en el fondo, el mismo trabajo que hago todos
          los días como Product Designer.
        </p>
      </CaseSection>
    </CaseLayout>
  );
}
