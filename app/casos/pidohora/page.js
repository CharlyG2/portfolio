import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import MobileGallery from "@/components/MobileGallery";
import Screenshot from "@/components/Screenshot";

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

export default function PidoHoraCase() {
  return (
    <CaseLayout slug="pidohora">
      <CaseHeader
        eyebrow="proyecto personal · en progreso"
        title="PidoHora: pedir hora sin llamar ni esperar"
        tldr="Mi proyecto personal: un SaaS B2B de reservas. El cliente que paga es el negocio (barberías, peluquerías, estética, salud o mascotas), que gestiona su agenda, y sus clientes reservan hora sin llamar ni esperar. La diseño y la construyo yo, con Claude como equipo y un design system en Figma conectado al código por MCP. Todavía no está lanzada: hoy es un prototipo navegable con datos de ejemplo."
        meta="Rol: producto, diseño y construcción con IA · Herramientas: Figma MCP, Claude Code, Expo, Supabase · Estado: prototipo, camino al MVP"
      />

      <CaseSection tag="estado" title="Dónde está hoy">
        <p>
          Lo muestro aunque no esté terminado porque es donde más se ve cómo
          trabajo de punta a punta: defino el producto, lo diseño, construyo el
          sistema y lo llevo a código con IA. No hay usuarios ni métricas
          todavía, así que aquí no vas a ver cifras de resultado.
        </p>
        <Status />
      </CaseSection>

      <CaseSection tag="research" title="Mirar el mercado antes de construir">
        <p>
          Antes de diseñar hice un benchmark de las herramientas de reserva que ya
          usan los negocios en Chile: AgendaPro, Fresha y alternativas locales más
          chicas como Zuno y AgendaSync. Todas cobran una mensualidad, y cosas como
          WhatsApp o los pagos en línea se cobran aparte.
        </p>
        <p>
          Mi hipótesis es que un negocio chico valora más entender exactamente qué
          va a pagar que tener el precio más bajo. Todavía no está validada: el
          siguiente paso es probarla con 3 a 5 negocios reales antes de seguir
          construyendo.
        </p>
      </CaseSection>

      <CaseSection tag="producto" title="Dos lados del mismo producto">
        <p>
          El <strong>cliente</strong> busca por servicio o por cercanía, ve la
          ficha del lugar con precios, duración y equipo, elige profesional (o
          &ldquo;cualquiera&rdquo;) y reserva en una hora libre. Puede hacerlo
          sin crear cuenta.
        </p>
        <p>
          El <strong>negocio</strong> ve su día en una agenda con una columna
          por profesional, también por semana o mes, y agenda a mano tocando
          un espacio libre. Son dos personas con necesidades distintas, así que
          cada una tiene su propia navegación.
        </p>
        <MobileGallery images={screens} />
        <Screenshot
          src="/images/pidohora/web-inicio.jpg"
          alt="Página web de PidoHora en el computador: buscador, categorías y recomendados cerca"
          caption="La web es un producto aparte de la app, para quien llega desde el navegador. Comparte la lógica de horas libres y ubicación."
          width={1400}
          height={875}
        />
      </CaseSection>

      <CaseSection tag="design system" title="Un sistema que leen las personas y la IA">
        <p>
          Construí el design system en Figma <strong>a través de MCP</strong>,
          desde Claude: variables primitivas y semánticas (con su nombre en
          código), estilos de texto, sombras y componentes base como botón,
          chip, badge, campo y tarjeta. Cada componente tiene una descripción
          pensada para que la lea un agente: cómo se llama en código, cuándo
          usarlo, cuándo no y qué tokens ocupa.
        </p>
        <p>
          Los mismos tokens viven en un paquete compartido del código, así que
          Figma, la app y la web parten de una sola fuente. Al auditar el
          contraste salió que el menta de la marca no llega a AA como texto
          (2,3:1), así que quedó solo para fondos y bordes, y el texto usa un
          menta más oscuro (5,3:1).
        </p>
        <Screenshot
          src="/images/pidohora/design-system.jpg"
          alt="Tokens de color, escala de texto, componentes, radios y contraste del design system de PidoHora"
          caption="Tokens y componentes base, con el nombre de cada variable en Figma."
          width={1600}
          height={914}
        />
      </CaseSection>

      <CaseSection tag="agentes" title="Un equipo de agentes que propone, y yo decido">
        <p>
          Con Claude Code creé dos agentes con un solo trabajo cada uno: un
          <strong> diseñador</strong> que crea pantallas en Figma usando el
          design system, y uno que <strong>pasa a código</strong> un diseño
          aprobado reutilizando los componentes y tokens existentes. Un
          comando los coordina: pido una pantalla, la reviso en Figma y solo
          si la apruebo pasa a la app.
        </p>
        <p>
          La regla es simple: los agentes proponen, yo decido. Nada entra al
          sistema de diseño ni al código sin revisión.
        </p>
      </CaseSection>

      <CaseSection tag="decisiones" title="Decidir antes de construir">
        <p>
          Antes de escalar el prototipo hice una auditoría del producto y dejé
          cada decisión importante escrita, con lo que se descartó y por qué.
          Algunas que definen el producto:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Cada negocio solo ve sus propios datos, con permisos distintos
            para dueño, recepción y profesional. Y es la base de datos la que
            impide que un profesional quede con dos reservas a la misma hora,
            aunque dos personas reserven en el mismo instante.
          </li>
          <li>
            El primer lanzamiento se enfoca en reservas confiables: pagos en
            línea y WhatsApp quedan para después, porque dependen de
            aprobaciones externas que no deberían frenar la prueba con
            negocios reales.
          </li>
          <li>
            La interfaz no muestra como reales funciones que todavía están
            simuladas: el prototipo lo dice en pantalla.
          </li>
        </ul>
      </CaseSection>

      <CaseSection tag="código" title="Míralo por dentro">
        <p>
          El repositorio es público: ahí están el código, las decisiones, la
          auditoría y los agentes.
        </p>
        <p>
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-2.5 min-h-[44px] text-sm font-medium hover:bg-[#33291f]"
          >
            Ver PidoHora en GitHub
            <span aria-hidden="true">↗</span>
          </a>
        </p>
      </CaseSection>
    </CaseLayout>
  );
}
