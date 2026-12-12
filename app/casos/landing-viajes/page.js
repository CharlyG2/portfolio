import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import Screenshot from "@/components/Screenshot";

export const metadata = pageMetadata({
  title: "Unificar dos seguros de viaje en una sola landing — Charly Gourves",
  description:
    "Dos seguros de viaje que competían entre sí, unificados en una landing con comparador: +16% de visitas y +2% de contratación.",
  path: "/casos/landing-viajes",
  image: "/images/museo/viaje-landing-unificada.jpg",
});

export default function ViajesCase() {
  return (
    <CaseLayout slug="landing-viajes">
      <CaseHeader
        eyebrow="caso 02 · landing viajes"
        title="Unificar dos seguros de viaje en una sola experiencia"
        tldr="BICE VIDA vendía Viajero Protegido (cobertura por viaje puntual) y Viajero Frecuente (cobertura anual) como productos separados. Rediseñé la landing para que el usuario compare ambos lado a lado desde una sola cotización, en vez de tener que saber de antemano qué producto buscar."
        stats={[
          { n: "2", l: "productos unificados en una sola landing" },
          { n: "+16%", l: "de visitas a la landing" },
          { n: "+2%", l: "en contratación (relativo, corto plazo)" },
        ]}
        meta="Rol: Product Designer · Equipo: desarrolladores, PO, agilistas y leads · Trabajo por sprints según el roadmap del PO"
      />

      <CaseSection tag="contexto" title="Dos productos, una misma necesidad">
        <p>
          Viajero Protegido cubre un viaje puntual con fechas exactas.
          Viajero Frecuente cubre todo el año, sin importar cuántas veces
          viajes. Son mecánicas de cobertura distintas, pero desde la mirada
          del usuario resuelven la misma pregunta: "¿cómo aseguro mi
          próximo viaje?"
        </p>
      </CaseSection>

      <CaseSection tag="problema" title="Obligar a elegir antes de entender">
        <p>
          Tener los dos productos en landings separadas exige que el usuario
          ya sepa cuál necesita antes de cotizar. Esa decisión en
          realidad depende de cuánto viaja al año, algo que muchas personas
          no tienen claro de entrada.
        </p>
      </CaseSection>

      <CaseSection tag="research" title="Benchmark, datos de uso y A/B tests antes de decidir">
        <p>
          Antes de diseñar hice un benchmark de la competencia: qué ofrecía cada
          seguro de viaje, cómo explicaba su propósito y cómo guiaba a la persona
          hasta elegir un plan. En paralelo revisé en Pendo y Hotjar cómo usaban
          las personas las landings.
        </p>
        <p>
          El hallazgo fue que la gente tenía que elegir entre un seguro por viaje y
          uno anual sin saber cuál necesitaba, porque esa decisión depende de
          cuánto viaja al año. De ahí salió la hipótesis: si la persona cotiza una
          sola vez y ve los dos productos lado a lado, no necesita saber de antemano
          cuál buscar, y más gente llega a contratar.
        </p>
        <p>
          Con eso descarté las alternativas que repetían patrones del mercado sin
          resolver la duda real, y las que saturaban la pantalla con información
          innecesaria para decidir.
        </p>
      </CaseSection>

      <CaseSection tag="decisión" title="Comparar antes de elegir">
        <p>
          La landing rediseñada cotiza ambos productos en paralelo y los
          muestra lado a lado con la misma estructura de tarjeta, para que la
          diferencia entre "para un viaje" y "para todo el año" se entienda
          por comparación directa, no por descripción.
        </p>
        <Screenshot
          src="/images/viaje-landing-unificada.png"
          alt="Landing unificada de seguro de viaje mostrando Viajero Protegido y Viajero Frecuente lado a lado"
          caption="Landing unificada: un solo cotizador y comparación directa entre ambos productos"
          width={900}
          height={2200}
        />
      </CaseSection>

      <CaseSection tag="detalle" title="El comparador de planes">
        <p>
          Una vez que el usuario cotiza, entra al comparador con filtros por
          precio, compañía de asistencia y montos de cobertura, con los
          mismos componentes de card y filtro del Design System.
        </p>
        <Screenshot
          src="/images/viaje-comparador.jpg"
          alt="Comparador de planes de seguro de viaje con filtros por precio y cobertura"
          caption="Comparador de planes: filtros y cards del sistema aplicados al flujo de viaje"
        />
      </CaseSection>

      <CaseSection tag="impacto" title="Varias rondas de A/B hasta llegar al resultado">
        <p>
          No lanzamos una versión y esperamos. Iteramos la landing con varios A/B
          tests, cada uno basado en lo que mostraban Pendo, Hotjar y las pruebas con
          usuarios, hasta llegar a +16% de visitas y +2% de contratación (relativo,
          corto plazo). El problema de usabilidad que se eliminó fue tener que
          elegir un producto antes de entenderlo: las personas comparaban y elegían
          sin ayuda adicional.
        </p>
      </CaseSection>
    </CaseLayout>
  );
}
