import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import Screenshot from "@/components/Screenshot";
import {
  BeforeAfter,
  Options,
  Findings,
  HubDiagram,
  Steps,
  KpiBoard,
  BarFunnel,
  Learnings,
  More,
} from "@/components/CaseKit";

export const metadata = pageMetadata({
  title: "Chatbot: un asistente que ayuda a elegir mejor — Charly Gourves",
  description:
    "Diseño de un asistente virtual con IA para BICE VIDA: 1.058 conversaciones en un mes, el 90% resueltas por el bot y 20% menos llamadas al call center.",
  path: "/casos/chatbot",
  image: "/images/museo/chatbot.jpg",
});

const funnel = [
  { stage: "Contacto inicial", n: 306 },
  { stage: "Calificación", n: 248 },
  { stage: "Interés en planes", n: 212 },
];

export default function ChatbotCase() {
  return (
    <CaseLayout slug="chatbot">
      <CaseHeader
        eyebrow="caso 05 · chatbot"
        title="Chatbot: un asistente virtual que ayuda a decidir según el producto"
        tldr="Diseñé e implementé un chatbot con IA dentro de cada producto de BICE VIDA, alimentado con la base de datos de los productos, los dolores de los usuarios y las preguntas del call center."
        stats={[
          { n: "1.058", l: "conversaciones en un mes (sep. 2026)" },
          { n: "90%", l: "resueltas por el bot, sin derivar a un ejecutivo" },
          { n: "−20%", l: "llamadas al call center" },
        ]}
        summary={[
          { k: "Problema", t: "Para resolver una duda, la persona tenía que llamar o recorrer toda la web. Muchas se iban sin respuesta." },
          { k: "Lo que hice", t: "Mapeé con el call center las preguntas reales y diseñé un asistente con IA que conoce el producto donde está el usuario." },
          { k: "Resultado", t: "La duda se resuelve en la misma página: −66% preguntas repetidas y menos llamadas." },
        ]}
        meta="Rol: Product Designer, diseño e implementación del asistente · Plataforma: Roma AI · Producto: Seguro Complementario de Salud, BICE VIDA"
      />

      <CaseSection
        wide
        tag="problema"
        title="Resolver una duda obligaba a salir de la página"
        lead="Elegir un seguro genera muchas preguntas, y muchas eran siempre las mismas."
      >
        <BeforeAfter
          before={{
            label: "tres caminos, ninguno bueno",
            items: [
              { icon: "phone", t: "Llamar al call center", d: "Las mismas dudas llegaban una y otra vez." },
              { icon: "globe", t: "Recorrer toda la web", d: "Buscar la respuesta página por página." },
              { icon: "exit", t: "Irse sin respuesta", d: "Quien no encontraba nada en la landing, se iba." },
            ],
          }}
          after={{
            label: "la respuesta donde está la duda",
            items: [
              { icon: "chat", t: "Pregunta en la misma landing", d: "Sin llamar ni cambiar de canal." },
              { icon: "check", t: "El asistente responde con el contexto del producto", d: "Planes, coberturas, precios y cómo contratar." },
            ],
          }}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="ideación"
        title="Cuatro formas de ayudar, una elegida"
        lead="Las alternativas de siempre ya existían y no estaban funcionando. Una conversación era la forma más directa de llegar al usuario."
      >
        <Options
          items={[
            { t: "Preguntas frecuentes", d: "Ya existían; servían más para posicionamiento que para resolver dudas." },
            { t: "Foros", d: "Ya existían y no resolvían las dudas de quien estaba decidiendo." },
            { t: "Más contenido en la página", d: "Más texto para recorrer: el mismo problema de antes." },
            { chosen: true, t: "Asistente con IA en cada producto", d: "Responde en el momento, dentro de la página y según el producto." },
          ]}
          note="Antes de comprometernos con una plataforma pedimos una prueba de Roma AI; después de usarla, llegamos al contrato."
        />
      </CaseSection>

      <CaseSection
        wide
        tag="research"
        title="Lo que encontramos antes de escribir una sola respuesta"
        lead="Levanté con las ejecutivas del call center las preguntas que de verdad llegaban, producto por producto, y las crucé con los dolores de los usuarios."
      >
        <Findings
          items={[
            { icon: "headset", t: "Muchas dudas eran siempre las mismas, y todas terminaban en el call center.", src: "ejecutivas del call center" },
            { icon: "list", t: "Las preguntas frecuentes y los foros existían, pero no resolvían las dudas.", src: "revisión de canales actuales" },
            { icon: "exit", t: "Quien no encontraba respuesta en la landing, se iba sin avanzar.", src: "dolores de los usuarios" },
          ]}
          hypothesis={{
            si: "la persona resuelve su duda en la misma página, sin llamar ni recorrer la web,",
            entonces: "bajan las llamadas repetidas y más gente sigue hacia la contratación.",
            medida: "llamadas al call center, preguntas repetidas y embudo de venta del chat",
          }}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="proceso"
        title="Del call center al mapa de caminos"
        lead="El asistente responde bien porque antes entendimos qué le iban a preguntar."
      >
        <Steps
          items={[
            { icon: "headset", t: "Preguntas reales", d: "Junto a las ejecutivas, producto por producto." },
            { icon: "flow", t: "Flujos", d: "Todos los caminos posibles de cada conversación." },
            { icon: "map", t: "Mapa de caminos", d: "Para que cada conversación llegue al lugar correcto." },
          ]}
          footer={{ label: "Equipo multidisciplinario:", chips: ["Desarrollo", "Negocio", "Marketing", "Analítica"] }}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="propuesta"
        title="Un asistente que sabe en qué producto estás"
        lead="No es un chat genérico: tres fuentes le dan el contexto, y en la landing ofrece cuatro caminos claros."
      >
        <HubDiagram
          inputsLabel="Lo alimentamos con"
          inputs={[
            { icon: "db", t: "Productos", d: "Planes, coberturas y precios" },
            { icon: "heart", t: "Dolores", d: "Lo que de verdad preocupa a los usuarios" },
            { icon: "headset", t: "Call center", d: "Las preguntas que ya resolvía el equipo" },
          ]}
          hub={{ icon: "chat", t: "Asistente virtual", d: "Responde según el producto donde está la persona", tag: "Roma AI" }}
          outputsLabel="Cuatro caminos en la landing"
          outputs={[
            { icon: "scale", t: "Conocer y comparar planes" },
            { icon: "coin", t: "Cuánto cuesta y cómo se paga" },
            { icon: "shield", t: "Qué cubre el seguro" },
            { icon: "check", t: "Iniciar la contratación" },
          ]}
        />
        <Screenshot
          src="/images/chatbot/chatbot-chat.jpg"
          alt="Landing del Seguro Complementario de Salud con el asistente virtual abierto"
          caption="El asistente dentro de la landing del Seguro Complementario de Salud"
          width={1600}
          height={883}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="impacto"
        title="Menos llamadas, menos preguntas repetidas"
        lead="Cada conversación se mide: un chatbot sin datos es una caja negra. Hoy está en 2 productos y se escalará a toda la línea de BICE VIDA y Vida Security."
      >
        <KpiBoard
          items={[
            { n: "90%", l: "de las conversaciones resueltas por el bot" },
            { n: "~23.580", l: "personas abrieron el chat en su primer mes" },
            { n: "1.058", l: "conversaciones en un mes (sep. 2026)" },
            { n: "−20%", l: "llamadas al call center" },
            { n: "−66%", l: "preguntas repetitivas" },
          ]}
        />
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] items-start">
          <BarFunnel title="Embudo de ventas del chat · septiembre 2026" rows={funnel} note="Porcentaje sobre el contacto inicial." />
          <Screenshot
            src="/images/chatbot/chatbot-analiticas.jpg"
            alt="Panel de analíticas con conversaciones, mensajes y atención por bot versus ejecutivo"
            caption="Panel de analíticas: conversaciones, mensajes y atención bot vs. ejecutivo"
            width={1600}
            height={917}
          />
        </div>
        <More label="Ver el embudo y las conversaciones por día">
          <Screenshot
            src="/images/chatbot/chatbot-embudo.jpg"
            alt="Embudo de ventas y gráfico de conversaciones y mensajes por día"
            caption="Embudo de ventas y conversaciones por día, septiembre 2026"
            width={1600}
            height={913}
          />
        </More>
      </CaseSection>

      <CaseSection wide tag="aprendizajes" title="Lo que me llevo">
        <Learnings
          items={[
            {
              t: "Una IA es tan buena como la información que recibe.",
              d: "La calidad no dependió del modelo, sino de con qué lo alimentamos: los dolores de los usuarios y las preguntas del call center lo hicieron responder como alguien que conoce el producto, no como un buscador.",
            },
            {
              t: "Un chatbot nunca está terminado.",
              d: "Siempre aparecen flujos nuevos o detalles por ajustar. Eso no es un problema, es el trabajo: medir, iterar y mejorar cada versión.",
            },
          ]}
        />
      </CaseSection>
    </CaseLayout>
  );
}
