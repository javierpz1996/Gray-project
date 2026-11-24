import type { Metadata } from "next";
import Link from "next/link";
import {
  Diseno3Footer,
  type Diseno3FooterVariant,
} from "../diseno-3-footer";
import "../windbreaker-extra.css";

export const metadata: Metadata = {
  title: "Opciones de footer — Diseño 3",
  robots: { index: false, follow: false },
};

const OPTIONS: ReadonlyArray<{
  id: Diseno3FooterVariant;
  name: string;
  note: string;
}> = [
  {
    id: "compact",
    name: "Compacto",
    note: "Banners pequeños, logo, navegación 2×2 y redes. Es el footer actual.",
  },
  {
    id: "minimal",
    name: "Minimal en fila",
    note: "Sin banners: logo a la izquierda, menú en 2×2 y redes a la derecha.",
  },
  {
    id: "poster",
    name: "Póster ilustrado",
    note: "La ilustración de Diseño 2 como fondo, con banners y texto blanco.",
  },
  {
    id: "split",
    name: "Split editorial",
    note: "Logo grande a la izquierda y bloque de navegación + redes a la derecha.",
  },
  {
    id: "dark",
    name: "Negro",
    note: "Fondo negro, logo blanco, redes invertidas y acento amarillo superior.",
  },
];

export default function FooterOptionsPage() {
  return (
    <main className="min-h-screen bg-[#ececee] pb-24 text-[#111214]">
      <header className="mx-auto w-full max-w-6xl px-6 py-14">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-neutral-500">
          Diseño 3 · Exploración
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Opciones de footer
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-600">
          Cinco propuestas construidas con los recursos que ya existen en el
          proyecto. Compáralas y elige una; después la dejamos como footer
          definitivo de la página.
        </p>
        <Link
          href="/diseno-3"
          className="mt-6 inline-flex text-sm font-medium underline underline-offset-4"
        >
          ← Volver a Diseño 3
        </Link>
      </header>

      {OPTIONS.map((option, index) => (
        <section key={option.id} className="mb-12">
          <div className="mx-auto w-full max-w-6xl px-6 pb-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-black/10 pt-4">
              <h2 className="text-lg font-semibold tracking-tight">
                {String(index + 1).padStart(2, "0")} · {option.name}
              </h2>
              <span className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                {option.id}
              </span>
            </div>
            <p className="mt-1 max-w-2xl text-sm text-neutral-600">
              {option.note}
            </p>
          </div>
          <div className="wb3" style={{ position: "static", minHeight: 0 }}>
            <Diseno3Footer variant={option.id} />
          </div>
        </section>
      ))}
    </main>
  );
}
