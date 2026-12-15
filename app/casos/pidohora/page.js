import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import MobileGallery from "@/components/MobileGallery";
import Screenshot from "@/components/Screenshot";
import { Findings, Steps } from "@/components/CaseKit";

export const metadata = pageMetadata({
  title: "PidoHora: proyecto personal en progreso — Charly Gourves",
  description:
    "PidoHora, mi app para pedir hora en barberías, estética, salud y más. La diseño y la construyo con IA: design system en Figma conectado al código por MCP, agentes de diseño y decisiones de producto documentadas. En progreso.",
  path: "/casos/pidohora",
  image: "/images/pidohora/web-inicio.jpg",
});

const REPO = "https://github.com/CharlyG2/pidohora";

const screens = [
  { src: "/images/pidohora/app-inicio.jpg", alt: "Inicio de la app PidoHora: buscador, categorías y lugares más visitados", caption: "cliente · inicio" },
  { src: "/images/pidohora/app-ficha.jpg", alt: "Ficha de una barbería con servicios, precios y duración", caption: "cliente · ficha" },
  { src: "/images/pidohora/app-hora.jpg", alt: "Elegir día y hora libre para reservar", caption: "cliente · elegir hora" },
  { src: "/images/pidohora/app-agenda.jpg", alt: "Agenda del negocio con una columna por profesional", caption: "negocio · agenda" },
];

const done = [
  "Prototipo navegable en Android, iPhone y web, para cliente y para negocio",
  "Página web pública para buscar y reservar desde el computador",
  "Design system en Figma, construido por MCP, con los mismos tokens que el código",
  "Base de datos en Supabase con seguridad por negocio y reservas validadas en el servidor",
];

const next = [
  "Cuentas reales y panel para que el negocio configure servicios, equipo y horarios",
  "Piloto con negocios reales antes de sumar pagos y WhatsApp",
];

