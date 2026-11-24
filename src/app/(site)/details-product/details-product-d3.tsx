"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useLayoutEffect } from "react";
import {
  HorizontalPanel,
  HorizontalScroll,
} from "@/components/horizontal-scroll/horizontal-scroll";
import { indiceFromLibro } from "@/components/home/libros-open-horizontal-indice";
import { Diseno3Footer } from "@/app/diseno-3/diseno-3-footer";
import {
  getLibroBySlug,
  libroEdicionCompleta,
  libros,
  librosTemas,
} from "@/content/libros";
import { playSelectSound } from "./select-sound";
import "./details-product-d3.css";

const PANEL_VIEWPORT = "md:h-[100dvh] md:min-h-0";

const TEMAS = librosTemas.map((tema, index) => ({
  n: String(index + 1).padStart(2, "0"),
  titulo: tema.titulo,
  descripcion: tema.descripcion,
  imagen: tema.imagen,
  precio: tema.precio,
  comprarHref: tema.comprarHref,
}));

const COMPLETO = libroEdicionCompleta;

const toNumber = (value: string, kind: "ars" | "usd") =>
  kind === "ars"
    ? Number(value.replace(/[^\d]/g, ""))
    : Number(value.replace(/[^\d,]/g, "").replace(",", "."));

const TOTAL_ARS = librosTemas.reduce(
  (sum, tema) => sum + toNumber(tema.precio?.ars ?? "0", "ars"),
  0,
);
const TOTAL_USD = librosTemas.reduce(
  (sum, tema) => sum + toNumber(tema.precio?.usd ?? "0", "usd"),
  0,
);
const COMPLETO_ARS = toNumber(COMPLETO.precio?.ars ?? "0", "ars");
const AHORRO_ARS = TOTAL_ARS - COMPLETO_ARS;
const AHORRO_USD = TOTAL_USD - toNumber(COMPLETO.precio?.usd ?? "0", "usd");
const AHORRO_PCT = Math.round((AHORRO_ARS / TOTAL_ARS) * 100);

const fmtArs = (value: number) =>
  `$${new Intl.NumberFormat("es-AR").format(value)} ARS`;
const fmtUsd = (value: number) =>
  `$${new Intl.NumberFormat("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)} USD`;

const COVERS = [
  "/media/libros/tema-1.jpg",
  "/media/libros/tema-2.jpg",
  "/media/libros/tema-3.jpg",
  "/media/libros/tema-4.jpg",
];

