"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Reveal, { RevealGroup } from "./Reveal";
import { EASE, DUR } from "@/lib/motion";

const colorMap = {
  signal: { bg: "bg-signal", border: "border-signal/30", text: "text-signalInk", groupHover: "group-hover:text-signalInk", tag: "bg-signal/10 text-signalInk" },
  mint: { bg: "bg-mint", border: "border-mint/30", text: "text-mintInk", groupHover: "group-hover:text-mintInk", tag: "bg-mint/10 text-mintInk" },
  amber: { bg: "bg-amber", border: "border-amber/30", text: "text-amberInk", groupHover: "group-hover:text-amberInk", tag: "bg-amber/10 text-amberInk" },
  rose: { bg: "bg-rose", border: "border-rose/30", text: "text-roseInk", groupHover: "group-hover:text-roseInk", tag: "bg-rose/10 text-roseInk" },
};

const cases = [
  {
    slug: "design-system",
    color: "signal",
    role: "Product Designer · BICE VIDA · Chile",
    industries: "Insurtech · Design Systems",
    title: "Un solo lenguaje para 10 equipos: el primer Design System de BICE VIDA",
    impactStat: "10", impactLabel: "células de producto lo usaban",
    secondaryStat: "~90% de los componentes que usaban eran del DS",
    tags: ["Design System", "Liderazgo", "Listo para IA"],
    thumb: "/images/csi-landing.png",
    proof: "component-states",
  },
  {
    slug: "landing-viajes",
    color: "mint",
    role: "Product Designer · BICE VIDA · Chile",
    industries: "Insurtech · Viajes",
    title: "Dos seguros de viaje en una sola landing",
    impactStat: "+2%", impactLabel: "contratación (relativo)",
    secondaryStat: "+16% visitas",
    tags: ["Landing", "Research", "Conversión"],
    thumb: "/images/viaje-landing-unificada.png",
  },
  {
    slug: "funnel-csi",
    color: "amber",
    role: "Product Designer · BICE VIDA · Chile",
    industries: "Insurtech · Salud",
    title: "De 10 a 8 pasos en la contratación del seguro de salud",
    impactStat: "−12%", impactLabel: "abandono",
    secondaryStat: "+2% contratación",
    tags: ["Funnel", "Usuarios sintéticos · IA", "Datos"],
    thumb: null,
    proof: "steps",
  },
  {
    slug: "beliv",
    color: "rose",
    role: "Design Lead (sprint) · BICE VIDA · Chile",
    industries: "Bienestar · App móvil",
    title: "Beliv: una app de bienestar diseñada en 3 días",
    impactStat: "3 días", impactLabel: "de sprint, luego probada con usuarios y llevada a desarrollo",
    tags: ["App móvil", "Design Sprint", "Liderazgo"],
    thumb: "/images/beliv-home.png",
  },
  {
    slug: "chatbot",
    color: "signal",
    role: "Product Designer · BICE VIDA · Chile",
    industries: "Insurtech · IA conversacional",
    title: "Un asistente con IA que ayuda a elegir seguro",
    impactStat: "1.058", impactLabel: "conversaciones en un mes",
    secondaryStat: "90% resueltas por el bot",
    tags: ["Chatbot", "IA", "Datos"],
    thumb: null,
  },
];

// Proyecto personal: va aparte de los casos con resultados porque todavía
// no tiene métricas (no se inventan).
const personalCase = {
  slug: "pidohora",
  title: "PidoHora: una app para pedir hora sin llamar ni esperar",
  description:
    "Mi proyecto personal. La diseño y la construyo con IA: design system en Figma por MCP, agentes de diseño y una agenda para el negocio.",
  tags: ["Producto propio", "Figma MCP", "Agentes de IA"],
  thumb: "/images/pidohora/app-inicio.jpg",
};

const bonusCase = {
  slug: "este-portafolio",
  color: "amber",
  title: "Bonus: así construí este portafolio",
  description: "Con Claude, Cursor y GitHub Desktop, sin escribir una línea de código desde cero.",
};

