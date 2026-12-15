import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import {
  StepFlow,
  Archetypes,
  Methods,
  Findings,
  KpiBoard,
  Learnings,
  More,
} from "@/components/CaseKit";

export const metadata = pageMetadata({
  title: "Reducir el funnel de contratación CSI — Charly Gourves",
  description:
    "De 10 a 8 pasos en el funnel de contratación de un seguro de salud: analítica, entrevistas y un generador propio de usuarios sintéticos hecho con Claude y Cursor. −12% de abandono.",
  path: "/casos/funnel-csi",
  image: "/images/museo/csi-landing.jpg",
});

// Cómo funciona el generador: de los arquetipos del producto a usuarios
// sintéticos, y de ahí a entrevistas moderadas con personas reales.
const SYNTH_FLOW = [
  {
    n: "01",
    t: "Arquetipos del producto",
    d: "Los perfiles de usuario que ya tiene el producto, con sus rangos de edad.",
  },
  {
    n: "02",
    t: "Generador propio",
    d: "Un programa que hice con Claude y Cursor: convierte cada arquetipo en usuarios sintéticos distintos.",
    tool: "Claude + Cursor",
  },
  {
    n: "03",
    t: "10 usuarios sintéticos",
    d: "Personas que ven el producto por primera vez, para comparar variantes rápido.",
    users: true,
  },
  {
    n: "04",
    t: "Entrevistas moderadas",
    d: "Personas reales que confirman o corrigen lo que encontré.",
  },
];

// colores por arquetipo en la mini grilla de usuarios (3 arquetipos)
const ARCHETYPE_TONES = ["bg-mint", "bg-signal", "bg-amber"];
const USER_ARCHETYPES = [0, 0, 0, 0, 1, 1, 1, 2, 2, 2];

