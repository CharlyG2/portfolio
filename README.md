# Portfolio — Charly Gourves

Next.js 14 + Tailwind + Framer Motion. Escrito para que lo abras en Cursor,
lo revises y lo publiques en Vercel sin fricción.

## Cómo abrirlo en Cursor

1. Descomprime esta carpeta.
2. Ábrela en Cursor (`Archivo → Abrir carpeta`).
3. En la terminal integrada de Cursor:
   ```
   npm install
   npm run dev
   ```
4. Abre `http://localhost:3000` — ahí ves el sitio en vivo mientras lo editas.

## Cómo publicarlo (Vercel, gratis)

1. Crea una cuenta en [vercel.com](https://vercel.com) (puedes usar tu cuenta de GitHub).
2. Sube esta carpeta a un repositorio de GitHub (Cursor tiene un botón de
   "Publish to GitHub" integrado, o puedes usar `git init` manualmente).
3. En Vercel: "Add New Project" → conecta el repo → Deploy.
   No hay que configurar nada más, Vercel detecta que es Next.js solo.
4. Cada vez que subas un cambio a GitHub, Vercel lo publica automáticamente.

## Qué está listo

- Home completa: hero, principios, índice de casos, trayectoria, contacto.
- Caso de estudio completo: **Design System de BICE VIDA**
  (`/casos/design-system`), con componente Textfield interactivo real.

## Qué falta (marcado como "en construcción" en el sitio)

- Caso 2: Funnel de contratación CSI — falta el material de las pantallas
  antes/después de reducir de 10 a 8 pasos.
- Caso 3: Renovación IMTT-207 — falta el material de los mockups /
  pantallas del flujo de renovación.

Cuando tengas ese material, dile a Claude "tengo el material del funnel /
IMTT-207" y seguimos construyendo esos casos con el mismo sistema de
componentes (`CaseLayout`, `CaseHeader`, `CaseSection`) que ya está armado
en `/components`.

## Estructura

```
app/
  layout.js          → fuentes (Fraunces + Inter) + metadata global
  page.js             → home
  globals.css         → tokens de color/tipografía
  casos/
    design-system/page.js
components/
  Nav, Hero, Principles, CaseIndex, Trajectory, Footer
  SystemGraph.jsx      → el gráfico animado de átomo→página (elemento de marca)
  TextfieldDemo.jsx     → componente interactivo del caso Design System
  CaseLayout.jsx        → header + secciones reutilizables para cada caso
```

## Sistema de diseño del sitio (tokens)

- **Colores:** `ink` #0B0E14 (fondo), `signal` #3D5AFE (acento primario),
  `amber` #FFB020 (acento secundario, poco uso), `paper` texto claro,
  `muted` texto secundario. Definidos en `tailwind.config.js`.
- **Tipografía:** dos familias, como en un producto real. Fraunces
  (`font-serif`, variable con eje óptico) para títulos, cifras y el museo;
  Inter (`font-sans`) para cuerpo, interfaz, etiquetas y datos, con cifras
  tabulares (`tabular-nums`). La jerarquía sale del peso, el tamaño y el
  tracking; no se agregan familias nuevas.
- **Movimiento:** Framer Motion para reveals al hacer scroll y para el
  gráfico animado del hero. Nada decorativo — cada animación construye el
  gráfico de átomo→página o revela contenido, no hay efectos sueltos.

## Medición

- **Vercel Web Analytics**: `@vercel/analytics` en `app/layout.js` (se activa en Vercel → Analytics).
- **Google Analytics 4**: propiedad `G-G3W7CR1VSL` (`components/Analytics.jsx`). Eventos propios: `abrir_obra` y `contacto`.
- **Sello "En vivo"** (`components/SiteMetrics.jsx`): lee `/api/metricas`, que consulta la GA4 Data API con una cuenta de servicio de solo lectura.
  - `GA4_SERVICE_ACCOUNT`: el JSON completo de la clave (variable de entorno en Vercel; nunca en el repo).
  - `GA4_PROPERTY_ID`: opcional, por defecto `566311923`.
  - Si la ruta responde `{"configured":false,"reason":"missing"|"invalid"}`, falta la variable o su contenido no es el JSON de la clave.

## Asistente para reclutadores

- **Chat** (`components/RecruiterChat.jsx`): burbuja "¿Eres reclutador?" en la portada y botón en todo el sitio. Eventos GA4: `chat_abrir` y `chat_pregunta`.
- **`/api/chat`**: responde con Claude Haiku 5.5 usando solo el texto publicado de `/express` y los casos (`lib/chat-knowledge.js`).
  - `ANTHROPIC_API_KEY`: variable de entorno en Vercel (nunca en el repo). Al agregarla o cambiarla hay que volver a publicar.
  - `GET /api/chat` responde `{"configured":true|false}`. Sin llave, el chat muestra correo, WhatsApp y LinkedIn.
  - El tope de gasto real es el límite mensual en la consola de Anthropic; la ruta además frena por IP (15 preguntas cada 10 min, 60 al día).
