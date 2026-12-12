import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import TextfieldDemo from "@/components/TextfieldDemo";
import Screenshot from "@/components/Screenshot";
import SystemGraph from "@/components/SystemGraph";

export const metadata = pageMetadata({
  title: "El Design System de BICE VIDA — Charly Gourves",
  description:
    "El primer Design System de BICE VIDA y Vida Security: tokens primitivos y semánticos, componentes documentados para personas y para IA (Figma MCP) y reglas de gobernanza. Hoy lo consumen 10 células de producto en app y web.",
  path: "/casos/design-system",
});

export default function DesignSystemCase() {
  return (
    <CaseLayout slug="design-system">
      <CaseHeader
        eyebrow="caso 01 · design system"
        title="Un solo lenguaje para 10 equipos: el primer Design System de BICE VIDA"
        tldr="BICE VIDA nunca había tenido un lenguaje de diseño compartido entre equipos. Propuse la metodología (diseño atómico), definí las reglas de entrada y salida junto al equipo de desarrollo y lo construí desde la base: tokens de color, componentes primitivos y los componentes compuestos que se arman con ellos, en Figma y Storybook. Lo preparé para dos marcas (BICE VIDA y Vida Security) y para que lo pueda leer una IA, no solo una persona. Hoy lo consumen 10 células de producto, en app y web."
        stats={[
          { n: "10", l: "células de producto consumen el sistema" },
          { n: "~90%", l: "de lo que construyen se apoya en el DS" },
          { n: "2", l: "canales, app y web, con el mismo lenguaje" },
        ]}
        meta="Rol: Product Designer, lideré el Design System hasta la llegada de un líder UI · Equipo: 10 células multidisciplinarias con desarrolladores, PO, agilistas y leads · Herramientas: Figma, Storybook, Figma MCP"
      />

      <CaseSection tag="contexto" title="Varios productos, ningún idioma común">
        <p>
          BICE VIDA construye y mantiene varios productos digitales en
          paralelo (Seguro Complementario de Salud y seguro de viaje, entre
          otros), con equipos de diseño y desarrollo trabajando en células
          separadas. Antes del Design System, cada equipo resolvía sus
          propios componentes: botones, inputs y cards se veían y se
          comportaban distinto según qué producto estuvieras usando.
        </p>
        <p>
          El costo no era solo estético. Cada vez que un componente debía
          escalar de un producto a otro, alguien lo rehacía desde cero: sin
          reglas de estados, sin acuerdos de accesibilidad y sin
          documentación para desarrollo.
        </p>
      </CaseSection>

      <CaseSection tag="problema" title="Diseño y desarrollo hablando distinto">
        <p>
          No existía un acuerdo formal entre diseño y desarrollo sobre qué
          hace que un componente esté "listo" para pasar a producción, ni
          sobre cuándo un componente merece entrar al sistema o quedarse
          como una solución puntual. Eso generaba fricción en el handoff y
          duplicación de esfuerzo en ambos lados.
        </p>
        <p>
          Mi hipótesis fue que si definíamos cada componente una sola vez, con reglas
          de entrada y salida acordadas con desarrollo, el alcance de frontend de cada
          historia bajaría y el usuario dejaría de ver el mismo botón comportándose
          distinto según el producto.
        </p>
      </CaseSection>

      <CaseSection tag="propuesta" title="Metodología atómica, propuesta y liderada desde cero">
        <p>
          Propuse trabajar con diseño atómico (átomos, moléculas,
          organismos, plantillas y páginas) como estructura para escalar
          componentes sin perder consistencia. La propuesta incluyó también
          el modelo de trabajo con el equipo de desarrollo: qué se necesita
          para que un componente entre a discovery, y qué se necesita para
          que salga a producción (delivery).
        </p>
        <div className="not-prose rounded-2xl border border-line bg-paperSoft dot-grid p-6 md:p-8 flex justify-center my-6">
          <SystemGraph />
        </div>
        <div className="grid sm:grid-cols-2 gap-4 not-prose">
          <div className="rounded-xl border border-line p-5">
            <p className="font-sans tabular-nums text-xs text-signalInk mb-3">
              DoR — listo para empezar
            </p>
            <ul className="text-sm space-y-2 text-muted">
              <li>Se usa en más de un producto</li>
              <li>Es escalable y fácil de mantener</li>
              <li>Tiene comportamiento responsive</li>
              <li>Fue testeado antes de implementarse</li>
            </ul>
          </div>
          <div className="rounded-xl border border-line p-5">
            <p className="font-sans tabular-nums text-xs text-signalInk mb-3">
              DoD — listo para producción
            </p>
            <ul className="text-sm space-y-2 text-muted">
              <li>Tipografía y color con accesibilidad AA/AAA</li>
              <li>Espaciados, anatomía y casos de uso definidos</li>
              <li>Creado como componente principal en Figma</li>
              <li>Revisado por UX/UI antes de entrar a la librería</li>
            </ul>
          </div>
        </div>
        <p>
          Estas reglas no quedaron en una conversación: las escribimos en el
          equipo de UX, yo incluido, y quedaron como la gobernanza del
          sistema. Cuando alguien proponía un componente nuevo, yo lo
          aprobaba junto al equipo de UI antes de que entrara a la librería.
        </p>
      </CaseSection>

      <CaseSection tag="fundamentos" title="Tokens en dos capas: el nombre dice para qué sirve">
        <p>
          Antes de los componentes vienen los fundamentos. Los tokens de
          color tienen dos capas. Los primitivos son la paleta (por ejemplo,
          "blue-500"). Los semánticos dicen para qué se usa cada color: en
          vez de poner "blue-500" directo en un botón, el componente usa{" "}
          <code className="font-sans tabular-nums text-xs text-ink">
            color-bg-action-primary-default
          </code>
          , y ese token apunta al primitivo.
        </p>
        <p>
          Esa separación es la que permite tener dos marcas en un mismo
          sistema. BICE VIDA y Vida Security comparten los componentes y los
          tokens semánticos; lo que cambia es a qué primitivo apunta cada
          uno. Se cambia el valor y todos los componentes se actualizan
          solos.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 not-prose">
          {[
            { n: "43", l: "background" },
            { n: "36", l: "text" },
            { n: "26", l: "icon" },
            { n: "8", l: "border" },
          ].map((g) => (
            <div key={g.l} className="rounded-xl border border-line p-5">
              <div className="stat-number text-2xl text-ink">{g.n}</div>
              <p className="font-sans tabular-nums text-xs text-signalInk mt-1">{g.l}</p>
            </div>
          ))}
        </div>
        <p>
          Son 113 tokens organizados en cuatro grupos y, dentro de cada uno,
          por categoría semántica: canvas, surface, action, feedback,
          decorative. Cada token de acción tiene sus estados (default,
          hover, pressed, disabled), así desarrollo no tiene que adivinar qué
          color va cuando el usuario pasa el mouse. La notación con slash (/)
          sigue la de las variables de Figma.
        </p>
        <Screenshot
          src="/images/ds/tokens-color-background.png"
          alt="Tabla de tokens de color de fondo: canvas, surface y action con sus estados"
          caption="Background: canvas, surface y action, cada uno con su valor de paleta y su uso"
          width={1440}
          height={2400}
        />
        <p>
          Los tokens de texto e iconos incluyen además los pares "on": qué
          color de texto va sobre cada fondo decorativo. Así el contraste
          (AA/AAA) queda resuelto en el sistema y no depende de cada
          diseñador.
        </p>
        <Screenshot
          src="/images/ds/tokens-color-text.png"
          alt="Tabla de tokens de color de texto: primary, secondary, tertiary, placeholder, disabled, brand y link"
          caption="Text: jerarquía de texto y estados de los links"
          width={1440}
          height={1180}
        />
        <Screenshot
          src="/images/ds/tokens-color-border.png"
          alt="Tabla de tokens de color de borde: default, disabled, selected, focus e inverse"
          caption="Border: incluye el anillo de foco para la navegación con teclado"
          width={1440}
          height={990}
        />
      </CaseSection>

      <CaseSection tag="evidencia" title="El Textfield como ejemplo de profundidad">
        <p>
          En vez de documentar componentes de forma superficial, cada uno
          define anatomía, zona segura, tamaños mínimos y máximos,
          comportamiento por estado y casos de qué no hacer. El Textfield es
          el ejemplo más completo: cinco estados documentados, comportamiento
          en mobile y desktop, y reglas explícitas de qué no modificar sobre
          el componente base.
        </p>
        <TextfieldDemo />
        <p className="text-xs text-mutedLight">
          Prueba los estados: este componente reproduce las reglas reales
          de la documentación del sistema.
        </p>
        <p>
          El mismo nivel de detalle se aplica a componentes más complejos,
          como el File uploader: un componente base para copiar con sus
          variantes (un archivo, varios archivos, error), su versión mobile,
          la anatomía numerada pieza por pieza, espaciados, tamaños mínimos y
          máximos, y ejemplos de uso correcto e incorrecto.
        </p>
        <Screenshot
          src="/images/ds/file-uploader-estados.png"
          alt="Variantes del File uploader: default, un archivo subiendo, error y múltiples archivos"
          caption="File uploader: componente base con sus variantes"
          width={960}
          height={1580}
        />
        <Screenshot
          src="/images/ds/file-uploader-anatomia.png"
          alt="Anatomía numerada del componente file: icono, título, descripción, barra de progreso, botón y borde"
          caption="Anatomía: cada pieza numerada y explicada, incluidos los estados de error"
          width={1531}
          height={1000}
        />
        <Screenshot
          src="/images/ds/file-uploader-uso.png"
          alt="Uso correcto e incorrecto del ancho del File uploader en mobile"
          caption="Uso correcto e incorrecto: reglas claras para que cada célula lo aplique igual"
          width={1240}
          height={1080}
        />
      </CaseSection>

      <CaseSection tag="listo para IA" title="Documentado para personas y para una IA">
        <p>
          Un componente bien documentado le sirve igual a una persona que a
          una IA: las dos necesitan saber qué es, para qué sirve y cuándo
          no usarlo. Por eso la documentación de cada componente tiene dos
          lecturas: una para desarrollo y otra para quien diseña con el
          sistema.
        </p>
        <div className="grid sm:grid-cols-3 gap-4 not-prose">
          {[
            {
              k: "nombres",
              t: "Tokens semánticos y componentes con nombres que explican su uso, no su color.",
            },
            {
              k: "reglas",
              t: "Cuándo usar y cuándo no, anatomía y estados escritos en cada componente.",
            },
            {
              k: "figma mcp",
              t: "Conecté el sistema a herramientas de IA con Figma MCP para que lean componentes y tokens desde el archivo.",
            },
          ].map((c) => (
            <div key={c.k} className="rounded-xl border border-line p-5">
              <p className="font-sans tabular-nums text-xs text-signalInk mb-3">{c.k}</p>
              <p className="text-sm text-muted">{c.t}</p>
            </div>
          ))}
        </div>
        <p>
          En la etapa final trabajamos en alinear los nombres de Figma con los de código, para
          que una IA o un desarrollador encuentre el mismo componente con el
          mismo nombre en los dos lados.
        </p>
      </CaseSection>

      <CaseSection tag="en producto" title="El mismo sistema, dos productos distintos">
        <p>
          La prueba de que un Design System funciona no es la librería de
          Figma, sino que dos productos con lógicas de negocio distintas
          (salud y viaje) puedan compartir botones, cards y tipografía sin
          que un usuario note la diferencia entre equipos.
        </p>
        <Screenshot
          src="/images/csi-landing.png"
          alt="Landing del Seguro Complementario de Salud con comparador de 4 planes"
          caption="Landing del seguro de salud: comparador de planes construido con los componentes del sistema"
          width={1200}
          height={2400}
        />
        <Screenshot
          src="/images/viaje-landing-unificada.png"
          alt="Landing de seguro de viaje unificando Viajero Protegido y Viajero Frecuente"
          caption="Landing de seguro de viaje: mismos átomos, distinto producto y lógica de negocio"
          width={900}
          height={2200}
        />
      </CaseSection>

      <CaseSection tag="adopción" title="De la librería a producción real">
        <p>
          El sistema se mide por separado en app y web, porque cada
          plataforma avanza a su propio ritmo de adopción:
        </p>
        <div className="grid sm:grid-cols-2 gap-4 not-prose">
          <div className="rounded-xl border border-line p-5">
            <p className="font-sans tabular-nums text-xs text-signalInk mb-3">app</p>
            <p className="text-sm text-muted">
              8 fundamentos · 46 componentes diseñados · 31 en producción
              (Storybook)
            </p>
          </div>
          <div className="rounded-xl border border-line p-5">
            <p className="font-sans tabular-nums text-xs text-signalInk mb-3">web</p>
            <p className="text-sm text-muted">
              14 fundamentos · 72 componentes diseñados · 58 en producción
              (Storybook)
            </p>
          </div>
        </div>
        <p>
          Hoy las 10 células de producto trabajan con el sistema, y cerca
          del 90% de lo que construyen se apoya en él. El efecto más
          concreto se vio en las historias de usuario: como los componentes
          ya estaban resueltos, el alcance de frontend de cada historia se
          redujo, y ese tiempo se liberó para tareas de backend.
        </p>
        <p>
          La brecha entre lo diseñado y lo que ya está en producción no es un
          problema: es la señal de que el sistema sigue vivo. Se siguen
          publicando componentes; no se hizo una vez y se abandonó.
        </p>
        <p>
          La hipótesis se cumplió: el alcance de frontend de las historias se redujo y
          salud y viaje comparten el mismo comportamiento. Para la usabilidad, el
          cambio más concreto fue el contraste AA/AAA y el anillo de foco resueltos
          dentro del sistema, en vez de depender de cada diseñador.
        </p>
      </CaseSection>

      <CaseSection tag="aprendizajes" title="Lo que cambiaría si empezara de nuevo">
        <p>
          Definir el DoR y el DoD junto al equipo de desarrollo desde el
          principio, y no con componentes ya construidos, habría evitado
          retrabajo temprano. También aprendí que la adopción real no se mide
          por cuántos componentes existen en Figma, sino por cuántos llegan a
          Storybook y se usan en producto: por eso separamos ambas métricas
          en vez de mostrar un solo número inflado.
        </p>
      </CaseSection>
    </CaseLayout>
  );
}
