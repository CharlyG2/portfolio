import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import Screenshot from "@/components/Screenshot";
import {
  BeforeAfter,
  Benchmark,
  Findings,
  Rounds,
  KpiBoard,
  TallShot,
} from "@/components/CaseKit";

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
        tldr="Rediseñé la landing de seguros de viaje de BICE VIDA para que la persona compare Viajero Protegido y Viajero Frecuente lado a lado, desde una sola cotización."
        stats={[
          { n: "2", l: "productos unificados en una sola landing" },
          { n: "+16%", l: "de visitas a la landing" },
          { n: "+2%", l: "en contratación (relativo, corto plazo)" },
        ]}
        summary={[
          { k: "Problema", t: "Dos productos en landings separadas: había que saber cuál necesitabas antes de cotizar." },
          { k: "Lo que hice", t: "Benchmark de 7 competidores, analítica de uso y una landing que cotiza ambos productos y los compara." },
          { k: "Resultado", t: "Tras 3 rondas de A/B: +16% de visitas y +2% de contratación." },
        ]}
        meta="Rol: Product Designer · Equipo: desarrolladores, PO, agilistas y leads · Trabajo por sprints según el roadmap del PO"
      />

      <CaseSection
        wide
        tag="problema"
        title="Obligar a elegir antes de entender"
        lead="Las dos coberturas funcionan distinto, pero para la persona responden la misma pregunta: ¿cómo aseguro mi próximo viaje?"
      >
        <BeforeAfter
          before={{
            label: "dos landings, dos decisiones",
            items: [
              { icon: "globe", t: "Viajero Protegido", d: "Cubre un viaje puntual, con fechas exactas." },
              { icon: "map", t: "Viajero Frecuente", d: "Cubre todo el año, sin importar cuántas veces viajes." },
              { icon: "exit", t: "Elegir sin saber", d: "La decisión depende de cuánto viajas al año, algo que muchos no tienen claro." },
            ],
          }}
          after={{
            label: "cotizar una vez, comparar",
            items: [
              { icon: "coin", t: "Un solo cotizador", d: "La persona ingresa su viaje una vez." },
              { icon: "scale", t: "Los dos productos lado a lado", d: "Misma estructura de tarjeta: la diferencia se entiende comparando." },
            ],
          }}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="research"
        title="Benchmark y datos de uso antes de proponer"
        lead="Revisé cómo cada competidor explicaba su producto y guiaba a la persona hasta elegir un plan, y en Pendo y Hotjar cómo se usaban nuestras landings."
      >
        <Benchmark
          competitors={["Zurich", "BCI Seguros", "Viajes Falabella", "Viaje Protegido Líder BCI", "Assist Card Chile", "AXA", "Pax"]}
          criteria={[
            { icon: "coin", t: "Precio visible", d: "¿Se ve cuánto cuesta antes de dejar datos?" },
            { icon: "flow", t: "Funnel", d: "Cuántos pasos hasta contratar." },
            { icon: "shield", t: "Coberturas", d: "Cómo se explican y se comparan." },
            { icon: "check", t: "Cotizador", d: "Dónde está y qué pide." },
            { icon: "list", t: "Estructura de los planes", d: "Cómo se ordena la información de cada plan." },
          ]}
          extra={{ label: "Uso de nuestras landings:", chips: ["Pendo", "Hotjar"] }}
        />
        <Findings
          items={[
            { icon: "exit", t: "La persona tenía que elegir entre un seguro por viaje y uno anual sin saber cuál necesitaba.", src: "Pendo, Hotjar" },
            { icon: "list", t: "Repetir los patrones del mercado no resolvía esa duda real.", src: "benchmark" },
            { icon: "scale", t: "Saturar la pantalla con información no ayudaba a decidir.", src: "benchmark y datos de uso" },
          ]}
          hypothesis={{
            si: "la persona cotiza una sola vez y ve los dos productos lado a lado,",
            entonces: "no necesita saber de antemano cuál buscar, y más gente llega a contratar.",
            medida: "visitas a la landing y tasa de contratación",
          }}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="decisión"
        title="Comparar antes de elegir"
        lead="La landing cotiza ambos productos en paralelo. Después, el comparador filtra por precio, compañía de asistencia y montos de cobertura, con los componentes del Design System."
      >
        <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr] items-start">
          <TallShot
            src="/images/viaje-landing-unificada.png"
            alt="Landing unificada de seguro de viaje mostrando Viajero Protegido y Viajero Frecuente lado a lado"
            caption="Landing unificada: un solo cotizador y comparación directa"
            width={900}
            height={2200}
            maxH={640}
          />
          <Screenshot
            src="/images/viaje-comparador.jpg"
            alt="Comparador de planes de seguro de viaje con filtros por precio y cobertura"
            caption="Comparador de planes: filtros y cards del sistema"
          />
        </div>
      </CaseSection>

      <CaseSection
        wide
        tag="impacto"
        title="Tres rondas de A/B hasta llegar al resultado"
        lead="Cada ronda partió de lo que mostraban Pendo, Hotjar y las pruebas con usuarios."
      >
        <Rounds
          items={[
            { t: "Planes y jerarquía", d: "Probamos distintos planes y cómo se jerarquizaban en la landing." },
            { t: "Posición del cotizador", d: "Cambiamos el cotizador de lugar dentro de la página." },
            { t: "Cotizador o botón", d: "Quitamos el cotizador y pusimos un llamado a la acción que llevaba a cotizar." },
          ]}
          result={{ k: "Versión final", t: "La landing que ves arriba.", d: "Las personas comparan y eligen sin ayuda adicional." }}
        />
        <KpiBoard
          items={[
            { n: "+16%", l: "visitas a la landing" },
            { n: "+2%", l: "contratación (relativo, corto plazo)" },
            { n: "3", l: "rondas de A/B" },
            { n: "7", l: "competidores en el benchmark" },
            { n: "2 → 1", l: "landings unificadas" },
          ]}
        />
      </CaseSection>
    </CaseLayout>
  );
}
