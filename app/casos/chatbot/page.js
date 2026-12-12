import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import Screenshot from "@/components/Screenshot";

export const metadata = pageMetadata({
  title: "Chatbot: un asistente que ayuda a elegir mejor — Charly Gourves",
  description:
    "Diseño de un asistente virtual con IA para BICE VIDA: 1.058 conversaciones en un mes, el 90% resueltas por el bot y 20% menos llamadas al call center.",
  path: "/casos/chatbot",
  image: "/images/museo/chatbot.jpg",
});

const funnel = [
  { stage: "Contacto inicial", n: 306, pct: 100 },
  { stage: "Calificación", n: 248, pct: 81.0 },
  { stage: "Interés en planes", n: 212, pct: 69.3 },
];

export default function ChatbotCase() {
  return (
    <CaseLayout slug="chatbot">
      <CaseHeader
        eyebrow="caso 05 · chatbot"
        title="Chatbot: un asistente virtual que ayuda a decidir según el producto"
        tldr="Diseñé e implementé un chatbot con IA que acompaña al usuario dentro de cada producto de BICE VIDA para que tome una mejor decisión. Lo alimentamos con la base de datos de los productos, los dolores de los usuarios y las preguntas frecuentes del call center."
        stats={[
          { n: "1.058", l: "conversaciones en un mes (sep. 2026)" },
          { n: "90%", l: "resueltas por el bot, sin derivar a un ejecutivo" },
          { n: "−20%", l: "llamadas al call center" },
        ]}
        meta="Rol: Product Designer, diseño e implementación del asistente · Plataforma: Roma AI · Producto: Seguro Complementario de Salud, BICE VIDA"
      />

      <CaseSection tag="contexto" title="Las mismas dudas, una y otra vez">
        <p>
          Elegir un seguro genera muchas preguntas: qué cubre, cuánto
          cuesta, en qué se diferencia un plan de otro. Esas dudas llegaban
          al call center, y muchas eran siempre las mismas. Mientras tanto,
          la persona que estaba en la landing sin respuesta se iba.
        </p>
      </CaseSection>

      <CaseSection tag="ideación" title="Ayudar sin obligar a llamar ni a recorrer toda la web">
        <p>
          La idea nació de un dolor concreto: para resolver una duda, el
          usuario tenía que llamar al call center o revisar la web completa
          hasta encontrar lo que buscaba. La pregunta fue cómo ayudarlo justo
          donde estaba, sin derivarlo a otro canal.
        </p>
        <p>
          Revisamos las alternativas de siempre: preguntas frecuentes, foros,
          más contenido en la página. Ya existían y no estaban funcionando;
          servían más para posicionamiento que para resolver dudas. Una
          conversación era la forma más directa de comunicarnos con el
          usuario, así que la apuesta fue un asistente con IA dentro de cada
          producto.
        </p>
        <p>
          Antes de comprometernos con una plataforma, quisimos probar con
          Roma AI: pedimos una prueba y, después de usarla, llegamos al
          contrato.
        </p>
      </CaseSection>

      <CaseSection tag="research" title="De dónde salió lo que el asistente sabe">
        <p>
          Antes de escribir una sola respuesta, levanté junto a las ejecutivas del
          call center las preguntas que de verdad llegaban, producto por producto, y
          las crucé con los dolores de los usuarios. También probamos la plataforma
          (Roma AI) antes de contratarla.
        </p>
        <p>
          Los hallazgos fueron claros: muchas dudas eran siempre las mismas, las
          preguntas frecuentes y los foros ya existían pero no las resolvían, y
          quien no encontraba respuesta en la landing se iba. La hipótesis: si la
          persona resuelve su duda en la misma página, sin llamar ni recorrer la
          web, bajan las llamadas repetidas y más gente sigue hacia la
          contratación.
        </p>
      </CaseSection>

      <CaseSection tag="proceso" title="Del call center al mapa de caminos">
        <p>
          El asistente responde bien porque antes entendimos qué le iban a
          preguntar. Así lo construí:
        </p>
        <ol className="not-prose grid sm:grid-cols-3 gap-4">
          {[
            { t: "01 · preguntas", d: "Junto a las ejecutivas del call center levanté las preguntas que realmente llegaban, producto por producto." },
            { t: "02 · flujos", d: "Para cada pregunta mapeé todos los flujos posibles que podía tomar la conversación." },
            { t: "03 · caminos", d: "Estructuré esos flujos en un mapa de caminos, para que cada conversación llegue al lugar correcto." },
          ].map((s) => (
            <li key={s.t} className="rounded-xl border border-line p-5">
              <p className="font-sans tabular-nums text-xs text-signalInk mb-3">{s.t}</p>
              <p className="text-sm text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
        <p>
          Lo construí con un equipo multidisciplinario: desarrollo, negocio,
          marketing y analítica.
        </p>
      </CaseSection>

      <CaseSection tag="propuesta" title="Un asistente que sabe en qué producto estás">
        <p>
          No es un chat genérico: sabe en qué producto está el usuario y
          responde con ese contexto. Para eso lo alimentamos con
          tres fuentes:
        </p>
        <div className="grid sm:grid-cols-3 gap-4 not-prose">
          {[
            { t: "productos", d: "La base de datos de cada producto: planes, coberturas y precios." },
            { t: "dolores", d: "Los dolores reales de los usuarios, para responder a lo que de verdad les preocupa." },
            { t: "call center", d: "Las preguntas frecuentes que ya resolvía el equipo de atención." },
          ].map((s) => (
            <div key={s.t} className="rounded-xl border border-line p-5">
              <p className="font-sans tabular-nums text-xs text-signalInk mb-3">{s.t}</p>
              <p className="text-sm text-muted">{s.d}</p>
            </div>
          ))}
        </div>
        <p>
          En la landing del Seguro Complementario de Salud, el asistente se
          presenta y ofrece cuatro caminos claros: conocer y comparar planes,
          saber cuánto cuesta y cómo se paga, entender qué cubre el seguro e
          iniciar la contratación.
        </p>
        <Screenshot
          src="/images/chatbot/chatbot-chat.jpg"
          alt="Landing del Seguro Complementario de Salud con el asistente virtual abierto"
          caption="El asistente dentro de la landing del seguro de salud: ayuda a comparar, cotizar y contratar"
          width={1600}
          height={883}
        />
      </CaseSection>

      <CaseSection tag="medición" title="Saber qué pasa en cada conversación">
        <p>
          Un chatbot sin datos es una caja negra. Por eso cada conversación
          se mide: cuántas hubo, cuántos mensajes, cuántas resolvió el bot
          solo y hasta dónde llegó cada persona en el embudo de venta.
        </p>
        <Screenshot
          src="/images/chatbot/chatbot-analiticas.jpg"
          alt="Panel de analíticas con conversaciones, mensajes y atención por bot versus ejecutivo"
          caption="Panel de analíticas, septiembre 2026"
          width={1600}
          height={917}
        />
        <div className="not-prose rounded-xl border border-line p-5 space-y-4">
          <p className="font-sans tabular-nums text-xs text-signalInk">
            embudo de ventas · septiembre 2026
          </p>
          {funnel.map((f) => (
            <div key={f.stage}>
              <div className="flex justify-between text-sm">
                <span className="text-ink">{f.stage}</span>
                <span className="text-muted">
                  {f.n}
                  {f.pct < 100 && <span className="text-mutedLight"> · {f.pct}%</span>}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-paperSoft overflow-hidden">
                <div className="h-full rounded-full bg-signal" style={{ width: `${f.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
        <Screenshot
          src="/images/chatbot/chatbot-embudo.jpg"
          alt="Embudo de ventas y gráfico de conversaciones y mensajes por día"
          caption="Embudo de ventas y conversaciones por día"
          width={1600}
          height={913}
        />
      </CaseSection>

      <CaseSection tag="impacto" title="Menos llamadas, menos preguntas repetidas">
        <p>
          En su primer mes, cerca de 23.580 personas abrieron el chat. Además
          de bajar 20% las llamadas al call center, las preguntas repetitivas
          cayeron 66%. Hoy el asistente está en 2 productos y se escalará a toda
          la línea de BICE VIDA y Vida Security.
        </p>
        <p>
          La hipótesis se cumplió. El problema de usabilidad que se redujo fue tener
          que salir de la página, o llamar, para resolver una duda.
        </p>
      </CaseSection>

      <CaseSection tag="aprendizajes" title="Una IA es tan buena como la información que recibe">
        <p>
          La calidad de las respuestas no dependió del modelo, sino de con
          qué lo alimentamos. Los dolores de los usuarios y las preguntas del
          call center fueron lo que hizo que el asistente respondiera como
          alguien que conoce el producto, y no como un buscador.
        </p>
        <p>
          Y un chatbot nunca está terminado: siempre aparecen flujos nuevos o
          detalles por ajustar. Eso no es un problema, es el trabajo: medir,
          iterar y mejorar cada versión.
        </p>
      </CaseSection>
    </CaseLayout>
  );
}
