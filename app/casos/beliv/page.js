import { pageMetadata } from "@/lib/seo";
import CaseLayout, { CaseHeader, CaseSection } from "@/components/CaseLayout";
import MobileGallery from "@/components/MobileGallery";

export const metadata = pageMetadata({
  title: "Beliv: una app completa en un sprint de 3 días — Charly Gourves",
  description:
    "Diseño de Beliv, app de bienestar de BICE VIDA, en un Design Sprint de 3 días donde lideré el diseño: 8+ pantallas, prueba con usuarios y paso a desarrollo.",
  path: "/casos/beliv",
  image: "/images/museo/beliv-home.jpg",
});

const screens = [
  { src: "/images/beliv-onboarding.png", alt: "Onboarding de Beliv", caption: "onboarding" },
  { src: "/images/beliv-home.png", alt: "Home de la app Beliv", caption: "home" },
  { src: "/images/beliv-salud.png", alt: "Sección salud de Beliv", caption: "salud" },
  { src: "/images/beliv-social.png", alt: "Sección social de Beliv", caption: "social" },
  { src: "/images/beliv-score.png", alt: "Beliv Score, indicador de bienestar", caption: "beliv score" },
  { src: "/images/beliv-ranking.png", alt: "Ranking y vida activa en Beliv", caption: "vida activa" },
  { src: "/images/beliv-telesalud.png", alt: "Telesalud 360 dentro de Beliv", caption: "telesalud" },
  { src: "/images/beliv-perfil.png", alt: "Perfil y filtros de contenido de Beliv", caption: "perfil / filtros" },
];

export default function BelivCase() {
  return (
    <CaseLayout slug="beliv">
      <CaseHeader
        eyebrow="caso 04 · beliv"
        title="Beliv: de un sprint de 3 días a una app validada y desarrollada"
        tldr="BICE VIDA necesitaba una app de bienestar propia, rápido y con el menor costo posible. Lideré el equipo de diseño en un Design Sprint de 3 días: de la idea a las pantallas completas de onboarding, home, salud, social, gamificación y telesalud."
        stats={[
          { n: "3", l: "días de sprint" },
          { n: "8+", l: "pantallas de producto diseñadas" },
        ]}
        meta="Rol: Design Lead del sprint · Equipo multidisciplinario: desarrolladores, PO, agilistas y leads"
      />

      <CaseSection tag="contexto" title="Bienestar, no solo seguros">
        <p>
          BICE VIDA quería ofrecer algo más allá de pólizas: una app propia
          de bienestar donde las personas pudieran cuidar su salud física,
          mental y social en un mismo lugar: Beliv. El desafío no era solo
          de diseño, sino de tiempo y presupuesto: había que validar el
          concepto completo sin el costo de un desarrollo largo.
        </p>
      </CaseSection>

      <CaseSection tag="restricción" title="3 días, el menor gasto posible">
        <p>
          La restricción definió el proceso completo: nada de iteraciones
          largas ni research extenso. El objetivo era llegar a pantallas
          suficientemente sólidas para decidir si el proyecto pasaba a
          desarrollo. Un sprint de diseño clásico, comprimido al máximo.
        </p>
        <p>
          Comprimido no quiere decir sin hipótesis. La central fue que si la persona
          ve su progreso en un solo número, el Beliv Score, tendrá un motivo para
          volver todos los días.
        </p>
      </CaseSection>

      <CaseSection tag="decisiones" title="Un home organizado por hábito, no por menú">
        <p>
          En vez de un home genérico, la app se organiza en las categorías
          que realmente componen el bienestar de una persona: Salud, Vida
          activa, Social y Beneficios, cada una con su propia sección
          completa y no solo un acceso directo.
        </p>
        <p>
          El corazón del producto es el <strong>Beliv Score</strong>: un
          indicador único que combina salud preventiva, reflexión y vida
          activa en un solo número, pensado para dar una sensación de
          progreso constante y motivar el uso diario. Es el mismo patrón de
          las apps de hábitos, aplicado al bienestar corporativo.
        </p>
        <MobileGallery images={screens} />
      </CaseSection>

      <CaseSection tag="proceso" title="Reutilizar en vez de inventar">
        <p>
          Con solo 3 días, apoyarme en decisiones ya validadas del Design
          System de BICE VIDA (componentes, tipografía, patrones de tarjeta)
          fue lo que hizo posible cubrir tantas pantallas sin sacrificar
          consistencia. Tener el sistema listo de antemano hizo viable un
          sprint así.
        </p>
      </CaseSection>

      <CaseSection tag="resultado" title="Del sprint a producto real">
        <p>
          Después del sprint, la app se probó con usuarios y pasó a
          desarrollo. Más adelante, la empresa integró Beliv dentro de otra
          de sus plataformas internas, así que lo diseñado en esos 3 días
          siguió vivo como parte de un producto más grande.
        </p>
      </CaseSection>

      <CaseSection tag="aprendizajes" title="Diseñar bajo restricción real de negocio">
        <p>
          Sin la presión de tiempo y costo, probablemente hubiéramos
          iterado mucho más el Beliv Score o la estructura del home. La
          restricción obligó a decidir rápido con el criterio disponible:
          una habilidad distinta a la de un proyecto sin límite de tiempo, e
          igual de necesaria en producto real.
        </p>
      </CaseSection>
    </CaseLayout>
  );
}
