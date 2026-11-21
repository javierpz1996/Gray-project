"use client";

import { useSearchParams } from "next/navigation";
import { useLayoutEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { LibrosOpenHorizontalIndice } from "@/components/home/libros-open-horizontal-indice";
import { getLibroBySlug, libros } from "@/content/libros";

const panelViewportHeight =
  "min-h-[70dvh] md:h-[calc(100dvh-var(--site-header-height))] md:min-h-0";

/** Entrada a detalle: evita restaurar scroll de la home en la primera visita (App Router). */
export function DetailsProductView() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("product") ?? "";
  const libro = getLibroBySlug(slug) ?? libros[0];

  const goBack = () => {
    window.location.assign(
      new URL("/diseno-2#libros", window.location.origin).toString(),
    );
  };

  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    return () => {
      window.history.scrollRestoration = previous;
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.documentElement.classList.remove(
        "lenis",
        "lenis-smooth",
        "lenis-stopped",
        "lenis-scrolling",
      );
    };
  }, [slug]);

  if (!libro) {
    return (
      <div className="section-paper flex min-h-[50dvh] items-center justify-center px-6">
        <p className="text-body text-fg-muted">No se encontró el producto.</p>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        className="fixed left-4 top-4 z-50 inline-flex items-center gap-1.5 border border-border-strong bg-canvas/90 px-3 py-2 text-small font-semibold text-fg backdrop-blur-md transition-colors duration-150 ease-out hover:bg-hover sm:left-6 sm:top-6"
        aria-label="Volver a libros"
        onClick={goBack}
      >
        <ArrowLeft className="size-4" aria-hidden />
        Volver
      </button>

      <LibrosOpenHorizontalIndice key={libro.slug} libro={libro} pinAtDocumentStart />

      <section
        className={`section-paper flex w-full ${panelViewportHeight} items-center justify-center px-8`}
      >
        <div className="max-w-md text-left">
          <p className="eyebrow text-fg-muted">Fin del recorrido</p>
          <h2 className="mt-2 font-display text-h2 font-bold text-fg">
            Scroll vertical otra vez
          </h2>
          <p className="mt-4 text-body text-fg-muted">
            Terminaste el desplazamiento horizontal. Podés seguir bajando o volver
            al catálogo.
          </p>
          <button
            type="button"
            className="mt-6 inline-block text-body font-semibold text-fg underline-offset-4 hover:underline"
            onClick={goBack}
          >
            Volver a libros
          </button>
        </div>
      </section>
    </>
  );
}