// Prueba real #1: los pasos del funnel, tachándose en vivo — no un tooltip,
// el resultado del caso ocurriendo frente a tus ojos.
function StepsProof({ hovered }) {
  return (
    <p className="font-sans tabular-nums text-xs mt-1.5" aria-live="polite">
      <span
        className={`transition-colors duration-base ${hovered ? "line-through decoration-amberInk/60 text-mutedLight" : "text-muted"}`}
      >
        10 pasos
      </span>
      <AnimatePresence>
        {hovered && (
          <motion.span
            className="inline-block text-amberInk ml-1.5"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -4, transition: { duration: DUR.fast } }}
            transition={{ duration: DUR.base, ease: EASE }}
          >
            → 8 pasos
          </motion.span>
        )}
      </AnimatePresence>
    </p>
  );
}

// Prueba real #2: un botón real ciclando default → hover → disabled — el
// mismo tipo de estado que documenta el Design System, no una ilustración.
function ComponentStatesProof({ hovered }) {
  const states = ["default", "hover", "disabled"];

  return (
    <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
      {states.map((s, idx) => (
        <motion.span
          key={s}
          className="font-sans tabular-nums text-[10px] px-2 py-1 rounded border"
          animate={
            hovered
              ? {
                  borderColor: idx === 0 ? "#3D5AFE" : "rgba(43,36,29,0.14)",
                  backgroundColor: idx === 0 ? "#3D5AFE" : "transparent",
                  color: idx === 0 ? "#FFFFFF" : "#6E6457",
                }
              : { borderColor: "rgba(43,36,29,0.14)", backgroundColor: "transparent", color: "#6E6457" }
          }
          transition={{ duration: 0.4, delay: hovered ? idx * 0.35 : 0, ease: EASE, repeat: hovered ? Infinity : 0, repeatDelay: 0.7, repeatType: "loop" }}
        >
          {s}
        </motion.span>
      ))}
    </div>
  );
}

