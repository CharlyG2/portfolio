"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Sello "este portafolio se mide": lee /api/metricas (GA4, cacheado una hora).
// Con poco tráfico no muestra el conteo de visitas: muestra la calidad de la
// atención (tiempo promedio, países), que se ve bien con 20 o con 2.000.
// Sin datos todavía, queda solo el sello de que el sitio está medido.
const MIN_VISITORS = 100;

const COPY = {
  es: {
    live: "En vivo",
    visits: (n) => `${n} visitas`,
    countries: (n) => `${n} países`,
    time: (s) => `${s} por visita`,
    days: "últimos 30 días",
    measured: "Este portafolio se mide con GA4 y Vercel Analytics",
    how: "Cómo lo mido",
    locale: "es-CL",
  },
  en: {
    live: "Live",
    visits: (n) => `${n} visits`,
    countries: (n) => `${n} countries`,
    time: (s) => `${s} per visit`,
    days: "last 30 days",
    measured: "This portfolio is measured with GA4 and Vercel Analytics",
    how: "How I measure it",
    locale: "en-US",
  },
};

function duration(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m ? `${m} min${s >= 10 ? ` ${s} s` : ""}` : `${s} s`;
}

export function useSiteMetrics() {
  const [data, setData] = useState(null);
  useEffect(() => {
    let alive = true;
    fetch("/api/metricas")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => alive && setData(d))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return data;
}

export function metricParts(data, lang = "es") {
  const t = COPY[lang];
  if (!data?.configured || data.error) return [];
  const parts = [];
  if (data.visitors >= MIN_VISITORS) parts.push(t.visits(data.visitors.toLocaleString(t.locale)));
  if (data.countries >= 2) parts.push(t.countries(data.countries));
  if (data.avgSeconds >= 20) parts.push(t.time(duration(data.avgSeconds)));
  return parts;
}

// tone "dark": vidrio oscuro del museo / portada de /express
export default function SiteMetrics({ lang = "es", className = "", plain = false }) {
  const t = COPY[lang];
  const data = useSiteMetrics();
  const parts = metricParts(data, lang);
  const live = parts.length > 0;

  return (
    <Link
      href="/casos/este-portafolio#medicion"
      className={`press group inline-flex max-w-full items-center gap-2.5 text-[11px] md:text-xs text-paper/85 ${
        // plain: sin cápsula, como una línea de texto (portada del museo)
        plain ? "min-h-[28px] hover:text-paper" : "rounded-full border border-white/15 bg-[#14110e]/70 backdrop-blur-md pl-3 pr-3.5 py-1.5 min-h-[34px] hover:border-white/40 hover:bg-[#14110e]/90"
      } ${className}`}
    >
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="absolute inset-0 rounded-full bg-[#5FE3D0] opacity-60 motion-safe:animate-ping" />
        <span className="relative h-2 w-2 rounded-full bg-[#5FE3D0]" />
      </span>
      {live ? (
        <span className="min-w-0 truncate">
          <span className="font-sans tabular-nums text-[10px] md:text-[11px] uppercase tracking-[0.1em] text-[#8FE9DA]">{t.live}</span>
          <span className="text-paper/40"> · </span>
          {parts.map((p, i) => (
            // en celular caben dos datos; el tercero se ve desde sm
            <span key={p} className={i > 1 ? "hidden sm:inline" : ""}>
              {i > 0 && <span className="text-paper/40"> · </span>}
              <span className="tabular-nums text-paper">{p}</span>
            </span>
          ))}
          <span className="hidden sm:inline text-paper/60"> · {t.days}</span>
        </span>
      ) : (
        <span className="min-w-0 truncate">{t.measured}</span>
      )}
      <span className="hidden md:inline shrink-0 text-[#8FE9DA] underline-offset-[3px] group-hover:underline">
        {t.how}
      </span>
      <span aria-hidden="true" className="shrink-0 text-[#8FE9DA] transition-transform duration-base group-hover:translate-x-0.5">→</span>
    </Link>
  );
}
