import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import TextfieldDemo from "@/components/TextfieldDemo";
import Screenshot from "@/components/Screenshot";
import SystemGraph from "@/components/SystemGraph";
import {
  Hypothesis,
  Steps,
  KpiBoard,
  PairBars,
  TallShot,
  Learnings,
  More,
} from "@/components/CaseKit";

export const metadata = pageMetadata({
  title: "El Design System de BICE VIDA — Charly Gourves",
  description:
    "El primer Design System de BICE VIDA y Vida Security: tokens primitivos y semánticos, componentes documentados para personas y para IA (Figma MCP) y reglas de gobernanza. Hoy lo consumen 10 células de producto en app y web.",
  path: "/casos/design-system",
});

// Ilustración: el mismo botón resuelto distinto por cada célula, antes del
// sistema. Variaciones genéricas, no capturas reales.
const DRIFT = [
  { l: "Producto A", cls: "rounded-md bg-[#2F45D0] px-4 py-2 text-sm" },
  { l: "Producto B", cls: "rounded-full bg-[#3D5AFE] px-6 py-2.5 text-[15px] font-semibold" },
  { l: "Producto C", cls: "rounded-none bg-[#22308F] px-3 py-1.5 text-xs uppercase tracking-wide" },
];

function Drift() {
  return (
    <div className="not-prose grid gap-4 md:grid-cols-[1.4fr_1fr]">
      <div className="rounded-2xl border border-line bg-paperSoft/60 p-5 md:p-7">
        <p className="font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] text-roseInk">Antes · cada célula con su botón</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {DRIFT.map((d) => (
            <li key={d.l} className="flex flex-col items-center gap-3 rounded-xl border border-line bg-surface p-4">
              <span className={`text-white ${d.cls}`}>Cotizar</span>
              <span className="font-sans tabular-nums text-[11px] text-muted">{d.l}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted leading-snug">
          Sin reglas de estados, sin acuerdos de accesibilidad y sin documentación: cada vez que un componente pasaba a otro producto, alguien lo rehacía.
        </p>
      </div>
      <div className="rounded-2xl bg-ink p-5 md:p-7 text-paper flex flex-col">
        <p className="font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] text-[#5FE3D0]">Después · un componente, un nombre</p>
        <div className="my-auto py-6 flex flex-col items-center gap-3">
          <span className="rounded-lg bg-[#5FE3D0] px-5 py-2.5 text-[15px] font-semibold text-ink">Cotizar</span>
          <code className="font-sans tabular-nums text-[11px] text-[#D9D0C1]">button/primary · color-bg-action-primary-default</code>
        </div>
        <p className="text-sm leading-snug text-[#D9D0C1]">Definido una vez, con estados, accesibilidad y reglas de uso. Lo consumen las 10 células.</p>
      </div>
    </div>
  );
}

// Cadena de tokens: primitivo → semántico → componente, y dos marcas.
function TokenChain() {
  const Node = ({ k, t, sw, dark }) => (
    <div className={`rounded-xl p-4 ${dark ? "bg-ink text-paper" : "border border-line bg-surface"}`}>
      <p className={`font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] ${dark ? "text-[#5FE3D0]" : "text-signalInk"}`}>{k}</p>
      <div className="mt-2 flex items-center gap-2.5">
        {sw && <span aria-hidden="true" className="h-6 w-6 shrink-0 rounded-md border border-black/10" style={{ background: sw }} />}
        <code className={`font-sans tabular-nums text-[13px] break-all ${dark ? "text-paper" : "text-ink"}`}>{t}</code>
      </div>
    </div>
  );
  const Arrow = () => <span aria-hidden="true" className="self-center justify-self-center text-mutedLight rotate-90 lg:rotate-0">→</span>;
  return (
    <figure className="not-prose rounded-2xl border border-line bg-paperSoft/60 dot-grid p-4 sm:p-6 md:p-8">
      <div className="grid gap-3 lg:grid-cols-[1fr_auto_1.3fr_auto_1fr] lg:items-center">
        <div className="space-y-3">
          <Node k="Primitivo · BICE VIDA" t="blue-500" sw="#3D5AFE" />
          <Node k="Primitivo · Vida Security" t="otro valor de paleta" sw="#0EA5A0" />
        </div>
        <Arrow />
        <Node k="Semántico · compartido" t="color-bg-action-primary-default" />
        <Arrow />
        <Node dark k="Componente" t="Botón primario" />
      </div>
      <figcaption className="mt-4 font-sans tabular-nums text-xs text-mutedLight">
        Las dos marcas comparten componentes y tokens semánticos; solo cambia a qué primitivo apunta cada una. Colores ilustrativos.
      </figcaption>
    </figure>
  );
}

const TOKEN_GROUPS = [
  { n: 43, l: "background" },
  { n: 36, l: "text" },
  { n: 26, l: "icon" },
  { n: 8, l: "border" },
];

function TokenBars() {
  return (
    <figure className="not-prose rounded-2xl border border-line bg-surface p-5 md:p-7">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] text-signalInk">113 tokens de color semánticos</p>
        <p className="font-sans tabular-nums text-xs text-muted">canvas · surface · action · feedback · decorative</p>
      </div>
      <div className="mt-4 flex h-10 overflow-hidden rounded-lg" aria-hidden="true">
        {TOKEN_GROUPS.map((g, i) => (
          <span key={g.l} className={["bg-signal", "bg-mint", "bg-amber", "bg-rust"][i]} style={{ width: `${(g.n / 113) * 100}%` }} />
        ))}
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {TOKEN_GROUPS.map((g, i) => (
          <div key={g.l} className="flex items-center gap-2.5">
            <span aria-hidden="true" className={`h-3 w-3 rounded-sm ${["bg-signal", "bg-mint", "bg-amber", "bg-rust"][i]}`} />
            <dt className="text-sm text-muted">{g.l}</dt>
            <dd className="font-serif text-lg font-semibold tabular-nums text-ink">{g.n}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-4 font-sans tabular-nums text-xs text-mutedLight">
        Cada token de acción tiene sus estados (default, hover, pressed, disabled). Los de texto e iconos incluyen los pares &ldquo;on&rdquo;: el contraste AA/AAA queda resuelto en el sistema.
      </figcaption>
    </figure>
  );
}

function Checklist({ k, items, dark }) {
  return (
    <div className={`rounded-2xl p-5 md:p-6 ${dark ? "bg-ink text-paper" : "border border-line bg-surface"}`}>
      <p className={`font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] ${dark ? "text-[#5FE3D0]" : "text-signalInk"}`}>{k}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2.5 text-[15px] leading-snug">
            <span aria-hidden="true" className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] ${dark ? "bg-[#5FE3D0] text-ink" : "bg-paperSoft text-rust"}`}>✓</span>
            <span className={dark ? "text-paper" : "text-ink"}>{i}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DesignSystemCase() {
  return (
    <CaseLayout slug="design-system">
      <CaseHeader
        eyebrow="caso 01 · design system"
        title="Un solo lenguaje para 10 equipos: el primer Design System de BICE VIDA"
        tldr="Propuse la metodología, definí las reglas con desarrollo y construí el sistema desde la base: tokens, componentes primitivos y compuestos, en Figma y Storybook. Multimarca y listo para que lo lea una IA."
        stats={[
          { n: "10", l: "células de producto consumen el sistema" },
          { n: "~90%", l: "de lo que construyen se apoya en el DS" },
          { n: "2", l: "canales, app y web, con el mismo lenguaje" },
        ]}
        summary={[
          { k: "Problema", t: "Cada célula hacía sus propios componentes: el mismo botón se veía y se comportaba distinto según el producto." },
          { k: "Lo que hice", t: "Diseño atómico, reglas de entrada y salida con desarrollo, tokens en dos capas y documentación para personas e IA." },
          { k: "Resultado", t: "10 células trabajan con el sistema y el alcance de frontend de cada historia se redujo." },
        ]}
        meta="Rol: Product Designer, lideré el Design System hasta la llegada de un líder UI · Equipo: 10 células multidisciplinarias con desarrolladores, PO, agilistas y leads · Herramientas: Figma, Storybook, Figma MCP"
      />

      <CaseSection
        wide
        tag="problema"
        title="Varios productos, ningún idioma común"
        lead="Diseño y desarrollo no tenían un acuerdo sobre cuándo un componente está listo ni cuándo merece entrar al sistema."
      >
        <Drift />
        <div>
          <Hypothesis
            horizontal
            si="definimos cada componente una sola vez, con reglas de entrada y salida acordadas con desarrollo,"
            entonces="baja el alcance de frontend de cada historia y el usuario deja de ver el mismo botón comportándose distinto."
            medida="adopción por célula, componentes en producción y alcance de las historias"
          />
        </div>
      </CaseSection>

      <CaseSection
        wide
        tag="propuesta"
        title="Metodología atómica y gobernanza, propuestas desde cero"
        lead="Diseño atómico para escalar sin perder consistencia, y un modelo de trabajo con desarrollo: qué necesita un componente para entrar y para salir a producción."
      >
        <div className="not-prose rounded-2xl border border-line bg-paperSoft dot-grid p-6 md:p-8 flex justify-center">
          <SystemGraph />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Checklist
            k="DoR · listo para empezar"
            items={["Se usa en más de un producto", "Es escalable y fácil de mantener", "Tiene comportamiento responsive", "Fue testeado antes de implementarse"]}
          />
          <Checklist
            dark
            k="DoD · listo para producción"
            items={["Tipografía y color con accesibilidad AA/AAA", "Espaciados, anatomía y casos de uso definidos", "Creado como componente principal en Figma", "Revisado por UX/UI antes de entrar a la librería"]}
          />
        </div>
        <Steps
          cols={4}
          items={[
            { icon: "chat", t: "Alguien propone", d: "Cualquier célula puede proponer un componente nuevo." },
            { icon: "list", t: "Cumple el DoR", d: "Se usa en más de un producto y escala." },
            { icon: "check", t: "Aprobación", d: "Lo aprobaba yo, junto al equipo de UI." },
            { icon: "shield", t: "Entra a la librería", d: "Con el DoD cumplido, en Figma y Storybook." },
          ]}
        />
        <p className="font-sans tabular-nums text-xs text-mutedLight">Las reglas de gobernanza las escribimos en el equipo de UX, yo incluido.</p>
      </CaseSection>

      <CaseSection
        wide
        tag="fundamentos"
        title="Tokens en dos capas: el nombre dice para qué sirve"
        lead="Los primitivos son la paleta; los semánticos dicen para qué se usa cada color. Esa separación permite dos marcas en un mismo sistema."
      >
        <TokenChain />
        <TokenBars />
        <More label="Ver las tablas de tokens (background, text y border)">
          <Screenshot src="/images/ds/tokens-color-background.png" alt="Tabla de tokens de color de fondo: canvas, surface y action con sus estados" caption="Background: canvas, surface y action, cada uno con su valor de paleta y su uso" width={1440} height={2400} />
          <Screenshot src="/images/ds/tokens-color-text.png" alt="Tabla de tokens de color de texto: primary, secondary, tertiary, placeholder, disabled, brand y link" caption="Text: jerarquía de texto y estados de los links" width={1440} height={1180} />
          <Screenshot src="/images/ds/tokens-color-border.png" alt="Tabla de tokens de color de borde: default, disabled, selected, focus e inverse" caption="Border: incluye el anillo de foco para la navegación con teclado" width={1440} height={990} />
        </More>
      </CaseSection>

      <CaseSection
        wide
        tag="evidencia"
        title="Cada componente, documentado a fondo"
        lead="Anatomía, zona segura, tamaños, comportamiento por estado y qué no hacer. Prueba los estados del Textfield: reproduce las reglas reales del sistema."
      >
        <div className="max-w-2xl">
          <TextfieldDemo />
        </div>
        <div className="grid gap-4 md:grid-cols-3 items-start">
          <TallShot src="/images/ds/file-uploader-estados.png" alt="Variantes del File uploader: default, un archivo subiendo, error y múltiples archivos" caption="File uploader: componente base y sus variantes" width={960} height={1580} maxH={420} />
          <TallShot src="/images/ds/file-uploader-anatomia.png" alt="Anatomía numerada del componente file: icono, título, descripción, barra de progreso, botón y borde" caption="Anatomía numerada, incluidos los estados de error" width={1531} height={1000} maxH={420} />
          <TallShot src="/images/ds/file-uploader-uso.png" alt="Uso correcto e incorrecto del ancho del File uploader en mobile" caption="Uso correcto e incorrecto, para que cada célula lo aplique igual" width={1240} height={1080} maxH={420} />
        </div>
      </CaseSection>

      <CaseSection
        wide
        tag="listo para IA"
        title="Documentado para personas y para una IA"
        lead="Las dos necesitan saber qué es un componente, para qué sirve y cuándo no usarlo."
      >
        <ul className="not-prose grid gap-4 md:grid-cols-3">
          {[
            { k: "nombres", t: "Nombres que explican el uso, no el color.", d: "Tokens semánticos y componentes legibles para cualquiera." },
            { k: "reglas", t: "Cuándo usar y cuándo no.", d: "Anatomía y estados escritos en cada componente." },
            { k: "figma mcp", t: "Conectado a herramientas de IA.", d: "Con Figma MCP, la IA lee componentes y tokens desde el archivo." },
          ].map((c, i) => (
            <li key={c.k} className={`rounded-2xl p-5 md:p-6 ${i === 2 ? "bg-ink text-paper" : "border border-line bg-surface"}`}>
              <p className={`font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] ${i === 2 ? "text-[#5FE3D0]" : "text-signalInk"}`}>{c.k}</p>
              <p className={`mt-3 font-serif text-lg leading-snug ${i === 2 ? "text-paper" : "text-ink"}`}>{c.t}</p>
              <p className={`mt-1.5 text-sm leading-snug ${i === 2 ? "text-[#D9D0C1]" : "text-muted"}`}>{c.d}</p>
            </li>
          ))}
        </ul>
        <p className="font-sans tabular-nums text-xs text-mutedLight">En la etapa final trabajamos en alinear los nombres de Figma con los de código, para encontrar el mismo componente con el mismo nombre en los dos lados.</p>
      </CaseSection>

      <CaseSection
        wide
        tag="en producto"
        title="El mismo sistema, dos productos distintos"
        lead="Salud y viaje tienen lógicas de negocio distintas y comparten botones, cards y tipografía sin que el usuario note la diferencia entre equipos."
      >
        <div className="grid gap-4 md:grid-cols-2 items-start">
          <TallShot src="/images/csi-landing.png" alt="Landing del Seguro Complementario de Salud con comparador de 4 planes" caption="Seguro de salud: comparador de planes con los componentes del sistema" width={1200} height={2400} />
          <TallShot src="/images/viaje-landing-unificada.png" alt="Landing de seguro de viaje unificando Viajero Protegido y Viajero Frecuente" caption="Seguro de viaje: mismos átomos, distinto producto" width={900} height={2200} />
        </div>
      </CaseSection>

      <CaseSection
        wide
        tag="adopción"
        title="De la librería a producción real"
        lead="Se mide por separado en app y web: la adopción real es lo que llega a Storybook, no lo que existe en Figma."
      >
        <KpiBoard
          items={[
            { n: "10", l: "células de producto trabajan con el sistema" },
            { n: "~90%", l: "de lo que construyen se apoya en él" },
            { n: "2", l: "marcas en un sistema: BICE VIDA y Vida Security" },
            { n: "113", l: "tokens de color semánticos" },
            { n: "AA/AAA", l: "contraste y foco resueltos en el sistema" },
          ]}
        />
        <PairBars
          title="Componentes por plataforma"
          keys={[
            { k: "d", l: "Diseñados", short: "diseñados" },
            { k: "p", l: "En producción", short: "en prod." },
          ]}
          rows={[
            { l: "Web · 14 fundamentos", d: 72, p: 58 },
            { l: "App · 8 fundamentos", d: 46, p: 31 },
          ]}
          note="La brecha entre lo diseñado y lo publicado es señal de un sistema vivo: se siguen publicando componentes."
        />
      </CaseSection>

      <CaseSection wide tag="aprendizajes" title="Lo que cambiaría si empezara de nuevo">
        <Learnings
          items={[
            { t: "Definir el DoR y el DoD con desarrollo desde el día uno.", d: "Hacerlo con componentes ya construidos generó retrabajo temprano." },
            { t: "Medir adopción, no cantidad.", d: "Lo que importa es cuántos componentes llegan a Storybook y se usan en producto, no cuántos hay en Figma. Por eso separamos ambas métricas." },
          ]}
        />
      </CaseSection>
    </CaseLayout>
  );
}