export default function CaseIndex() {
  const [hoveredSlug, setHoveredSlug] = useState(null);

  return (
    <section id="casos" className="py-24 md:py-32 border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Reveal>
          <p className="eyebrow text-rust mb-4">trabajo</p>
          <h2 className="font-serif font-medium text-2xl md:text-3xl text-ink max-w-xl">
            Cinco proyectos en BICE VIDA y uno propio en curso. En cada uno, el problema de negocio, lo que hice y lo que cambió.
          </h2>
        </Reveal>

        <RevealGroup className="mt-12 divide-y divide-line border-y border-line">
          {cases.map((c, i) => {
            const colors = colorMap[c.color];
            const hovered = hoveredSlug === c.slug;
            return (
              <Reveal key={c.slug}>
                <Link
                  href={`/casos/${c.slug}`}
                  onMouseEnter={() => setHoveredSlug(c.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  className="group grid md:grid-cols-[1fr_auto] items-center gap-6 py-8 md:py-10 cursor-pointer"
                >
                  <div>
                    <p className="font-sans tabular-nums text-xs text-mutedLight mb-2">
                      {c.role} <span className="mx-1">|</span> {c.industries}
                    </p>
                    <h3
                      className={`font-serif font-medium text-2xl md:text-3xl text-ink mb-4 transition-colors duration-base ${colors.groupHover}`}
                    >
                      {c.title}
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-1">
                      {c.tags.map((t) => (
                        <span
                          key={t}
                          className={`text-[11px] font-sans tabular-nums px-2.5 py-1 rounded-full ${colors.tag}`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className={`inline-flex items-center gap-1.5 mt-3 font-sans tabular-nums text-xs ${colors.text}`}>
                      Ver caso
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-base group-hover:translate-x-1.5"
                      >
                        →
                      </span>
                    </span>
                  </div>

                  <div className="flex items-center gap-6 justify-self-start md:justify-self-end">
                    {c.thumb && (
                      <div className="hidden sm:block relative w-16 h-28 rounded-lg overflow-hidden border-2 border-white shadow-lg shrink-0 transition-[transform,box-shadow] duration-slow ease-out-expo group-hover:-translate-y-1 group-hover:rotate-[-3deg] group-hover:shadow-xl">
                        <Image
                          src={c.thumb}
                          alt=""
                          fill
                          className="object-cover object-top transition-transform duration-slow ease-out-expo group-hover:scale-[1.06]"
                          sizes="64px"
                        />
                      </div>
                    )}
                    <div className="text-left md:text-right shrink-0">
                      <div
                        className="font-serif font-semibold tracking-[-0.02em] tabular-nums transition-transform duration-slow ease-out-expo origin-left md:origin-right group-hover:scale-[1.04]"
                        style={{ fontSize: "clamp(2.2rem, 5vw, 3.2rem)" }}
                      >
                        <span className={colors.text}>{c.impactStat}</span>
                      </div>
                      <p className="text-xs text-muted mt-1 max-w-[160px]">
                        {c.impactLabel}
                      </p>
                      {c.secondaryStat && (
                        <p className="text-[11px] text-mutedLight mt-0.5 max-w-[160px]">
                          {c.secondaryStat}
                        </p>
                      )}
                      {c.proof === "steps" && <StepsProof hovered={hovered} />}
                      {c.proof === "component-states" && (
                        <ComponentStatesProof hovered={hovered} />
                      )}
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </RevealGroup>

        {/* proyecto personal en progreso */}
        <Reveal delay={0.15}>
          <Link
            href={`/casos/${personalCase.slug}`}
            className="press group mt-10 grid sm:grid-cols-[1fr_auto] items-center gap-6 rounded-2xl border border-line bg-surface p-6 md:p-8 hover:border-ink/30 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgba(34,29,24,0.35)]"
          >
            <div>
              <p className="inline-flex items-center gap-2 font-sans tabular-nums text-xs text-amberInk">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-amber opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
                </span>
                Proyecto personal · en progreso
              </p>
              <h3 className="font-serif font-medium text-xl md:text-2xl text-ink mt-3 transition-colors duration-base group-hover:text-amberInk">
                {personalCase.title}
              </h3>
              <p className="text-sm text-muted mt-2 max-w-xl leading-relaxed">{personalCase.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {personalCase.tags.map((t) => (
                  <span key={t} className="text-[11px] font-sans tabular-nums px-2.5 py-1 rounded-full bg-amber/10 text-amberInk">
                    {t}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 mt-4 font-sans tabular-nums text-xs text-amberInk">
                Ver proyecto
                <span aria-hidden="true" className="inline-block transition-transform duration-base group-hover:translate-x-1.5">→</span>
              </span>
            </div>
            <div className="hidden sm:block relative w-20 h-36 rounded-xl overflow-hidden border-2 border-white shadow-lg shrink-0 transition-[transform,box-shadow] duration-slow ease-out-expo group-hover:-translate-y-1 group-hover:rotate-[-3deg] group-hover:shadow-xl">
              <Image src={personalCase.thumb} alt="" fill className="object-cover object-top" sizes="80px" />
            </div>
          </Link>
        </Reveal>

        {/* bonus card — separada del grid principal, peso visual menor a propósito */}
        <Reveal delay={0.3}>
          <Link
            href={`/casos/${bonusCase.slug}`}
            className="press mt-8 flex items-center gap-4 rounded-xl border border-line px-5 py-4 hover:border-amber/50 hover:bg-surface group max-w-xl"
          >
            <span className="font-sans tabular-nums text-[10px] uppercase tracking-widest text-amberInk shrink-0">
              Bonus
            </span>
            <span className="text-sm text-muted group-hover:text-ink transition-colors">
              {bonusCase.title.replace("Bonus: ", "")} — {bonusCase.description}
            </span>
            <span className="ml-auto font-sans tabular-nums text-xs text-amberInk shrink-0 transition-transform duration-base group-hover:translate-x-1">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
