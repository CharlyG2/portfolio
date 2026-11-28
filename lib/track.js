// Eventos propios del portafolio (abrir una obra, bajar el CV, contactar).
// Van a Google Analytics 4 si está configurado; si no, no hacen nada.
export function track(name, params = {}) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", name, params);
  } catch {}
}