function SynthFlow() {
  return (
    <div className="not-prose rounded-2xl border border-line bg-paperSoft p-3 sm:p-5">
      <ol className="space-y-2">
        {SYNTH_FLOW.map((s, i) => {
          const dark = Boolean(s.tool);
          return (
            <li key={s.n} className="relative">
              {/* conector entre pasos */}
              {i < SYNTH_FLOW.length - 1 && (
                <span aria-hidden="true" className="absolute left-[38px] sm:left-[42px] top-full h-2 w-px bg-mutedLight/50" />
              )}
              <div
                className={`grid grid-cols-[auto_1fr] sm:grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-3 rounded-xl p-4 sm:px-5 ${
                  dark ? "bg-ink" : "border border-line bg-surface"
                }`}
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full font-sans tabular-nums text-xs ${
                    dark ? "bg-[#5FE3D0] text-ink" : "border border-line bg-paper text-rust"
                  }`}
                >
                  {s.n}
                </span>
                <div>
                  <p className={`font-serif font-medium text-base ${dark ? "text-paper" : "text-ink"}`}>{s.t}</p>
                  <p className={`text-sm mt-1 leading-relaxed ${dark ? "text-[#D9D0C1]" : "text-muted"}`}>{s.d}</p>
                </div>
                {s.tool && (
                  <p className="col-start-2 sm:col-start-3 justify-self-start rounded-full border border-[#5FE3D0]/50 px-3 py-1 font-sans tabular-nums text-[11px] text-[#5FE3D0] whitespace-nowrap">
                    {s.tool}
                  </p>
                )}
                {s.users && (
                  <div className="col-start-2 sm:col-start-3 justify-self-start w-max grid grid-cols-5 gap-1.5" aria-hidden="true">
                    {USER_ARCHETYPES.map((a, k) => (
                      <span key={k} className={`h-4 w-4 rounded-full ${ARCHETYPE_TONES[a]}`} />
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 px-1 font-sans tabular-nums text-[11px] leading-relaxed text-mutedLight">
        Cada color es un arquetipo: el generador crea varios usuarios distintos por cada uno.
      </p>
    </div>
  );
}

// Flujo real según Charles (2026-12-15). "Datos de reembolso" es la cuenta
// bancaria donde llega el reembolso: se sacó de la contratación.
// Confirmado: se fusionaron datos personales y de contacto (10 → 8).
const FLOW_BEFORE = [
  { t: "Datos personales" },
  { t: "Datos de contacto" },
  { t: "Dirección" },
  { t: "Datos de reembolso", tone: "drop", note: "Aquí se caía la gente" },
  { t: "Revisar contrato" },
  { t: "Firma electrónica" },
  { t: "Resumen de lo que se firma" },
  { t: "Cuenta bancaria" },
  { t: "Resumen de pago" },
  { t: "Pagar" },
];
const FLOW_AFTER = [
  { t: "Datos personales y de contacto", tone: "merged", note: "Dos pantallas en una" },
  { t: "Dirección" },
  { t: "Datos de reembolso", tone: "removed", note: "Se piden recién al reembolsar" },
  { t: "Revisar contrato" },
  { t: "Firma electrónica" },
  { t: "Resumen de lo que se firma" },
  { t: "Cuenta bancaria" },
  { t: "Resumen de pago" },
  { t: "Pagar" },
];

export default function FunnelCase() {
  return (
    <CaseLayout slug="funnel-csi">
      <CaseHeader
        eyebrow="caso 03 · funnel csi"
        title="De 10 a 8 pasos: menos fricción, más contratación"
        tldr="Rediseñé el flujo de contratación del Seguro Complementario de Salud (CSI) con analítica de abandono, ~15 entrevistas y un generador propio de usuarios sintéticos hecho con Claude y Cursor."
        stats={[
          { n: "10 → 8", l: "pasos en el flujo de contratación" },
          { n: "−12%", l: "tasa de abandono (primer mes)" },
          { n: "+2%", l: "contratación (relativo, primer mes)" },
        ]}
        summary={[
          { k: "Problema", t: "La gente no pasaba del paso de datos de reembolso: llegaba ahí después de ingresar muchos datos." },
          { k: "Lo que hice", t: "Analítica, ~15 entrevistas y usuarios sintéticos para comparar variantes. Saqué del flujo lo que no hacía falta para contratar." },
          { k: "Resultado", t: "Un flujo más liviano: −12% de abandono y +2% de contratación en el primer mes." },
        ]}
        meta="Rol: Product Designer, de discovery a implementación · Equipo: desarrolladores, PO, agilistas, leads y stakeholders de negocio · Herramientas: GA4, Pendo, Hotjar, Figma, y Claude + Cursor para el generador de usuarios sintéticos"
      />

      <CaseSection
        wide
        tag="problema"
        title="El flujo se cortaba en el paso de reembolso"
        lead="Cada paso pedía un tipo de dato distinto. Cuando la persona llegaba a los datos de reembolso, ya había ingresado demasiado."
      >
        <StepFlow
          label="Flujo original"
          steps={FLOW_BEFORE}
          legend={[{ tone: "drop", t: "Paso donde se concentraba el abandono" }]}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="research"
        title="Datos para ver dónde, personas para entender por qué"
        lead="Antes de diseñar, sesiones con negocio para saber qué se podía cambiar en una contratación de seguros y qué no."
      >
        <Methods
          items={[
            { icon: "list", k: "Cuantitativo", q: "¿Dónde abandonan?", d: "Embudo por paso, mapas de calor y grabaciones de sesión.", tools: ["GA4", "Pendo", "Hotjar"] },
            { icon: "chat", k: "Cualitativo", q: "¿Por qué abandonan?", d: "~15 entrevistas: qué pasos daban confianza y cuáles sentían necesarios.", tools: ["~15 entrevistas"] },
            { icon: "flow", k: "Usuarios sintéticos", q: "¿Qué variante funciona mejor?", d: "10 usuarios generados desde los arquetipos para comparar el flujo original con las versiones cortas.", tools: ["Claude", "Cursor"] },
          ]}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="hallazgos"
        title="Pedíamos un dato de reembolso en medio de una contratación"
      >
        <Findings
          items={[
            { icon: "exit", t: "La gente no pasaba del paso de datos de reembolso.", src: "analítica del embudo" },
            { icon: "list", t: "Al llegar ahí, ya había ingresado muchos datos distintos en cada paso.", src: "analítica y entrevistas" },
            { icon: "coin", t: "El dato de reembolso no sirve para contratar: solo hace falta cuando la persona reembolsa.", src: "entrevistas y sesiones con negocio" },
          ]}
          hypothesis={{
            si: "pedimos solo lo necesario para contratar y dejamos los datos de reembolso para el momento de reembolsar,",
            entonces: "el flujo se aliviana y menos personas abandonan.",
            medida: "tasa de abandono y de contratación, mismo período antes y después",
          }}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="ia · usuarios sintéticos"
        title="Un generador de usuarios sintéticos creado por mí"
        lead="Programé con Claude y Cursor un generador que crea usuarios sintéticos desde los arquetipos del producto y sus rangos de edad. Así descarté ideas débiles antes de diseñarlas en alta fidelidad."
      >
        <Archetypes
          items={[
            { t: "La madre", tag: "Ya existía" },
            { t: "El héroe", tag: "Lo creé", age: "25 a 35 años", d: "Familia joven." },
            { t: "El sabio", tag: "Lo creé", age: "45 años o más", d: "Personas con rentas vitalicias." },
          ]}
          note="Arquetipos usados para generar los usuarios sintéticos de este flujo."
        />
        <SynthFlow />
        <More label="Cómo uso los usuarios sintéticos hoy">
          <p>
            Entrevistar toma tiempo, y conseguir personas que no conozcan el producto toma todavía más.
            Los usuarios sintéticos me dan una primera lectura rápida: comparé el flujo original con las
            versiones más cortas, como si fueran personas que ven el producto por primera vez.
          </p>
          <p>
            Hoy lo complemento con entrevistas moderadas: los usuarios sintéticos me ayudan a llegar con
            mejores preguntas, y las personas reales confirman o corrigen lo que encontré.
          </p>
        </More>
      </CaseSection>

      <CaseSection
        wide
        tag="decisión"
        title="Pedir cada dato en el momento en que hace falta"
        lead="Dos leyes de UX como criterio, no como excusa."
      >
        <ul className="not-prose grid gap-4 md:grid-cols-2">
          {[
            { k: "Ley de Hick", t: "Más pasos y opciones, más esfuerzo para decidir.", d: "Cada paso que no aporta a la decisión de contratar es candidato a salir del flujo." },
            { k: "Ley de Miller", t: "Retenemos poca información a la vez.", d: "Pedir muchos tipos de datos seguidos satura antes de llegar al final." },
          ].map((l) => (
            <li key={l.k} className="rounded-2xl border border-line bg-surface p-5 md:p-6">
              <p className="font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] text-signalInk">{l.k}</p>
              <p className="mt-3 font-serif text-xl leading-snug text-ink">{l.t}</p>
              <p className="mt-2 text-sm text-muted leading-snug">{l.d}</p>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl border border-line bg-paperSoft/60 p-4 sm:p-6 space-y-8">
          <StepFlow label="Antes" steps={FLOW_BEFORE} />
          <StepFlow
            label="Después"
            steps={FLOW_AFTER}
            legend={[
              { tone: "removed", t: "Sale del flujo de contratación" },
              { tone: "merged", t: "Pantallas fusionadas" },
            ]}
          />
        </div>
        <p className="font-sans tabular-nums text-xs text-mutedLight">
          Hallazgos y decisiones quedaron documentados en Confluence y Airtable, para que cualquier célula entienda por qué el flujo quedó así.
        </p>
      </CaseSection>

      <CaseSection
        wide
        tag="impacto"
        title="Medido un mes después de implementado"
        lead="Comparando el mismo período del embudo antes y después del cambio."
      >
        <KpiBoard
          items={[
            { n: "−12%", l: "tasa de abandono" },
            { n: "+2%", l: "contratación (relativo)" },
            { n: "10 → 8", l: "pasos en el flujo" },
            { n: "~15", l: "personas entrevistadas" },
            { n: "10", l: "usuarios sintéticos para comparar variantes" },
          ]}
        />
      </CaseSection>

      <CaseSection wide tag="aprendizajes" title="Lo que me llevo">
        <Learnings
          items={[
            {
              t: "Priorizar por dónde ocurre la caída real.",
              d: "El orden original tenía sentido desde la lógica interna del proceso. La analítica real del embudo mostró dónde valía la pena simplificar primero.",
            },
            {
              t: "Los usuarios sintéticos aceleran, no reemplazan.",
              d: "Son muy buenos para encontrar fricción obvia y comparar variantes rápido, y débiles para predecir emociones o confianza. Por eso los complemento con entrevistas moderadas.",
            },
          ]}
        />
      </CaseSection>
    </CaseLayout>
  );
}
