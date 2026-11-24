import type { Metadata } from "next";
import Link from "next/link";
import "../windbreaker-extra.css";

export const metadata: Metadata = {
  title: "Separadores — Diseño 3",
  robots: { index: false, follow: false },
};

const OPTIONS = [
  { id: "solid", name: "Línea sólida", note: "2px negro, ancho completo." },
  { id: "hairline", name: "Línea fina", note: "1px, más discreta." },
  {
    id: "double",
    name: "Doble línea",
    note: "Dos líneas de 1px separadas 7px.",
  },
  { id: "thick", name: "Barra gruesa", note: "8px de negro." },
  {
    id: "gradient",
    name: "Degradado",
    note: "Se desvanece en los extremos.",
  },
  {
    id: "dashed",
    name: "Discontinua",
    note: "Tramos de 18px con huecos de 16px.",
  },
  {
    id: "accent",
    name: "Acento amarillo",
    note: "Línea negra con segmento amarillo al centro.",
  },
  {
    id: "dot",
    name: "Rombo central",
    note: "Línea de 1px con un rombo negro en el centro.",
  },
  {
    id: "diamond",
    name: "Rombo · actual",
    note: "Línea sólida de 2px, más corta y con rombo central.",
  },
] as const;

export default function SeparatorOptionsPage() {
  return (
    <main className="min-h-screen bg-[#ececee] px-6 py-14 text-[#111214]">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Anton&display=swap"
      />

      <header className="mx-auto w-full max-w-6xl">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-neutral-500">
          Diseño 3 · Exploración
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Separadores
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-600">
          Ocho opciones para la barra entre el hero y NOVEDADES. Elige una y la
          dejamos como definitiva.
        </p>
        <Link
          href="/diseno-3"
          className="mt-6 inline-flex text-sm font-medium underline underline-offset-4"
        >
          ← Volver a Diseño 3
        </Link>
      </header>

      <div className="mx-auto mt-10 w-full max-w-6xl">
        {OPTIONS.map((option, index) => (
          <section key={option.id} className="mb-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-black/10 pt-4">
              <h2 className="text-lg font-semibold tracking-tight">
                {String(index + 1).padStart(2, "0")} · {option.name}
              </h2>
              <span className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                {option.id}
              </span>
            </div>
            <p className="mt-1 text-sm text-neutral-600">{option.note}</p>
            <div className="mt-4 bg-white px-8 pb-10 pt-6 shadow-sm">
              <div
                className={`wb3-sep wb3-sep--${option.id} wb3-sep--preview`}
                aria-hidden="true"
              />
              <p
                className="mt-4 text-4xl uppercase leading-none tracking-tight"
                style={{ fontFamily: "Anton, Impact, sans-serif" }}
              >
                Novedades
              </p>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