function Status() {
  return (
    <div className="not-prose my-2 rounded-2xl border border-line bg-surface p-5 md:p-6">
      <p className="inline-flex items-center gap-2 font-sans tabular-nums text-xs text-amberInk">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-amber opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
        </span>
        en progreso · noviembre 2026
      </p>
      <div className="mt-4 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-ink">Ya está</p>
          <ul className="mt-2 space-y-2 text-sm text-muted">
            {done.map((d) => (
              <li key={d} className="flex gap-2">
                <span aria-hidden="true" className="text-mintInk">✓</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Lo que viene</p>
          <ul className="mt-2 space-y-2 text-sm text-muted">
            {next.map((d) => (
              <li key={d} className="flex gap-2">
                <span aria-hidden="true" className="text-mutedLight">○</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const COMPETITORS = ["AgendaPro", "Fresha", "Zuno", "AgendaSync"];

const SIDES = [
  {
    k: "Cliente",
    who: "Quien reserva",
    steps: ["Busca por servicio o por cercanía", "Ve la ficha: precios, duración y equipo", "Elige profesional o “cualquiera”", "Reserva una hora libre, sin crear cuenta"],
  },
  {
    k: "Negocio",
    who: "Quien paga: barberías, estética, salud, mascotas",
    steps: ["Ve su día con una columna por profesional", "Cambia a semana o mes", "Agenda a mano tocando un espacio libre", "Cada negocio ve solo sus datos"],
    dark: true,
  },
];

function TwoSides() {
  return (
    <div className="not-prose grid gap-4 md:grid-cols-2">
      {SIDES.map((side) => (
        <div key={side.k} className={`rounded-2xl p-5 md:p-7 ${side.dark ? "bg-ink text-paper" : "border border-line bg-surface"}`}>
          <p className={`font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] ${side.dark ? "text-[#5FE3D0]" : "text-signalInk"}`}>{side.k}</p>
          <p className={`mt-2 font-serif text-xl leading-snug ${side.dark ? "text-paper" : "text-ink"}`}>{side.who}</p>
          <ol className="mt-5 space-y-2">
            {side.steps.map((st, i) => (
              <li key={st} className={`flex items-center gap-3 rounded-xl p-3 text-[15px] ${side.dark ? "border border-white/10 text-paper" : "border border-line bg-paper text-ink"}`}>
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-sans tabular-nums text-xs ${side.dark ? "bg-[#5FE3D0] text-ink" : "bg-paperSoft text-rust"}`}>{i + 1}</span>
                {st}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

function Contrast() {
  return (
    <div className="not-prose grid gap-3 sm:grid-cols-2">
      <div className="rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-10 w-10 rounded-lg" style={{ background: "#5FE3D0" }} />
          <div>
            <p className="font-serif text-2xl font-semibold tabular-nums text-ink">2,3:1</p>
            <p className="text-sm text-muted">Menta de marca como texto: no llega a AA</p>
          </div>
        </div>
        <p className="mt-3 font-sans tabular-nums text-xs text-muted">Uso: solo fondos y bordes</p>
      </div>
      <div className="rounded-2xl border border-line bg-surface p-5">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-10 w-10 rounded-lg bg-mintInk" />
          <div>
            <p className="font-serif text-2xl font-semibold tabular-nums text-ink">5,3:1</p>
            <p className="text-sm text-muted">Menta oscuro para texto: pasa AA</p>
          </div>
        </div>
        <p className="mt-3 font-sans tabular-nums text-xs text-muted">Uso: textos y enlaces</p>
      </div>
    </div>
  );
}

const DECISIONS = [
  { k: "Seguridad", t: "Cada negocio solo ve sus propios datos.", d: "Permisos distintos para dueño, recepción y profesional." },
  { k: "Reservas", t: "La base de datos impide dos reservas a la misma hora.", d: "Aunque dos personas reserven en el mismo instante." },
  { k: "Alcance", t: "Primero, reservas confiables.", d: "Pagos en línea y WhatsApp quedan para después: dependen de aprobaciones externas." },
  { k: "Honestidad", t: "Nada simulado se muestra como real.", d: "El prototipo lo dice en pantalla." },
];

export default function PidoHoraCase() {
  return (
    <CaseLayout slug="pidohora">
      <CaseHeader
        eyebrow="proyecto personal · en progreso"
        title="PidoHora: pedir hora sin llamar ni esperar"
        tldr="Mi proyecto personal: un SaaS B2B de reservas que diseño y construyo con IA, desde el design system en Figma hasta el código."
        summary={[
          { k: "Problema", t: "Pedir hora en una barbería o centro de estética todavía obliga a llamar o escribir y esperar." },
          { k: "Lo que hago", t: "Defino el producto, lo diseño, construyo el sistema y lo llevo a código con agentes de IA." },
          { k: "Estado", t: "Prototipo navegable en app y web. Sin usuarios ni métricas todavía: el siguiente paso es probarlo con negocios reales." },
        ]}
        meta="Rol: producto, diseño y construcción con IA · Herramientas: Figma MCP, Claude Code, Expo, Supabase · Estado: prototipo, camino al MVP"
      />

      <CaseSection
        wide
        tag="estado"
        title="Dónde está hoy"
        lead="Lo muestro aunque no esté terminado porque aquí se ve cómo trabajo de punta a punta."
      >
        <div className="max-w-3xl"><Status /></div>
      </CaseSection>

      <CaseSection
        wide
        tag="research"
        title="Mirar el mercado antes de construir"
        lead="Benchmark de las herramientas de reserva que ya usan los negocios en Chile."
      >
        <ul className="not-prose flex flex-wrap gap-2">
          {COMPETITORS.map((c) => (
            <li key={c} className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink">{c}</li>
          ))}
        </ul>
        <Findings
          items={[
            { icon: "coin", t: "Todas cobran una mensualidad.", src: "benchmark" },
            { icon: "chat", t: "WhatsApp o los pagos en línea se cobran aparte.", src: "benchmark" },
          ]}
          hypothesis={{
            si: "un negocio chico entiende exactamente qué va a pagar,",
            entonces: "lo valora más que tener el precio más bajo.",
            medida: "prueba con 3 a 5 negocios reales (todavía no validada)",
          }}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="producto"
        title="Dos lados del mismo producto"
        lead="Dos personas con necesidades distintas, cada una con su propia navegación."
      >
        <TwoSides />
        <MobileGallery images={screens} />
        <Screenshot
          src="/images/pidohora/web-inicio.jpg"
          alt="Página web de PidoHora en el computador: buscador, categorías y recomendados cerca"
          caption="La web es un producto aparte de la app, para quien llega desde el navegador. Comparte la lógica de horas libres y ubicación."
          width={1400}
          height={875}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="design system"
        title="Un sistema que leen las personas y la IA"
        lead="Construido en Figma a través de MCP, desde Claude: variables primitivas y semánticas, estilos y componentes base, cada uno con una descripción pensada para que la lea un agente. Los mismos tokens viven en el código."
      >
        <Screenshot
          src="/images/pidohora/design-system.jpg"
          alt="Tokens de color, escala de texto, componentes, radios y contraste del design system de PidoHora"
          caption="Tokens y componentes base, con el nombre de cada variable en Figma"
          width={1600}
          height={914}
        />
        <Contrast />
      </CaseSection>

      <CaseSection
        wide
        tag="agentes"
        title="Un equipo de agentes que propone, y yo decido"
        lead="Con Claude Code creé dos agentes con un solo trabajo cada uno, coordinados por un comando."
      >
        <Steps
          cols={4}
          items={[
            { icon: "chat", t: "Pido una pantalla", d: "Describo lo que necesito." },
            { icon: "map", t: "Agente diseñador", d: "La crea en Figma usando el design system." },
            { icon: "check", t: "Reviso y apruebo", d: "Nada avanza sin mi aprobación." },
            { icon: "flow", t: "Agente de código", d: "La pasa a la app con los componentes y tokens existentes." },
          ]}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="decisiones"
        title="Decidir antes de construir"
        lead="Antes de escalar el prototipo hice una auditoría y dejé cada decisión escrita, con lo que se descartó y por qué."
      >
        <ul className="not-prose grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DECISIONS.map((d) => (
            <li key={d.k} className="rounded-2xl border border-line bg-surface p-5">
              <p className="font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] text-signalInk">{d.k}</p>
              <p className="mt-3 font-serif text-lg leading-snug text-ink">{d.t}</p>
              <p className="mt-1.5 text-sm text-muted leading-snug">{d.d}</p>
            </li>
          ))}
        </ul>
        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          className="press inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-2.5 min-h-[44px] text-sm font-medium hover:bg-[#33291f]"
        >
          Ver el código, la auditoría y los agentes en GitHub
          <span aria-hidden="true">↗</span>
        </a>
      </CaseSection>
    </CaseLayout>
  );
}