/** Carrusel de portadas con cambio automático y flechas. */
function HeroGallery({ images, alt }: { images: string[]; alt: string }) {
  const [slide, setSlide] = useState(0);

  const goTo = (direction: number) =>
    setSlide((current) => (current + direction + images.length) % images.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (images.length < 2) return;
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % images.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <div className="d3p-gallery">
      <div className="d3p-gallery__frame">
        {images.map((src, index) => (
          <img
            key={src}
            className={`d3p-gallery__img${index === slide ? " is-active" : ""}`}
            src={src}
            alt={index === 0 ? alt : `Muestra del libro ${index}`}
            loading={index === 0 ? "eager" : "lazy"}
            aria-hidden={index === slide ? undefined : true}
          />
        ))}
      </div>
      <div className="d3p-gallery__nav">
        <button
          type="button"
          className="d3p-gallery__arrow"
          aria-label="Imagen anterior"
          onClick={() => goTo(-1)}
        >
          ‹
        </button>
        <button
          type="button"
          className="d3p-gallery__arrow"
          aria-label="Imagen siguiente"
          onClick={() => goTo(1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}

const VIDEOS = ["/media/videos/muestra.mp4", "/media/videos/carga.mp4"];



/** Lista de temas a la izquierda y ficha del tema elegido a la derecha. */
function ChapterTopics() {
  const [active, setActive] = useState(0);
  const tema = TEMAS[active] ?? TEMAS[0];
  if (!tema) return null;

  return (
    <div className="d3p-chapter-topics">
      <div className="d3p-chapter-topics__left">
        <p className="d3p-topics__label">Temas</p>
        <ul className="d3p-topics__list" role="tablist">
          {TEMAS.map((item, index) => (
            <li key={item.n}>
              <button
                type="button"
                role="tab"
                aria-selected={index === active}
                className={index === active ? "is-active" : undefined}
                onClick={() => {
                  playSelectSound();
                  setActive(index);
                }}
              >
                <b>{item.n}</b>
                <span>{item.titulo}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="d3p-chapter-topics__right" role="tabpanel">
        <h3 className="d3p-topics__title">{tema.titulo}</h3>
        <p className="d3p-lead">{tema.descripcion}</p>
        <div className="d3p-topics__cover">
          <img
            className="d3p-topics__img"
            src={tema.imagen}
            alt={`Portada — ${tema.titulo}`}
            loading="lazy"
          />
          {tema.precio ? (
            <span className="d3p-topics__price">{tema.precio.ars}</span>
          ) : null}
        </div>
        <a className="d3p-topics__buy" href={tema.comprarHref}>
          Comprar
          <span aria-hidden>→</span>
        </a>
      </div>
    </div>
  );
}

/** Detalle de producto con el tono de Diseño 3 (WIND BREAKER). */
export function DetailsProductView() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("product") ?? "";
  const libro = getLibroBySlug(slug) ?? libros[0];
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const galeria = Array.from(
    new Set(libro?.imagen ? [libro.imagen, ...COVERS] : COVERS),
  );

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [activeVideo]);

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
      <div className="d3p d3p__empty">
        <p>No se encontró el producto.</p>
      </div>
    );
  }

  const indice = indiceFromLibro(libro);
  const capitulos = indice?.capitulos ?? [];
  /* La edición completa resuelve el contenido en el selector de temas: no
     necesita un panel por capítulo. */
  const visibleChapters =
    libro.kind === "completo" ? capitulos.slice(0, 1) : capitulos;
  const panelCount = 1 + visibleChapters.length;

  return (
    <div className="d3p">
      <button
        type="button"
        className="d3p-back"
        aria-label="Volver a libros"
        onClick={goBack}
      >
        <svg viewBox="0 0 32 16" aria-hidden>
          <path
            d="M30 8H4M11 2 4 8l7 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Volver
      </button>

      <HorizontalScroll
        panelCount={panelCount}
        smoothScroll
        pinAtDocumentStart
        pinClassName={`d3p-pin ${PANEL_VIEWPORT}`}
      >
        <HorizontalPanel className="d3p-panel d3p-panel--intro">
          <div className="d3p-intro">
            <HeroGallery key={libro.slug} images={galeria} alt={libro.alt} />

            <div className="d3p-intro__copy">
              <p className="d3p-eyebrow">
                {indice?.tituloSeccion ?? "Contenido"}
              </p>
              <h1 className="d3p-title">{libro.titulo}</h1>
              {libro.descripcion ? (
                <p className="d3p-lead">{libro.descripcion}</p>
              ) : null}

              <div className="d3p-intro__foot">
                <p className="d3p-techniques">Técnicas del libro</p>
                <div className="d3p-videos">
                  {VIDEOS.map((src, index) => (
                    <button
                      key={src}
                      type="button"
                      className={`d3p-video${index === 1 ? " d3p-video--b" : ""}`}
                      aria-label={`Reproducir vídeo ${index + 1} del libro`}
                      onClick={() => setActiveVideo(src)}
                    >
                      <video
                        src={src}
                        muted
                        loop
                        autoPlay
                        playsInline
                        preload="metadata"
                        tabIndex={-1}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>

              </div>
            </div>
          </div>

          {capitulos.length > 0 ? (
            <p className="d3p-hint" aria-hidden="true">
              <svg viewBox="0 0 32 16" focusable="false">
                <path
                  d="M2 8H28M21 2l7 6-7 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </p>
          ) : null}
        </HorizontalPanel>

        {visibleChapters.map((capitulo, index) => (
          <HorizontalPanel
            key={capitulo.numero}
            className={`d3p-panel ${index % 2 === 1 ? "d3p-panel--alt" : ""}`}
          >
            {libro.kind === "completo" && index === 0 ? (
              <ChapterTopics />
            ) : (
              <div className="d3p-copy">
                <span className="d3p-chapter-num" aria-hidden>
                  {capitulo.numero}
                </span>
                <p className="d3p-chapter-tag">
                  Capítulo {capitulo.numero}
                </p>
                <h2 className="d3p-chapter-title">{capitulo.titulo}</h2>
                {capitulo.temas.length > 0 ? (
                  <ol className="d3p-toc">
                    {capitulo.temas.map((tema, temaIndex) => (
                      <li key={tema}>
                        <b>{String(temaIndex + 1).padStart(2, "0")}</b>
                        <span>{tema}</span>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </div>
            )}
          </HorizontalPanel>
        ))}
      </HorizontalScroll>

      <section className="d3p-end">
        <div className="d3p-offer">
          <div className="d3p-offer__cover">
            <img src={COMPLETO.imagen} alt={COMPLETO.alt} loading="lazy" />
            <span className="d3p-offer__seal" aria-hidden>
              −{AHORRO_PCT}%
            </span>
          </div>

          <div className="d3p-offer__copy">
            <p className="d3p-eyebrow d3p-eyebrow--light">Todo junto</p>
            <h2 className="d3p-end-title">Libro completo</h2>
            <p className="d3p-end-text">
              Mi libro “Fundamentos del dibujo” es la guía ideal si dejaste de
              dibujar hace mucho tiempo o si querés empezar desde cero. No
              dejes tu pasión por el dibujo: empezá hoy a retomar paso a paso
              tus prácticas.
            </p>

            <ul className="d3p-offer__includes">
              {librosTemas.map((tema) => (
                <li key={tema.slug}>{tema.titulo}</li>
              ))}
              <li>{COMPLETO.paginas} páginas full color</li>
            </ul>

            <div className="d3p-offer__row">
              <p className="d3p-offer__price">
                <b>{COMPLETO.precio?.ars}</b>
                <span>{COMPLETO.precio?.usd}</span>
              </p>
              <a className="d3p-btn" href={COMPLETO.comprarHref}>
                Comprar libro completo
                <span aria-hidden>→</span>
              </a>
            </div>

            <p className="d3p-offer__saving">
              <span>Ahorrás {AHORRO_PCT}%</span> Por separado saldría{" "}
              <s>{fmtArs(TOTAL_ARS)}</s> · ahorrás{" "}
              <b>{fmtArs(AHORRO_ARS)}</b> ({fmtUsd(AHORRO_USD)})
            </p>

            <ul className="d3p-offer__notes">
              <li>
                Si tenés algún problema con la descarga del archivo después de
                la compra, contactame por redes sociales lo antes posible.
              </li>
              <li>Revisá la descripción del producto antes de comprar.</li>
              <li>
                Al ser un producto digital no se realizan reintegros ni
                devoluciones por ningún medio o plataforma de pago.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="wb3">
        <Diseno3Footer variant="split" />
      </div>

      {activeVideo ? (
        <div
          className="d3p-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Vídeo del libro"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveVideo(null);
          }}
        >
          <button
            type="button"
            className="d3p-modal__close"
            aria-label="Cerrar vídeo"
            onClick={() => setActiveVideo(null)}
          >
            ×
          </button>
          <video
            className="d3p-modal__video"
            src={activeVideo}
            controls
            autoPlay
            playsInline
          />
        </div>
      ) : null}
    </div>
  );
}
