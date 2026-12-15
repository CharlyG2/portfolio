import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import MobileGallery from "@/components/MobileGallery";
import { HubDiagram, Rounds, Steps, Findings, Learnings } from "@/components/CaseKit";

export const metadata = pageMetadata({
  title: "Beliv: una app completa en un sprint de 3 días — Charly Gourves",
  description:
    "Diseño de Beliv, app de bienestar de BICE VIDA, en un Design Sprint de 3 días donde lideré el diseño: 8+ pantallas, prueba con usuarios y paso a desarrollo.",
  path: "/casos/beliv",
  image: "/images/museo/beliv-home.jpg",
});

// Ojo: los nombres de archivo no calzan con su contenido (onboarding/home y
// score/ranking están cruzados); los textos describen lo que se ve.
const screens = [
  { src: "/images/beliv-home.png", alt: "Pantalla de bienvenida de Beliv", caption: "onboarding" },
  { src: "/images/beliv-onboarding.png", alt: "Home de Beliv con Beliv Score, recordatorios y beneficios", caption: "home" },
  { src: "/images/beliv-salud.png", alt: "Sección salud de Beliv", caption: "salud" },
  { src: "/images/beliv-social.png", alt: "Sección social de Beliv", caption: "social" },
  { src: "/images/beliv-ranking.png", alt: "Beliv Score total y su desglose", caption: "beliv score" },
  { src: "/images/beliv-score.png", alt: "Ranking de vida activa en Beliv", caption: "vida activa" },
  { src: "/images/beliv-telesalud.png", alt: "Telesalud 360 dentro de Beliv", caption: "telesalud" },
  { src: "/images/beliv-perfil.png", alt: "Perfil y filtros de contenido de Beliv", caption: "perfil / filtros" },
];

const TEAM = [
  { n: 1, l: "Design Lead (yo)" },
  { n: 2, l: "Product" },
  { n: 2, l: "Desarrollo" },
  { n: 1, l: "Head UX" },
  { n: 1, l: "Technical Lead" },
  { n: 1, l: "Research" },
  { n: 1, l: "Data Science" },
];

