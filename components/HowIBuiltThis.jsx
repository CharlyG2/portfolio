const steps = [
  {
    n: "01",
    color: "text-signalInk",
    bg: "bg-signal/5",
    border: "border-signal/20",
    title: "Definí la dirección con Claude",
    text: "Compartí referencias de portafolios que me gustaban y afinamos el estilo en varias rondas de feedback.",
  },
  {
    n: "02",
    color: "text-mintInk",
    bg: "bg-mint/5",
    border: "border-mint/20",
    title: "Probé todo en Cursor",
    text: "Revisé cada cambio funcionando en mi computador antes de aprobarlo. Nada se aprobó a ciegas.",
  },
  {
    n: "03",
    color: "text-amberInk",
    bg: "bg-amber/5",
    border: "border-amber/20",
    title: "Mostré pantallas reales, y aviso cuando no lo son",
    text: "Uso capturas de mis proyectos sin retoques. Cuando no puedo mostrar una pantalla real, como en el funnel de salud, la reconstruyo y la marco como ilustrativa.",
  },
  {
    n: "04",
    color: "text-roseInk",
    bg: "bg-rose/5",
    border: "border-rose/20",
    title: "Iteré cuando algo no funcionaba",
    text: "Descarté direcciones completas que no funcionaban y volví a versiones anteriores cuando fue necesario.",
  },
  {
    n: "05",
    color: "text-rust",
    bg: "bg-rust/5",
    border: "border-rust/20",
    title: "Versioné los cambios con GitHub Desktop",
    text: "Sin editar código a mano: revisaba cada cambio, escribía un resumen y hacía el commit.",
  },
  {
    n: "06",
    color: "text-signalInk",
    bg: "bg-signal/5",
    border: "border-signal/20",
    title: "Publiqué en Vercel",
    text: "Vercel está conectado a GitHub, así que cada cambio aprobado se publica automáticamente.",
  },
];

export default function HowIBuiltThis() {
  return (
    <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
      {steps.map((s) => (
        <div
          key={s.n}
          className={`rounded-2xl border ${s.border} ${s.bg} p-5`}
        >
          <span className={`font-sans tabular-nums text-2xl ${s.color}`}>{s.n}</span>
          <h4 className="font-serif font-medium text-base text-ink mt-2 mb-1.5">
            {s.title}
          </h4>
          <p className="text-sm text-muted leading-relaxed">{s.text}</p>
        </div>
      ))}
    </div>
  );
}
