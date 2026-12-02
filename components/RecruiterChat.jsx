"use client";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/lib/profile";
import { CASE_ORDER } from "@/lib/cases";
import { track } from "@/lib/track";
import { DUR, EASE } from "@/lib/motion";

// Asistente para reclutadores: una burbuja invita a preguntar y el chat
// responde con lo que está en el portafolio (ver app/api/chat/route.js).

const MINT = "#5FE3D0";
const SEEN_KEY = "chat-invite-visto";
// Invitación grande al entrar a la portada: apagada a pedido de Charles
// (dic. 2026). Queda solo la burbuja; cambia a true para volver a mostrarla.
const SHOW_INVITE = false;

const COPY = {
  es: {
    inviteTitle: "¿Buscas a alguien para tu equipo?",
    inviteText: "Pregúntame por la experiencia, los casos o la disponibilidad de Charly.",
    inviteCta: "Preguntar",
    hover: "Pregúntale a la IA por Charly",
    dismiss: "Cerrar invitación",
    open: "Abrir asistente para reclutadores",
    close: "Cerrar asistente",
    title: "Asistente de Charly",
    subtitle: "Con IA · basado en este portafolio",
    hello:
      "Hola, soy el asistente del portafolio de Charly. Respondo con lo que está en este sitio: experiencia, casos y disponibilidad. Para algo puntual, escríbele directo.",
    suggestions: [
      "¿Qué experiencia tiene?",
      "¿Está disponible?",
      "Cuéntame del chatbot de BICE VIDA",
    ],
    placeholder: "Escribe tu pregunta…",
    send: "Enviar",
    thinking: "Escribiendo",
    disclaimer: "Respuestas generadas con IA a partir del portafolio. Para algo puntual, escríbele a Charly.",
    offline:
      "El asistente se está terminando de configurar. Mientras tanto, puedes escribirle directo a Charly:",
    errors: {
      rate_limited: "Hiciste muchas preguntas seguidas. Espera unos minutos y vuelve a intentarlo, o escríbele directo a Charly:",
      too_long: "Tu mensaje es muy largo. Prueba con una versión más corta (hasta 800 caracteres).",
      default: "No pude responder esta vez. Puedes intentarlo de nuevo o escribirle directo a Charly:",
    },
    tooLong: (n) => `${n}/800`,
  },
  en: {
    inviteTitle: "Are you a recruiter?",
    inviteText: "Ask me about Charly: experience, case studies and availability.",
    inviteCta: "Ask",
    hover: "Ask the AI about Charly",
    dismiss: "Dismiss",
    open: "Open recruiter assistant",
    close: "Close assistant",
    title: "Charly's assistant",
    subtitle: "AI · based on this portfolio",
    hello:
      "Hi. I'm the AI assistant of Charly's portfolio. Ask me about his experience, case studies or availability, and I'll answer with what's on the site.",
    suggestions: [
      "What's his experience?",
      "Is he available?",
      "Tell me about the BICE VIDA chatbot",
    ],
    placeholder: "Type your question…",
    send: "Send",
    thinking: "Typing",
    disclaimer: "AI-generated answers based on the portfolio. For anything specific, contact Charly.",
    offline: "The assistant is still being set up. In the meantime, you can reach Charly directly:",
    errors: {
      rate_limited: "Too many questions in a row. Wait a few minutes and try again, or contact Charly directly:",
      too_long: "Your message is too long. Try a shorter version (up to 800 characters).",
      default: "I couldn't answer this time. Try again or contact Charly directly:",
    },
    tooLong: (n) => `${n}/800`,
  },
};

const CONTACTS = [
  { href: `mailto:${PROFILE.email}`, label: "Correo", labelEn: "Email" },
  { href: PROFILE.whatsapp, label: "WhatsApp", labelEn: "WhatsApp", ext: true },
  { href: PROFILE.linkedin, label: "LinkedIn", labelEn: "LinkedIn", ext: true },
];