function Team() {
  const total = TEAM.reduce((a, t) => a + t.n, 0);
  return (
    <figure className="not-prose rounded-2xl border border-line bg-surface p-5 md:p-7">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] text-signalInk">Equipo del sprint</p>
        <p className="font-serif text-2xl font-semibold tabular-nums text-ink">{total} personas</p>
      </div>
      <ul className="mt-5 flex flex-wrap gap-2">
        {TEAM.map((t, i) => (
          <li key={t.l} className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-sm ${i === 0 ? "bg-ink text-paper" : "border border-line bg-paper text-ink"}`}>
            <span aria-hidden="true" className="flex gap-1">
              {Array.from({ length: t.n }).map((_, k) => (
                <span key={k} className={`h-2.5 w-2.5 rounded-full ${i === 0 ? "bg-[#5FE3D0]" : "bg-rust"}`} />
              ))}
            </span>
            {t.n > 1 ? `${t.n} · ` : ""}{t.l}
          </li>
        ))}
      </ul>
    </figure>
  );
}

export default function BelivCase() {
  return (
    <CaseLayout slug="beliv">
      <CaseHeader
        eyebrow="caso 04 · beliv"
        title="Beliv: de un sprint de 3 días a una app validada y desarrollada"
        tldr="Lideré el diseño de Beliv, la app de bienestar interna de BICE VIDA, en un Design Sprint de 3 días: rápido y con el menor costo posible."
        stats={[
          { n: "3", l: "días de sprint" },
          { n: "8+", l: "pantallas de producto diseñadas" },
          { n: "9", l: "personas en un equipo multidisciplinario" },
        ]}
        summary={[
          { k: "Problema", t: "Validar una app de bienestar completa sin el costo de un desarrollo largo." },
          { k: "Lo que hice", t: "Lideré el diseño del sprint: research, benchmark, MVP con desarrollo y pruebas con usuarios." },
          { k: "Resultado", t: "Validada con ~5 personas, pasó a producción y se repartió entre varias células." },
        ]}
        meta="Rol: Design Lead del sprint · Equipo: 2 product, 2 desarrolladores, head UX, technical lead, research y data science"
      />

      <CaseSection
        wide
        tag="proceso"
        title="Del problema a producción"
        lead="La restricción de tiempo y costo definió el proceso: llegar a algo suficientemente sólido para decidir si pasaba a desarrollo."
      >
        <Steps
          cols={4}
          items={[
            { icon: "list", t: "Entender", d: "La problemática, la necesidad y los hallazgos que ya existían." },
            { icon: "globe", t: "Research y benchmark", d: "De acuerdo con lo que estábamos diseñando." },
            { icon: "flow", t: "MVP con desarrollo", d: "Levantado junto al equipo de desarrollo." },
            { icon: "shield", t: "Pruebas", d: "Accesibilidad y funcionalidad, antes de salir." },
          ]}
        />
        <Team />
      </CaseSection>

      <CaseSection
        wide
        tag="decisiones"
        title="Un home organizado por hábito, no por menú"
        lead="La app se organiza en lo que compone el bienestar de una persona, y su corazón es un solo indicador: el Beliv Score."
      >
        <HubDiagram
          inputsLabel="El score combina"
          inputs={[
            { icon: "shield", t: "Salud preventiva" },
            { icon: "chat", t: "Reflexión" },
            { icon: "heart", t: "Vida activa" },
          ]}
          hub={{ icon: "check", t: "Beliv Score", d: "Un solo número para ver el progreso", tag: "corazón del producto" }}
          outputsLabel="Secciones completas del home"
          outputs={[
            { icon: "heart", t: "Salud", d: "Incluye telesalud" },
            { icon: "flow", t: "Vida activa", d: "Con ranking" },
            { icon: "chat", t: "Social" },
            { icon: "coin", t: "Beneficios" },
          ]}
        />
        <p className="font-sans tabular-nums text-xs text-mutedLight">
          Hipótesis: ver un progreso constante motiva el uso diario, el mismo patrón de las apps de hábitos aplicado al bienestar corporativo.
        </p>
        <MobileGallery images={screens} />
      </CaseSection>

      <CaseSection
        wide
        tag="validación"
        title="Probado con quienes la iban a usar"
        lead="Como era una app interna, la probamos con ejecutivas y stakeholders de negocio."
      >
        <Findings
          items={[
            { icon: "headset", t: "~5 personas probaron el MVP: ejecutivas y stakeholders de negocio.", src: "pruebas con usuarios" },
            { icon: "coin", t: "Lo más importante: los beneficios tenían que estar visibles según el sector de cada persona.", src: "pruebas con usuarios" },
            { icon: "list", t: "El Design System hizo posible cubrir tantas pantallas en 3 días sin perder consistencia.", src: "proceso del sprint" },
          ]}
        />
      </CaseSection>

      <CaseSection
        wide
        tag="resultado"
        title="Del sprint a producto real"
        lead="Lo diseñado en esos 3 días siguió vivo: más adelante, la empresa integró Beliv dentro de otra de sus plataformas internas."
      >
        <Rounds
          items={[
            { k: "Sprint", t: "3 días", d: "De la idea al MVP probado." },
            { k: "Validación", t: "~5 personas", d: "Ejecutivas y stakeholders de negocio." },
            { k: "Producción", t: "Tareas repartidas", d: "Entre varias células, para que ninguna absorbiera todo el trabajo." },
          ]}
          result={{ k: "Hoy", t: "Integrada en otra plataforma", d: "Beliv sigue vivo como parte de un producto más grande." }}
        />
      </CaseSection>

      <CaseSection wide tag="aprendizajes" title="Diseñar bajo restricción real de negocio">
        <Learnings
          items={[
            { t: "La restricción obliga a decidir con el criterio disponible.", d: "Sin presión de tiempo y costo, habríamos iterado mucho más el Beliv Score o el home. Es una habilidad distinta, e igual de necesaria en producto real." },
            { t: "Un sistema listo de antemano hace viable un sprint así.", d: "Apoyarme en componentes, tipografía y patrones ya validados fue lo que permitió cubrir tantas pantallas en tan poco tiempo." },
          ]}
        />
      </CaseSection>
    </CaseLayout>
  );
}
