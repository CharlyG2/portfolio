// Kit visual de los casos: piezas que reemplazan párrafos por diagramas,
// tarjetas y tableros. Todas son HTML/SVG con los tokens del sitio, así se
// ven nítidas en celular, pasan contraste AA y el texto sigue siendo
// legible para buscadores y lectores de pantalla.

const MINT = "#5FE3D0";
const ON_INK = "#D9D0C1";

// ── Íconos simples (trazo 1.6, 24px) ────────────────────────────────────
const ICONS = {
  phone: "M6.6 3.5h2.6l1.3 4-2 1.3a11 11 0 0 0 6.7 6.7l1.3-2 4 1.3v2.6a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.6 5.5a2 2 0 0 1 2-2Z",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.5 2.6 3.7 5.6 3.7 9S14.5 18.4 12 21M12 3C9.5 5.6 8.3 8.6 8.3 12s1.2 6.4 3.7 9",
  exit: "M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10",
  chat: "M4 5h16v11H9l-5 4V5Z M8 9.5h8M8 12.5h5",
  db: "M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3Zm-8 3v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z",
  headset: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1v-4Zm16 0h-3v5h2a1 1 0 0 0 1-1v-4ZM17 19c0 1-1.5 2-5 2",
  scale: "M12 4v16M5 20h14M6 8h12M6 8l-3 6a3 3 0 0 0 6 0L6 8Zm12 0-3 6a3 3 0 0 0 6 0l-3-6Z",
  coin: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm2.8 6.2c-.5-.9-1.6-1.4-2.8-1.4-1.6 0-2.8.8-2.8 2s1.2 1.7 2.8 2c1.6.3 2.8.9 2.8 2.1s-1.2 2.1-2.8 2.1c-1.3 0-2.4-.6-2.9-1.5M12 6.5v11",
  shield: "M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4",
  check: "M5 12.5 10 17l9-10",
  list: "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01",
  flow: "M6 4v5a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v5M6 4 3.5 6.5M6 4l2.5 2.5M18 20l-2.5-2.5M18 20l2.5-2.5",
  map: "M9 4 3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5L9 4Zm0 0v13.5m6-11v13.5",
};

export function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

function Kicker({ children, dark = false, className = "" }) {
  return (
    <p className={`font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] ${dark ? "text-[#5FE3D0]" : "text-signalInk"} ${className}`}>
      {children}
    </p>
  );
}