// ---------- Texto con formato mínimo: **negrita**, listas, enlaces ----------
const TOKEN =
  /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+|\/(?:casos\/[a-z0-9-]+|express)(?:#[a-z0-9-]+)?)/gi;

// las rutas se muestran con el nombre del caso, no como URL
function pathLabel(path) {
  const slug = path.match(/^\/casos\/([a-z0-9-]+)/i)?.[1];
  const c = slug && CASE_ORDER.find((x) => x.slug === slug);
  if (c) return `${c.title} →`;
  return path.startsWith("/express") ? "Versión rápida del portafolio →" : path;
}

function Inline({ text }) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const raw = m[0];
    if (m.index > last) out.push(text.slice(last, m.index));
    // no arrastrar el punto final de una oración dentro del enlace
    const tok = raw.replace(/[.,;:]+$/, "");
    const tail = raw.slice(tok.length);
    // una ruta solo es enlace si va suelta (no dentro de otra palabra o URL)
    if (tok.startsWith("/") && m.index > 0 && !/[\s(]/.test(text[m.index - 1])) {
      out.push(raw);
      last = m.index + raw.length;
      continue;
    }
    if (tok.startsWith("**")) out.push(<strong key={m.index} className="font-semibold text-ink">{tok.slice(2, -2)}</strong>);
    else if (tok.includes("@") && !tok.startsWith("http"))
      out.push(<a key={m.index} href={`mailto:${tok}`} className="underline decoration-ink/30 underline-offset-2 hover:decoration-ink">{tok}</a>);
    else
      out.push(
        <a
          key={m.index}
          href={tok}
          {...(tok.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="underline decoration-ink/30 underline-offset-2 hover:decoration-ink"
        >
          {tok.startsWith("/") ? pathLabel(tok) : tok.replace(/^https?:\/\/(www\.)?/, "")}
        </a>
      );
    if (tail) out.push(tail);
    last = m.index + raw.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Rich({ text }) {
  const blocks = [];
  let list = null;
  text.split("\n").forEach((line, i) => {
    const item = line.match(/^\s*(?:[-•*]|\d+[.)])\s+(.*)/);
    if (item) {
      if (!list) blocks.push((list = { type: "ul", items: [] }));
      list.items.push(item[1]);
    } else {
      list = null;
      if (line.trim()) blocks.push({ type: "p", text: line.replace(/^#+\s*/, "") });
    }
  });
  return blocks.map((b, i) =>
    b.type === "ul" ? (
      <ul key={i} className="space-y-1 pl-4 list-disc marker:text-ink/40">
        {b.items.map((it, j) => (
          <li key={j}><Inline text={it} /></li>
        ))}
      </ul>
    ) : (
      <p key={i}><Inline text={b.text} /></p>
    )
  );
}

function ChatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5v-8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M8.5 9.5h7M8.5 12.5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

// Ícono de IA: dos destellos, el mismo lenguaje del punto menta del museo
function SparkIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10 3.5c.5 3.6 2.4 5.5 6 6-3.6.5-5.5 2.4-6 6-.5-3.6-2.4-5.5-6-6 3.6-.5 5.5-2.4 6-6Z" fill="currentColor" />
      <path d="M18 14c.25 1.8 1.2 2.75 3 3-1.8.25-2.75 1.2-3 3-.25-1.8-1.2-2.75-3-3 1.8-.25 2.75-1.2 3-3Z" fill="currentColor" opacity=".7" />
    </svg>
  );
}

// La invitación "se escribe" como un mensaje de chat: primero los puntos de
// escribiendo, después el título y el texto letra a letra, al final el botón.
// El texto completo va oculto debajo para que la burbuja no cambie de tamaño
// mientras se escribe, y los lectores de pantalla leen el texto de una vez.
function TypedInvite({ title, text, cta, showText }) {
  const reduce = useReducedMotion();
  const full = showText ? title.length + text.length : title.length;
  const [n, setN] = useState(reduce ? full : -1); // -1 = puntos
  useEffect(() => {
    if (reduce) {
      setN(full);
      return;
    }
    // se calcula por tiempo transcurrido (no por cantidad de ticks): si el
    // navegador está ocupado con el 3D, el texto igual llega a tiempo
    const DOTS = 600;
    const TITLE_MS = 32;
    const TEXT_MS = 14;
    const start = performance.now();
    let raf;
    const step = (now) => {
      const t = now - start - DOTS;
      let next;
      if (t < 0) next = -1;
      else if (t < title.length * TITLE_MS) next = Math.floor(t / TITLE_MS);
      else next = Math.min(full, title.length + Math.floor((t - title.length * TITLE_MS) / TEXT_MS));
      setN(next);
      if (next < full) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduce, full, title.length]);

  const typedTitle = title.slice(0, Math.max(0, n));
  const typedText = text.slice(0, Math.max(0, n - title.length));
  const done = n >= full;
  const caret = (
    <span aria-hidden="true" className="inline-block w-[2px] h-[0.95em] -mb-[0.12em] ml-[1px] bg-mintInk animate-[chat-caret_0.9s_steps(1)_infinite]" />
  );

  return (
    <span className="block">
      <span className="sr-only">{title} {showText ? text : ""}</span>
      {/* crece mientras escribe, como un mensaje de chat */}
      <span aria-hidden="true" className="block">
        {n < 0 ? (
          <span className="inline-flex items-center gap-1 h-[21px]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-1.5 h-1.5 rounded-full bg-ink/40 animate-[chat-dot_1.1s_ease-in-out_infinite]" style={{ animationDelay: `${i * 160}ms` }} />
            ))}
          </span>
        ) : (
          <>
            <span className="block font-serif font-semibold text-[16px] md:text-[17px] leading-tight">
              {typedTitle}
              {n <= title.length && !done && caret}
            </span>
            {showText && n > title.length && (
              <span className="block mt-1 text-[13.5px] leading-snug text-ink/75">
                {typedText}
                {!done && caret}
              </span>
            )}
          </>
        )}
      </span>
      <span
        className={`overflow-hidden inline-flex items-center gap-1.5 text-[13px] font-medium text-mintInk transition-[opacity,transform,max-height,margin] duration-base ${
          done ? "opacity-100 translate-y-0 max-h-6 mt-1.5 md:mt-2" : "opacity-0 translate-y-1 max-h-0 mt-0"
        }`}
      >
        {cta}
        <span aria-hidden="true" className="inline-block transition-transform duration-base group-hover/inv:translate-x-1">→</span>
      </span>
    </span>
  );
}

function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ContactRow({ lang }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {CONTACTS.map((c) => (
        <a
          key={c.href}
          href={c.href}
          {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          onClick={() => track("contacto", { medio: c.label.toLowerCase(), origen: "chat" })}
          className="press inline-flex items-center rounded-full border border-ink/15 bg-white px-3 py-1.5 min-h-[34px] text-[13px] text-ink hover:border-ink/40"
        >
          {lang === "en" ? c.labelEn : c.label}
        </a>
      ))}
    </div>
  );
}

export default function RecruiterChat() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [lang, setLang] = useState("es");
  const [ready, setReady] = useState(false); // el botón aparece después de la portada
  const [invite, setInvite] = useState(false);
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false); // ya se abrió alguna vez: se apaga el pulso
  const [isDesktop, setIsDesktop] = useState(false);
  const [museumFocus, setMuseumFocus] = useState(false);
  const [configured, setConfigured] = useState(null);
  const [messages, setMessages] = useState([]); // { role, content, error? }
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const t = COPY[lang];

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setIsDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // el museo avisa el idioma y si hay una obra abierta
  useEffect(() => {
    const onLang = (e) => setLang(e.detail === "en" ? "en" : "es");
    const onFocus = (e) => setMuseumFocus(Boolean(e.detail));
    window.addEventListener("museum:lang", onLang);
    window.addEventListener("museum:focus", onFocus);
    return () => {
      window.removeEventListener("museum:lang", onLang);
      window.removeEventListener("museum:focus", onFocus);
    };
  }, []);
  useEffect(() => {
    if (!isHome) {
      setLang("es");
      setMuseumFocus(false);
    }
  }, [isHome]);

  // aparición: en el museo espera a que termine la entrada de la portada
  useEffect(() => {
    const timers = [];
    const start = () => {
      // después de que entra la portada (unos 1,1 s), no encima de ella
      timers.push(setTimeout(() => setReady(true), isHome ? 1300 : 600));
      let seen = false;
      try {
        seen = sessionStorage.getItem(SEEN_KEY) === "1";
      } catch {}
      // la invitación es para quien llega a la portada; en los casos solo
      // queda el botón, para no tapar el contenido que están leyendo
      if (SHOW_INVITE && !seen && isHome) {
        const at = 2600;
        timers.push(setTimeout(() => setInvite(true), at));
        // en celular la invitación tapa parte de la portada: se va sola
        if (!window.matchMedia("(min-width: 768px)").matches) timers.push(setTimeout(() => setInvite(false), at + 10000));
      }
    };
    if (!isHome || window.__museumReady) start();
    else window.addEventListener("museum:ready", start, { once: true });
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("museum:ready", start);
    };
  }, [isHome]);

  const markSeen = () => {
    setInvite(false);
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
  };

  const openChat = (from) => {
    markSeen();
    setOpen(true);
    setOpened(true);
    track("chat_abrir", { origen: from });
  };
  const closeChat = useCallback(() => {
    setOpen(false);
    setTimeout(() => launcherRef.current?.focus(), 50);
  }, []);

  // ¿hay llave configurada? Se pregunta al abrir por primera vez.
  useEffect(() => {
    if (!open || configured !== null) return;
    fetch("/api/chat", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setConfigured(Boolean(d.configured)))
      .catch(() => setConfigured(false));
  }, [open, configured]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && closeChat();
    window.addEventListener("keydown", onKey);
    const f = setTimeout(() => {
      // en celular no se abre el teclado solo: tapa media pantalla
      if (window.matchMedia("(min-width: 768px)").matches) inputRef.current?.focus();
    }, 250);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(f);
    };
  }, [open, closeChat]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  async function ask(text) {
    const q = text.trim();
    if (!q || busy) return;
    const history = [...messages.filter((m) => !m.error), { role: "user", content: q }];
    setMessages((m) => [...m, { role: "user", content: q }]);
    setInput("");
    setBusy(true);
    track("chat_pregunta", { largo: q.length });

    const fail = (code) =>
      setMessages((m) => {
        const copy = [...m];
        if (copy[copy.length - 1]?.role === "assistant" && !copy[copy.length - 1].content) copy.pop();
        return [...copy, { role: "assistant", error: code, content: t.errors[code] || t.errors.default }];
      });

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, content }) => ({ role, content })) }),
      });
      if (!res.ok || !res.body) {
        const d = await res.json().catch(() => ({}));
        if (d.error === "not_configured") setConfigured(false);
        fail(d.error);
        return;
      }
      setMessages((m) => [...m, { role: "assistant", content: "" }]);
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        const errAt = acc.indexOf("\u0000ERROR:");
        if (errAt !== -1) {
          const partial = acc.slice(0, errAt);
          if (!partial.trim()) {
            fail("default");
            return;
          }
          acc = partial;
        }
        const shown = acc;
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: "assistant", content: shown };
          return copy;
        });
      }
      if (!acc.trim()) fail("default");
    } catch {
      fail("default");
    } finally {
      setBusy(false);
    }
  }


  const offline = configured === false;
  const hideLauncher = isHome && museumFocus;
  // en el museo, en celular, el botón va sobre la fila del recorrido
  const pos = isHome ? "right-3 bottom-[76px] md:right-6 md:bottom-8" : "right-4 bottom-4 md:right-6 md:bottom-6";

  // En el museo, en celular, la invitación aparece arriba, sobre la sala:
  // abajo tapaba el correo y el teléfono de la portada.
  const inviteTop = isHome && !isDesktop;
  const inviteNode = (
        <AnimatePresence>
          {invite && !open && !hideLauncher && (
            <motion.div
              key="invite"
              initial={{ opacity: 0, y: inviteTop ? -10 : 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: inviteTop ? -6 : 6, scale: 0.97, transition: { duration: DUR.fast } }}
              transition={{ duration: DUR.base, ease: EASE }}
              className={`relative ${inviteTop ? "origin-top-right" : "origin-bottom-right"} w-[min(272px,calc(100vw-24px))] md:w-[304px] rounded-2xl bg-[#FBF8F2] text-ink border border-ink/10 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.55)]`}
            >
              <button
                type="button"
                onClick={() => openChat("invitacion")}
                className="group/inv flex w-full items-start gap-2.5 md:gap-3 text-left pl-3 md:pl-3.5 pr-10 py-3 md:py-3.5 rounded-2xl"
              >
                <span className="relative shrink-0 mt-0.5 w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#14110e] text-[#8FE9DA] inline-flex items-center justify-center shadow-[0_0_0_3px_rgba(95,227,208,0.18)]">
                  <span className="animate-[chat-spark_3.2s_ease-in-out_infinite]">
                    <SparkIcon />
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <TypedInvite title={t.inviteTitle} text={t.inviteText} cta={t.inviteCta} showText={isDesktop} />
                </span>
              </button>
              <button
                type="button"
                onClick={markSeen}
                aria-label={t.dismiss}
                className="absolute top-1.5 right-1.5 w-8 h-8 inline-flex items-center justify-center rounded-full text-ink/70 hover:text-ink hover:bg-ink/5 text-lg leading-none"
              >
                ×
              </button>
              {/* colita que apunta al botón (arriba no hay botón al que apuntar) */}
              {!inviteTop && <span
                aria-hidden="true"
                className="absolute -bottom-[7px] right-[17px] md:right-[22px] w-3.5 h-3.5 rotate-45 bg-[#FBF8F2] border-r border-b border-ink/10"
              />}
            </motion.div>
          )}
        </AnimatePresence>
  );

  return (
    <>
      {inviteTop && (
        <div className="fixed z-40 right-3 top-[64px] flex flex-col items-end">{inviteNode}</div>
      )}
      {/* Botón + invitación */}
      <div
        className={`fixed z-40 ${pos} flex flex-col items-end gap-3 transition-[opacity,transform] duration-base ${
          ready && !open && !hideLauncher ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
        aria-hidden={!ready || open || hideLauncher}
        {...(!ready || open || hideLauncher ? { inert: "" } : {})}
      >
        {!inviteTop && inviteNode}
        <div className="group/launch relative flex items-center">
        {/* al pasar el mouse: qué hace el botón (solo si no está la invitación) */}
        {!invite && (
          <span
            aria-hidden="true"
            className="hidden md:inline-flex pointer-events-none absolute right-full mr-3 items-center gap-2 whitespace-nowrap rounded-full bg-[#FBF8F2] text-ink border border-ink/10 pl-2.5 pr-3.5 py-2 text-[13.5px] font-medium shadow-[0_12px_32px_-10px_rgba(0,0,0,0.55)] opacity-0 translate-x-2 transition-[opacity,transform] duration-base group-hover/launch:opacity-100 group-hover/launch:translate-x-0 group-focus-within/launch:opacity-100 group-focus-within/launch:translate-x-0"
          >
            <span className="text-mintInk"><SparkIcon size={16} /></span>
            {t.hover}
          </span>
        )}
        {/* pulso suave hasta que se abre el chat por primera vez */}
        {!opened && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#5FE3D0] animate-[chat-ping_4.5s_cubic-bezier(0.16,1,0.3,1)_infinite]" />
        )}
        <button
          ref={launcherRef}
          type="button"
          onClick={() => openChat("boton")}
          aria-label={t.open}
          className="press group relative w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#14110e]/90 backdrop-blur-md border border-white/20 text-[#8FE9DA] inline-flex items-center justify-center shadow-[0_12px_32px_-8px_rgba(0,0,0,0.6)] hover:border-white/40 hover:text-white"
        >
          <span className="transition-transform duration-base group-hover:-rotate-6 group-hover:scale-110">
            <ChatIcon />
          </span>
          <span
            aria-hidden="true"
            className="absolute top-2 right-2 md:top-2.5 md:right-2.5 w-2.5 h-2.5 rounded-full border-2 border-[#14110e]"
            style={{ background: MINT, boxShadow: `0 0 8px ${MINT}` }}
          />
        </button>
        </div>
      </div>

      {/* Ventana del chat */}
      <AnimatePresence>
        {open && (
          <motion.section
            key="chat"
            role="dialog"
            aria-modal="false"
            aria-label={t.title}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98, transition: { duration: DUR.fast } }}
            transition={{ duration: DUR.base, ease: EASE }}
            className="fixed z-50 origin-bottom-right flex flex-col overflow-hidden bg-[#FBF8F2] text-ink border border-ink/10 shadow-[0_24px_70px_-16px_rgba(0,0,0,0.6)]
              inset-x-2 bottom-2 top-[max(8px,env(safe-area-inset-top))] rounded-2xl
              sm:inset-x-auto sm:top-auto sm:right-6 sm:bottom-6 sm:w-[400px] sm:h-[min(620px,calc(100dvh-48px))]"
          >
            {/* Cabecera */}
            <header className="shrink-0 flex items-center gap-3 bg-[#14110e] text-paper pl-4 pr-2 py-3">
              <span className="relative w-9 h-9 shrink-0 rounded-full bg-white/10 inline-flex items-center justify-center font-serif text-[15px]">
                CG
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#14110e]"
                  style={{ background: offline ? "#9a8f84" : MINT }}
                />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-serif text-[17px] leading-tight">{t.title}</p>
                <p className="text-[12px] leading-tight text-paper/65 mt-0.5 truncate">{t.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={closeChat}
                aria-label={t.close}
                className="press w-10 h-10 inline-flex items-center justify-center rounded-full text-paper/70 hover:text-paper hover:bg-white/10 text-2xl leading-none"
              >
                ×
              </button>
            </header>

            {/* Conversación */}
            <div ref={listRef} className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-5 space-y-3" aria-live="polite">
              <Bubble role="assistant">
                <p>{t.hello}</p>
              </Bubble>

              {offline && (
                <Bubble role="assistant">
                  <p>{t.offline}</p>
                  <ContactRow lang={lang} />
                </Bubble>
              )}

              {!offline && messages.length === 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {t.suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => ask(s)}
                      disabled={configured === null}
                      className="press text-left rounded-full border border-ink/15 bg-white px-3.5 py-2 text-[13.5px] leading-snug text-ink hover:border-ink/40 disabled:opacity-60"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((m, i) =>
                m.content || m.role === "user" ? (
                  <Bubble key={i} role={m.role}>
                    {m.role === "user" ? (
                      <p className="whitespace-pre-wrap break-words">{m.content}</p>
                    ) : (
                      <>
                        <Rich text={m.content} />
                        {m.error && m.error !== "too_long" && <ContactRow lang={lang} />}
                      </>
                    )}
                  </Bubble>
                ) : null
              )}

              {busy && !(messages[messages.length - 1]?.role === "assistant" && messages[messages.length - 1].content) && (
                <Typing label={t.thinking} />
              )}
            </div>

            {/* Escribir */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="shrink-0 border-t border-ink/10 bg-white px-3 pt-3 pb-[max(10px,env(safe-area-inset-bottom))]"
            >
              <div className="flex items-end gap-2">
                <label htmlFor="chat-input" className="sr-only">{t.placeholder}</label>
                <textarea
                  id="chat-input"
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={800}
                  disabled={offline}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                      e.preventDefault();
                      ask(input);
                    }
                  }}
                  placeholder={t.placeholder}
                  className="flex-1 resize-none max-h-32 min-h-[44px] rounded-xl border border-ink/15 bg-[#FBF8F2] px-3.5 py-[11px] text-[15px] leading-snug text-ink placeholder:text-ink/45 focus:outline-none focus:border-ink/50 disabled:opacity-60 [field-sizing:content]"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || busy || offline}
                  aria-label={t.send}
                  className="press shrink-0 w-11 h-11 rounded-xl bg-ink text-paper inline-flex items-center justify-center hover:bg-[#3a3128] disabled:bg-ink/25 disabled:cursor-not-allowed"
                >
                  <SendIcon />
                </button>
              </div>
              <p className="mt-2 text-[11.5px] leading-snug text-ink/60">
                {input.length > 650 ? t.tooLong(input.length) + " · " : ""}
                {t.disclaimer}
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

function Bubble({ role, children }) {
  const mine = role === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"} animate-pop-in`}>
      <div
        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[14.5px] leading-relaxed space-y-2 ${
          mine ? "bg-ink text-paper rounded-br-md" : "bg-white text-ink/90 border border-ink/10 rounded-bl-md"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function Typing({ label }) {
  return (
    <div className="flex justify-start">
      <div className="rounded-2xl rounded-bl-md bg-white border border-ink/10 px-4 py-3 inline-flex items-center gap-1.5" role="status" aria-label={label}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-ink/40 animate-[chat-dot_1.1s_ease-in-out_infinite]"
            style={{ animationDelay: `${i * 160}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
