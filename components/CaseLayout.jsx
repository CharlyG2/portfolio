import Link from "next/link";
import Nav from "./Nav";
import Footer from "./Footer";
import Reveal from "./Reveal";
import { adjacentCases } from "@/lib/cases";
import { CaseSummary } from "./CaseKit";

export function CaseHeader({ eyebrow, title, tldr, stats, meta, summary }) {
  return (
    <header className="pt-24 pb-14 md:pt-48 md:pb-20 border-b border-line">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Link
          href="/"
          className="enter group -ml-1 px-1 min-h-[44px] inline-flex items-center gap-1.5 font-sans tabular-nums text-xs text-muted hover:text-rust transition-colors"
        >
          <span aria-hidden="true" className="inline-block transition-transform duration-base group-hover:-translate-x-1">←</span>
          volver al museo
        </Link>
        <p className="enter eyebrow text-rust mt-6 md:mt-8 mb-6" style={{ fontSize: "13px", "--d": "80ms" }}>
          <span className="tag-bracket">{eyebrow}</span>
        </p>
        <h1
          className="enter font-serif font-semibold text-ink max-w-4xl leading-[1.06] tracking-[-0.015em] text-balance"
          style={{ fontSize: "clamp(2.25rem, 5vw, 4.25rem)", "--d": "160ms" }}
        >
          {title}
        </h1>
        <p
          className="enter text-muted max-w-2xl leading-relaxed mt-6"
          style={{ fontSize: "clamp(1.0625rem, 1.8vw, 1.3125rem)", "--d": "260ms" }}
        >
          {tldr}
        </p>
        {meta && (
          <p className="enter mt-6 font-sans tabular-nums text-xs text-muted max-w-2xl leading-relaxed" style={{ "--d": "320ms" }}>
            {meta}
          </p>
        )}
        {stats && (
          <dl className="mt-12 grid grid-cols-3 gap-4 sm:gap-8 max-w-3xl">
            {stats.map((s, i) => (
              <div key={s.l} className="enter border-t-2 border-ink pt-4" style={{ "--d": `${380 + i * 90}ms` }}>
                <dt className="sr-only">{s.l}</dt>
                <dd className="font-serif font-semibold text-[1.75rem] sm:text-4xl md:text-5xl text-ink leading-none tracking-[-0.02em] tabular-nums">
                  {s.n}
                </dd>
                <dd className="text-xs sm:text-sm text-muted mt-2.5 leading-snug max-w-[220px]">
                  {s.l}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {summary && <CaseSummary items={summary} />}
      </div>
    </header>
  );
}

export function CaseSection({ tag, title, lead, wide = false, children }) {
  // `wide`: título arriba y contenido a todo el ancho, para secciones donde
  // el visual cuenta la historia y el texto es solo una línea de apoyo.
  if (wide) {
    return (
      <Reveal className="py-16 md:py-24 border-b border-line" blur={false}>
        <div className="max-w-content mx-auto px-6 md:px-10">
          <span className="font-sans tabular-nums text-xs text-rust">&lt;{tag}&gt;</span>
          <h2 className="font-serif font-medium text-2xl md:text-[2rem] leading-tight text-ink mt-2 max-w-3xl text-balance">
            {title}
          </h2>
          {lead && (
            <p className="text-base md:text-lg text-muted leading-relaxed mt-3 max-w-2xl">{lead}</p>
          )}
          <div className="min-w-0 mt-8 md:mt-10 space-y-6">{children}</div>
        </div>
      </Reveal>
    );
  }
  return (
    <Reveal className="py-16 md:py-20 border-b border-line" blur={false}>
      <div className="max-w-content mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8">
        <div>
          <span className="font-sans tabular-nums text-xs text-rust">
            &lt;{tag}&gt;
          </span>
          <h2 className="font-serif font-medium text-xl md:text-2xl text-ink mt-2">
            {title}
          </h2>
        </div>
        <div className="min-w-0 text-sm md:text-base text-muted leading-relaxed max-w-2xl space-y-4">
          {children}
        </div>
      </div>
    </Reveal>
  );
}

function NextCase({ slug }) {
  const { prev, next } = adjacentCases(slug);
  if (!next) return null;
  return (
    <nav aria-label="Más casos" className="border-b border-line">
      <div className="max-w-content mx-auto px-6 md:px-10 py-12 md:py-16 grid sm:grid-cols-2 gap-4">
        <Link
          href={`/casos/${prev.slug}`}
          className="press group rounded-2xl border border-line bg-surface p-6 hover:border-ink/40 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgba(34,29,24,0.35)]"
        >
          <span className="font-sans tabular-nums text-xs text-muted">
            <span aria-hidden="true" className="inline-block transition-transform duration-base group-hover:-translate-x-1">←</span> Anterior · {prev.label}
          </span>
          <span className="block font-serif font-medium text-lg md:text-xl text-ink mt-2 group-hover:text-rust transition-colors">
            {prev.title}
          </span>
        </Link>
        <Link
          href={`/casos/${next.slug}`}
          className="press group rounded-2xl bg-ink p-6 text-paper sm:text-right hover:bg-[#33291f] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-16px_rgba(34,29,24,0.55)]"
        >
          <span className="font-sans tabular-nums text-xs text-paper/65">
            Siguiente · {next.label} <span aria-hidden="true" className="inline-block transition-transform duration-base group-hover:translate-x-1">→</span>
          </span>
          <span className="block font-serif font-medium text-lg md:text-xl mt-2 group-hover:text-[#8FE9DA] transition-colors">
            {next.title}
          </span>
        </Link>
      </div>
    </nav>
  );
}

export default function CaseLayout({ children, slug }) {
  return (
    <main className="bg-paper min-h-screen">
      <Nav />
      {children}
      {slug && <NextCase slug={slug} />}
      <Footer />
    </main>
  );
}
