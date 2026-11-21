"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import "./banner-video.css";

const VIDEO_SRC = "/media/videos/muestra.mp4";

/** Cinta GRAYBY que cruza detrás de los pósters (sin separadores). */
const TICKER_TEXT = "GRAYBY ".repeat(12);

/** Imágenes del carrusel de Videos exclusivos. */
const SLIDES = [
  "/media/imagenesmejores/carrusel-01.png",
  "/media/imagenesmejores/carrusel-02.png",
  "/media/imagenesmejores/carrusel-03.png",
] as const;

/** Banner Video: carrusel de pósters bajo el hero del clon de giant-ojosama-anime.com. */
export function BannerVideo() {
  const [index, setIndex] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const count = SLIDES.length;
  const current = SLIDES[index] ?? SLIDES[0];
  const prev = SLIDES[(index - 1 + count) % count] ?? current;
  const next = SLIDES[(index + 1) % count] ?? current;

  const go = (delta: number) => {
    setIndex((value) => (value + delta + count) % count);
  };

  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVideoOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [videoOpen]);

  return (
    <section className="banner-video" id="videos" aria-label="Banner de vídeo">
      <div className="banner-video__bg" aria-hidden>
        <span className="banner-video__edge banner-video__edge--top" />
        <span className="banner-video__edge banner-video__edge--bottom" />
      </div>
      <div className="banner-video__ticker banner-video__ticker--junta" aria-hidden>
        <div className="banner-video__ticker-track">
          <span className="banner-video__ticker-text">{TICKER_TEXT}</span>
          <span className="banner-video__ticker-text">{TICKER_TEXT}</span>
        </div>
      </div>
      <div className="banner-video__ticker banner-video__ticker--low" aria-hidden>
        <div className="banner-video__ticker-track">
          <span className="banner-video__ticker-text">{TICKER_TEXT}</span>
          <span className="banner-video__ticker-text">{TICKER_TEXT}</span>
        </div>
      </div>
      <div className="banner-video__scroll" aria-hidden data-d2-reveal="fade">
        <span className="banner-video__scroll-text">Scroll</span>
        <span className="banner-video__scroll-arrows">
          {[0, 1, 2].map((index) => (
            <svg key={index} viewBox="0 0 48 28" focusable="false">
              <path
                d="M5 5 L24 24 L43 5"
                fill="none"
                stroke="var(--ds-d2-blue-deep, #00398d)"
                strokeWidth="10"
                strokeLinecap="square"
              />
              <path
                d="M5 5 L24 24 L43 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="5.5"
                strokeLinecap="square"
              />
            </svg>
          ))}
        </span>
      </div>

      <div className="banner-video__caption">
        <h2
          className="banner-video__eyebrow"
          data-d2-reveal="tilted"
          data-d2-tilt="-3"
        >
          Videos exclusivos
        </h2>
        <p className="banner-video__subtitle" data-d2-reveal="up" data-d2-delay="0.12">
          Contenido anticipado de{" "}
          <span className="banner-video__highlight">TIKTOK</span>
        </p>
      </div>

      <div className="banner-video__chibis" aria-hidden data-d2-reveal="media">
        <Image
          src="/media/diseno2/chibis-videos.png"
          alt=""
          width={2172}
          height={724}
          unoptimized
          sizes="100vw"
          className="banner-video__chibis-img"
        />
      </div>

      {/* Línea en V por encima de los chibis. */}
      <span className="banner-video__edge banner-video__edge--cut" aria-hidden />

      <div className="banner-video__stamp" aria-hidden data-d2-reveal="pop" data-d2-delay="0.18">
        <Image
          src="/media/flotantes/lapicera-3.png"
          alt=""
          width={1536}
          height={1024}
          unoptimized
          sizes="(max-width: 720px) 40vw, 18rem"
          className="banner-video__stamp-img"
        />
      </div>

      <div className="banner-video__sticker" aria-hidden data-d2-reveal="fade" data-d2-delay="0.1">
        <Image
          src="/media/flotantes/tableta-1.png"
          alt=""
          width={1536}
          height={1024}
          unoptimized
          sizes="(max-width: 720px) 40vw, 15rem"
          className="banner-video__sticker-img"
        />
      </div>

      <div className="banner-video__sticker banner-video__sticker--goma" aria-hidden data-d2-reveal="pop" data-d2-delay="0.24">
        <Image
          src="/media/flotantes/goma-2.png"
          alt=""
          width={1536}
          height={1024}
          unoptimized
          sizes="(max-width: 720px) 35vw, 12rem"
          className="banner-video__sticker-img banner-video__sticker-img--a"
        />
        <Image
          src="/media/flotantes/goma-2.png"
          alt=""
          width={1536}
          height={1024}
          unoptimized
          sizes="(max-width: 720px) 35vw, 12rem"
          className="banner-video__sticker-img banner-video__sticker-img--b"
        />
      </div>

      <div className="banner-video__main">
        <div className="banner-video__media">
          <button
            type="button"
            className="banner-video__nav banner-video__nav--prev"
            aria-label="Póster anterior"
            onClick={() => go(-1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden focusable="false">
              <path d="M15 4 L7 12 L15 20" />
            </svg>
          </button>

          <div className="banner-video__side banner-video__side--prev" aria-hidden data-d2-reveal="fade" data-d2-delay="0.12">
            <Image
              src={prev}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 900px) 40vw, 20vw"
              className="banner-video__img"
            />
          </div>

          <div className="banner-video__frame" data-d2-reveal="clip">
            <Image
              key={current}
              src={current}
              alt={`Póster ${index + 1} de ${count}`}
              fill
              unoptimized
              sizes="(max-width: 900px) 70vw, 34vw"
              className="banner-video__img"
            />
            <button
              type="button"
              className="banner-video__play"
              aria-label="Reproducir video"
              onClick={() => setVideoOpen(true)}
            >
              <svg viewBox="0 0 57 57" aria-hidden focusable="false">
                <circle cx="28.5" cy="28.5" r="28.5" fill="currentColor" />
                <path d="M21 39.34V18.06L39.43 28.7Z" fill="#fff" />
              </svg>
            </button>
          </div>

          <div className="banner-video__side banner-video__side--next" aria-hidden data-d2-reveal="fade" data-d2-delay="0.06">
            <Image
              src={next}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 900px) 40vw, 20vw"
              className="banner-video__img"
            />
          </div>

          <button
            type="button"
            className="banner-video__nav banner-video__nav--next"
            aria-label="Póster siguiente"
            onClick={() => go(1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden focusable="false">
              <path d="M9 4 L17 12 L9 20" />
            </svg>
          </button>

          <a
            className="banner-video__more"
            href={site.links.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            data-d2-reveal="up"
            data-d2-delay="0.16"
          >
            Más
            <svg
              className="banner-video__more-arrow"
              viewBox="0 0 32 16"
              aria-hidden
              focusable="false"
            >
              <path
                d="M2 8 H28 M21 2 L28 8 L21 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>

      {videoOpen ? (
        <div
          className="banner-video__modal"
          role="dialog"
          aria-modal="true"
          aria-label="Video de muestra"
          onClick={(event) => {
            if (event.target === event.currentTarget) setVideoOpen(false);
          }}
        >
          <button
            type="button"
            className="banner-video__modal-close"
            aria-label="Cerrar video"
            onClick={() => setVideoOpen(false)}
          >
            ✕
          </button>
          <video
            className="banner-video__modal-video"
            src={VIDEO_SRC}
            controls
            autoPlay
            playsInline
          />
        </div>
      ) : null}
    </section>
  );
}