// ── Resumen de 10 segundos: Problema → Lo que hice → Resultado ─────────
export function CaseSummary({ items }) {
  return (
    <ol className="enter mt-12 grid gap-3 md:grid-cols-3 md:gap-0 max-w-5xl" style={{ "--d": "420ms" }}>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <li
            key={it.k}
            className={`relative rounded-2xl p-5 md:p-6 ${
              last ? "bg-ink text-paper" : "border border-line bg-surface"
            } ${i === 0 ? "md:rounded-r-none" : ""} ${i === 1 ? "md:rounded-none md:border-l-0" : ""} ${last ? "md:rounded-l-none" : ""}`}
          >
            <Kicker dark={last}>
              {String(i + 1).padStart(2, "0")} · {it.k}
            </Kicker>
            <p className={`mt-3 text-[15px] leading-snug ${last ? "text-paper" : "text-ink"}`}>{it.t}</p>
            {!last && (
              <span aria-hidden="true" className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 h-7 w-7 items-center justify-center rounded-full border border-line bg-paper text-xs text-muted">
                →
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

// ── Antes / después ─────────────────────────────────────────────────────
export function BeforeAfter({ before, after }) {
  return (
    <div className="not-prose grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-line bg-paperSoft/60 p-5 md:p-7">
        <Kicker className="!text-roseInk">Antes · {before.label}</Kicker>
        <ul className="mt-5 space-y-3">
          {before.items.map((it) => (
            <li key={it.t} className="flex items-start gap-3 rounded-xl border border-line bg-surface p-4">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FBE4E8] text-roseInk">
                <Icon name={it.icon} className="h-[18px] w-[18px]" />
              </span>
              <span>
                <span className="block text-[15px] font-medium text-ink">{it.t}</span>
                {it.d && <span className="block text-sm text-muted mt-0.5 leading-snug">{it.d}</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl bg-ink p-5 md:p-7 text-paper flex flex-col">
        <Kicker dark>Después · {after.label}</Kicker>
        <div className="mt-5 space-y-3 md:my-auto md:pt-5">
          {after.items.map((it, i) => (
            <div key={it.t} className={`flex items-start gap-3 rounded-xl p-4 ${i % 2 ? "ml-6 bg-[#2E2822]" : "mr-6 border border-[#5FE3D0]/35"}`}>
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#5FE3D0] text-ink">
                <Icon name={it.icon} className="h-[18px] w-[18px]" />
              </span>
              <span>
                <span className="block text-[15px] font-medium text-paper">{it.t}</span>
                {it.d && <span className="block text-sm mt-0.5 leading-snug" style={{ color: ON_INK }}>{it.d}</span>}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Opciones evaluadas: descartadas vs elegida ─────────────────────────
export function Options({ items, note }) {
  return (
    <div className="not-prose">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => (
          <li
            key={it.t}
            className={`rounded-2xl p-5 ${it.chosen ? "bg-ink text-paper" : "border border-dashed border-lineLight bg-surface"}`}
          >
            <div className="flex items-center justify-between gap-2">
              <Kicker dark={it.chosen} className={it.chosen ? "" : "!text-muted"}>
                {it.chosen ? "Elegida" : "Descartada"}
              </Kicker>
              <span
                aria-hidden="true"
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                  it.chosen ? "bg-[#5FE3D0] text-ink" : "border border-lineLight text-muted"
                }`}
              >
                {it.chosen ? "✓" : "✕"}
              </span>
            </div>
            <p className={`mt-4 font-serif text-lg leading-snug ${it.chosen ? "text-paper" : "text-ink"}`}>{it.t}</p>
            <p className={`mt-2 text-sm leading-snug ${it.chosen ? "" : "text-muted"}`} style={it.chosen ? { color: ON_INK } : undefined}>
              {it.d}
            </p>
          </li>
        ))}
      </ul>
      {note && <p className="mt-3 font-sans tabular-nums text-xs text-mutedLight">{note}</p>}
    </div>
  );
}

// ── Hallazgos + hipótesis ──────────────────────────────────────────────
export function Findings({ items, hypothesis }) {
  return (
    <div className={`not-prose grid gap-4 ${hypothesis ? (items.length === 2 ? "md:grid-cols-[1fr_1fr_1.3fr]" : "lg:grid-cols-[1fr_1fr_1fr_1.15fr]") : "md:grid-cols-3"}`}>
      {items.map((it, i) => (
        <div key={it.t} className="rounded-2xl border border-line bg-surface p-5 md:p-6 flex flex-col">
          <Kicker>Hallazgo {String(i + 1).padStart(2, "0")}</Kicker>
          {it.icon && (
            <span className="mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-paperSoft text-rust">
              <Icon name={it.icon} />
            </span>
          )}
          <p className="mt-4 font-serif text-lg leading-snug text-ink">{it.t}</p>
          {it.src && <p className="mt-auto pt-4 font-sans tabular-nums text-[11px] text-mutedLight">Fuente: {it.src}</p>}
        </div>
      ))}
      {hypothesis && <Hypothesis {...hypothesis} />}
    </div>
  );
}

export function Hypothesis({ si, entonces, medida, horizontal = false }) {
  return (
    <div className="rounded-2xl bg-ink p-5 md:p-6 text-paper">
      <Kicker dark>Hipótesis</Kicker>
      <dl className={`mt-4 text-[15px] leading-snug ${horizontal ? "grid gap-4 md:grid-cols-3 md:gap-8 [&>div]:!border-t-0 [&>div]:!pt-0" : "space-y-3"}`}>
        <div>
          <dt className="font-sans tabular-nums text-[11px] uppercase tracking-[0.08em]" style={{ color: ON_INK }}>Si</dt>
          <dd className="mt-1 text-paper">{si}</dd>
        </div>
        <div>
          <dt className="font-sans tabular-nums text-[11px] uppercase tracking-[0.08em]" style={{ color: ON_INK }}>Entonces</dt>
          <dd className="mt-1 text-paper">{entonces}</dd>
        </div>
        {medida && (
          <div className="pt-3 border-t border-white/15">
            <dt className="font-sans tabular-nums text-[11px] uppercase tracking-[0.08em]" style={{ color: ON_INK }}>Lo medimos con</dt>
            <dd className="mt-1" style={{ color: MINT }}>{medida}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}

// ── Diagrama de concentrador: entradas → núcleo → salidas ──────────────
export function HubDiagram({ inputsLabel, inputs, hub, outputsLabel, outputs }) {
  const Col = ({ label, items, side }) => (
    <div>
      <Kicker className="mb-3 !text-muted">{label}</Kicker>
      <ul className="space-y-2.5">
        {items.map((it) => (
          <li key={it.t} className="relative flex items-center gap-3 rounded-xl border border-line bg-surface p-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paperSoft text-rust">
              <Icon name={it.icon} className="h-[18px] w-[18px]" />
            </span>
            <span className="min-w-0">
              <span className="block text-[15px] font-medium text-ink leading-tight">{it.t}</span>
              {it.d && <span className="block text-[13px] text-muted leading-snug mt-0.5">{it.d}</span>}
            </span>
            <span
              aria-hidden="true"
              className={`hidden lg:block absolute top-1/2 h-px w-8 bg-mutedLight/50 ${side === "in" ? "-right-8" : "-left-8"}`}
            />
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="not-prose rounded-2xl border border-line bg-paperSoft/60 dot-grid p-4 sm:p-6 md:p-8">
      <div className="grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-16">
        <Col label={inputsLabel} items={inputs} side="in" />
        <div className="flex flex-col items-center">
          <span aria-hidden="true" className="lg:hidden mb-3 text-mutedLight">↓</span>
          <div className="w-full max-w-[260px] rounded-2xl bg-ink p-5 text-center text-paper shadow-[0_18px_40px_-24px_rgba(34,29,24,0.6)]">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#5FE3D0] text-ink">
              <Icon name={hub.icon} className="h-6 w-6" />
            </span>
            <p className="mt-3 font-serif text-lg leading-tight">{hub.t}</p>
            <p className="mt-1.5 text-[13px] leading-snug" style={{ color: ON_INK }}>{hub.d}</p>
            {hub.tag && (
              <p className="mt-3 inline-block rounded-full border border-[#5FE3D0]/50 px-3 py-1 font-sans tabular-nums text-[11px]" style={{ color: MINT }}>
                {hub.tag}
              </p>
            )}
          </div>
          <span aria-hidden="true" className="lg:hidden mt-3 text-mutedLight">↓</span>
        </div>
        <Col label={outputsLabel} items={outputs} side="out" />
      </div>
    </div>
  );
}

// ── Pasos en línea (proceso) ───────────────────────────────────────────
export function Steps({ items, footer, cols = 3 }) {
  return (
    <div className="not-prose">
      <ol className={`grid gap-3 ${cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
        {items.map((s, i) => (
          <li key={s.t} className="relative rounded-2xl border border-line bg-surface p-5 md:p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper font-sans tabular-nums text-xs text-rust">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-rust"><Icon name={s.icon} /></span>
            </div>
            <p className="mt-4 font-serif text-lg text-ink leading-snug">{s.t}</p>
            <p className="mt-1.5 text-sm text-muted leading-snug">{s.d}</p>
            {i < items.length - 1 && (
              <span aria-hidden="true" className={`hidden ${cols === 4 ? "lg:flex" : "md:flex"} absolute -right-[18px] top-9 z-10 h-6 w-6 items-center justify-center rounded-full bg-paper text-xs text-mutedLight`}>
                →
              </span>
            )}
          </li>
        ))}
      </ol>
      {footer && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="font-sans tabular-nums text-xs text-muted mr-1">{footer.label}</span>
          {footer.chips.map((c) => (
            <span key={c} className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink">{c}</span>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Tablero de impacto ─────────────────────────────────────────────────
export function KpiBoard({ items }) {
  return (
    <dl className="not-prose grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
      {items.map((k, i) => (
        <div
          key={k.l}
          className={`rounded-2xl p-4 sm:p-5 flex flex-col ${i === 0 ? "col-span-2 md:col-span-1 bg-ink text-paper" : "border border-line bg-surface"}`}
        >
          <dt className="sr-only">{k.l}</dt>
          <dd className={`font-serif font-semibold tabular-nums leading-none tracking-[-0.02em] text-[1.625rem] sm:text-[2.25rem] md:text-[2.5rem] ${i === 0 ? "text-[#5FE3D0]" : "text-ink"}`}>
            {k.n}
          </dd>
          <dd className={`mt-3 text-sm leading-snug ${i === 0 ? "" : "text-muted"}`} style={i === 0 ? { color: ON_INK } : undefined}>
            {k.l}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// ── Embudo en barras horizontales ──────────────────────────────────────
export function BarFunnel({ title, rows, note }) {
  const max = rows[0].n;
  return (
    <figure className="not-prose rounded-2xl border border-line bg-surface p-5 md:p-7">
      <Kicker>{title}</Kicker>
      <ol className="mt-5 space-y-4">
        {rows.map((r, i) => {
          const pct = (r.n / max) * 100;
          return (
            <li key={r.stage} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 items-end">
              <span className="text-[15px] text-ink">{r.stage}</span>
              <span className="font-serif text-xl font-semibold tabular-nums text-ink leading-none">
                {r.n}
                {i > 0 && <span className="ml-2 font-sans text-xs font-normal text-muted">{pct.toLocaleString("es-CL", { maximumFractionDigits: 1 })}%</span>}
              </span>
              <span className="col-span-2 h-3 rounded-full bg-paperSoft overflow-hidden">
                <span className="block h-full rounded-full bg-signal" style={{ width: `${pct}%`, opacity: 1 - i * 0.18 }} />
              </span>
            </li>
          );
        })}
      </ol>
      {note && <figcaption className="mt-4 font-sans tabular-nums text-xs text-mutedLight">{note}</figcaption>}
    </figure>
  );
}

// ── Aprendizajes en tarjetas ───────────────────────────────────────────
export function Learnings({ items }) {
  return (
    <ul className="not-prose grid gap-4 md:grid-cols-2">
      {items.map((it, i) => (
        <li key={it.t} className="rounded-2xl border border-line bg-surface p-5 md:p-6">
          <Kicker>Aprendizaje {String(i + 1).padStart(2, "0")}</Kicker>
          <p className="mt-3 font-serif text-xl leading-snug text-ink">{it.t}</p>
          <p className="mt-2 text-sm text-muted leading-relaxed">{it.d}</p>
        </li>
      ))}
    </ul>
  );
}

// ── Detalle plegable: el texto largo queda para quien quiera profundizar
export function More({ label = "Leer el detalle", children }) {
  return (
    <details className="not-prose group rounded-2xl border border-line bg-surface">
      <summary className="press flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
        {label}
        <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-muted transition-transform duration-base group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="px-5 pb-5 text-sm md:text-[15px] text-muted leading-relaxed space-y-3 max-w-3xl">{children}</div>
    </details>
  );
}

// ── Flujo por pasos: dónde se cae la gente y qué cambió ────────────────
// steps: [{ t, tone?: "drop" | "removed" | "merged" | "moved", note? }]
export function StepFlow({ label, steps, legend }) {
  const tones = {
    default: "border-line bg-surface text-ink",
    drop: "border-roseInk/60 bg-[#FBE4E8] text-roseInk",
    removed: "border-dashed border-roseInk/50 bg-surface text-roseInk",
    merged: "border-signal/60 bg-[#E8ECFF] text-signalInk",
    moved: "border-amber bg-[#FFF3DA] text-amberInk",
  };
  return (
    <div className="not-prose">
      <div className="flex items-baseline justify-between gap-3">
        <Kicker className="!text-muted">{label}</Kicker>
        <span className="font-sans tabular-nums text-xs text-muted">{steps.filter((s) => s.tone !== "removed").length} pasos</span>
      </div>
      <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:gap-0">
        {steps.map((s, i) => {
          const removed = s.tone === "removed";
          const n = steps.slice(0, i + 1).filter((x) => x.tone !== "removed").length;
          return (
          <li key={s.t} className="relative lg:flex-1 lg:min-w-0 lg:pr-3">
            <div className={`h-full rounded-xl border px-3 py-3 ${tones[s.tone || "default"]}`}>
              <span className="block font-sans tabular-nums text-[11px]">{removed ? "—" : String(n).padStart(2, "0")}</span>
              <span className={`mt-1 block text-[13px] font-medium leading-snug ${removed ? "line-through" : ""}`}>{s.t}</span>
              {s.note && <span className="mt-1.5 block text-[11px] leading-snug">{s.note}</span>}
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="hidden lg:block absolute right-0.5 top-1/2 -translate-y-1/2 text-[10px] text-mutedLight">›</span>
            )}
          </li>
          );
        })}
      </ol>
      {legend && (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
          {legend.map((l) => (
            <li key={l.t} className="flex items-center gap-1.5 font-sans tabular-nums text-xs text-muted">
              <span aria-hidden="true" className={`h-3 w-3 rounded-sm border ${tones[l.tone]}`} />
              {l.t}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ── Métodos de research: qué dijo cada fuente ───────────────────────────
export function Methods({ items }) {
  return (
    <ul className="not-prose grid gap-4 md:grid-cols-3">
      {items.map((m) => (
        <li key={m.k} className="rounded-2xl border border-line bg-surface p-5 md:p-6 flex flex-col">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paperSoft text-rust">
              <Icon name={m.icon} />
            </span>
            <Kicker>{m.k}</Kicker>
          </div>
          <p className="mt-4 font-serif text-lg leading-snug text-ink">{m.q}</p>
          <p className="mt-1.5 text-sm text-muted leading-snug">{m.d}</p>
          {m.tools && (
            <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
              {m.tools.map((t) => (
                <span key={t} className="rounded-full border border-line bg-paper px-2.5 py-0.5 text-xs text-ink">{t}</span>
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

// ── Arquetipos (solo con datos confirmados) ────────────────────────────
const ARCH_TONES = ["bg-mint", "bg-signal", "bg-amber", "bg-rose"];
export function Archetypes({ items, note }) {
  return (
    <div className="not-prose">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((a, i) => (
          <li key={a.t} className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <span aria-hidden="true" className={`h-8 w-8 rounded-full ${ARCH_TONES[i % ARCH_TONES.length]}`} />
              <span className="font-sans tabular-nums text-[11px] text-muted">{a.tag}</span>
            </div>
            <p className="mt-4 font-serif text-lg leading-snug text-ink">{a.t}</p>
            {a.age && <p className="mt-1 font-sans tabular-nums text-xs text-muted">{a.age}</p>}
            {a.d && <p className="mt-2 text-sm text-muted leading-snug">{a.d}</p>}
          </li>
        ))}
      </ul>
      {note && <p className="mt-3 font-sans tabular-nums text-xs text-mutedLight">{note}</p>}
    </div>
  );
}

// ── Barras comparadas: diseñado vs en producción, etc. ─────────────────
export function PairBars({ title, rows, keys, note }) {
  const max = Math.max(...rows.flatMap((r) => keys.map((k) => r[k.k])));
  const tone = ["bg-mutedLight/40", "bg-signal"];
  return (
    <figure className="not-prose rounded-2xl border border-line bg-surface p-5 md:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="font-sans tabular-nums text-[11px] uppercase tracking-[0.08em] text-signalInk">{title}</p>
        <ul className="flex gap-4">
          {keys.map((k, i) => (
            <li key={k.k} className="flex items-center gap-1.5 text-xs text-muted">
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-sm ${tone[i]}`} />
              {k.l}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5 space-y-5">
        {rows.map((r) => (
          <div key={r.l}>
            <p className="text-[15px] font-medium text-ink">{r.l}</p>
            <div className="mt-2 space-y-1.5">
              {keys.map((k, i) => (
                <div key={k.k} className="grid grid-cols-[1fr_auto] items-center gap-3">
                  <span className="h-3 rounded-full bg-paperSoft overflow-hidden">
                    <span className={`block h-full rounded-full ${tone[i]}`} style={{ width: `${(r[k.k] / max) * 100}%` }} />
                  </span>
                  <span className="w-24 font-sans tabular-nums text-xs text-muted">
                    <span className="font-serif text-base font-semibold text-ink">{r[k.k]}</span> {k.short}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {note && <figcaption className="mt-4 font-sans tabular-nums text-xs text-mutedLight">{note}</figcaption>}
    </figure>
  );
}

// ── Recorte de captura alta: muestra el inicio y abre completa ─────────
export function TallShot({ src, alt, caption, width, height, maxH = 560 }) {
  // Solo se recorta (y se ofrece "ver completa") si la imagen es alta.
  const clipped = height / width > 1.2;
  return (
    <figure className="not-prose">
      <a href={src} target="_blank" rel="noopener" className="group relative block overflow-hidden rounded-xl border border-line bg-paperSoft" style={clipped ? { maxHeight: maxH } : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} width={width} height={height} loading="lazy" className="block w-full h-auto" />
        {clipped && (
        <span className="absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-gradient-to-t from-ink/70 to-transparent pb-3">
          <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-ink group-hover:bg-paper">Ver completa ↗</span>
        </span>
        )}
      </a>
      {caption && <figcaption className="mt-3 text-xs text-mutedLight font-sans tabular-nums">{caption}</figcaption>}
    </figure>
  );
}

// ── Benchmark: con quién y en qué se comparó ───────────────────────────
export function Benchmark({ competitors, criteria, extra, note }) {
  return (
    <figure className="not-prose grid gap-4 lg:grid-cols-[1.15fr_1fr]">
      <div className="rounded-2xl border border-line bg-surface p-5 md:p-7 flex flex-col">
        <div className="flex items-baseline justify-between gap-3">
          <Kicker>Competidores revisados</Kicker>
          <span className="font-serif text-2xl font-semibold tabular-nums text-ink">{competitors.length}</span>
        </div>
        <ul className="mt-5 mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {competitors.map((c) => (
            <li key={c} className="flex min-h-[56px] items-center justify-center rounded-xl border border-line bg-paper px-3 py-2 text-center text-sm font-medium text-ink leading-tight">
              {c}
            </li>
          ))}
        </ul>
        {extra && (
          <div className="mt-5 lg:mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-4">
            <span className="font-sans tabular-nums text-xs text-muted mr-1">{extra.label}</span>
            {extra.chips.map((c) => (
              <span key={c} className="rounded-full border border-line bg-paper px-3 py-1 text-xs text-ink">{c}</span>
            ))}
          </div>
        )}
      </div>
      <div className="rounded-2xl bg-ink p-5 md:p-7 text-paper">
        <Kicker dark>Qué comparé en cada uno</Kicker>
        <ol className="mt-5 space-y-2.5">
          {criteria.map((c, i) => (
            <li key={c.t} className="flex items-start gap-3 rounded-xl border border-white/10 p-3.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5FE3D0] text-ink">
                <Icon name={c.icon} className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[15px] font-medium text-paper">{c.t}</span>
                {c.d && <span className="block text-[13px] leading-snug mt-0.5" style={{ color: ON_INK }}>{c.d}</span>}
              </span>
            </li>
          ))}
        </ol>
      </div>
      {note && <figcaption className="lg:col-span-2 font-sans tabular-nums text-xs text-mutedLight">{note}</figcaption>}
    </figure>
  );
}

// ── Línea de iteraciones (rondas de A/B, sprints) ──────────────────────
export function Rounds({ items, result }) {
  return (
    <ol className="not-prose relative grid gap-3 md:grid-cols-4">
      {items.map((r, i) => (
        <li key={r.t} className="relative rounded-2xl border border-line bg-surface p-5">
          <Kicker>{r.k || `Ronda ${i + 1}`}</Kicker>
          <p className="mt-3 font-serif text-lg leading-snug text-ink">{r.t}</p>
          {r.d && <p className="mt-1.5 text-sm text-muted leading-snug">{r.d}</p>}
        </li>
      ))}
      {result && (
        <li className="rounded-2xl bg-ink p-5 text-paper">
          <Kicker dark>{result.k}</Kicker>
          <p className="mt-3 font-serif text-lg leading-snug text-paper">{result.t}</p>
          {result.d && <p className="mt-1.5 text-sm leading-snug" style={{ color: ON_INK }}>{result.d}</p>}
        </li>
      )}
    </ol>
  );
}

// ── Tarjetas simples: etiqueta, idea y una línea de apoyo ──────────────
// `highlight`: índice de la tarjeta que va en oscuro (opcional).
export function InfoCards({ items, cols = 3, highlight = -1 }) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <ul className={`not-prose grid gap-4 ${grid}`}>
      {items.map((c, i) => {
        const dark = i === highlight;
        return (
          <li key={c.k} className={`rounded-2xl p-5 md:p-6 ${dark ? "bg-ink text-paper" : "border border-line bg-surface"}`}>
            <Kicker dark={dark}>{c.k}</Kicker>
            <p className={`mt-3 font-serif text-lg md:text-xl leading-snug ${dark ? "text-paper" : "text-ink"}`}>{c.t}</p>
            {c.d && (
              <p className={`mt-1.5 text-sm leading-snug ${dark ? "" : "text-muted"}`} style={dark ? { color: ON_INK } : undefined}>
                {c.d}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
