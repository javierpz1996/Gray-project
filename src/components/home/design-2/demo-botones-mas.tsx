"use client";

import "./demo-botones-mas.css";

function Arrow() {
  return (
    <svg
      className="mbo__arrow"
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
  );
}

const OPTIONS = [
  {
    id: "01",
    className: "mbo-btn mbo-btn--shine",
    title: "Brillo que barre",
    text: "El paralelogramo actual con un destello que cruza al pasar el mouse.",
    content: (
      <>
        Más <Arrow />
      </>
    ),
  },
  {
    id: "02",
    className: "mbo-btn mbo-btn--fill",
    title: "Relleno desde la izquierda",
    text: "El azul del menú entra en diagonal y la tipografía pasa a blanco.",
    content: (
      <>
        Más <Arrow />
      </>
    ),
  },
  {
    id: "03",
    className: "mbo-btn mbo-btn--pop",
    title: "Sticker que salta",
    text: "Se inclina, crece y la sombra dura se separa como calcomanía.",
    content: (
      <>
        Más <Arrow />
      </>
    ),
  },
  {
    id: "04",
    className: "mbo-btn mbo-btn--ticker",
    title: "Cinta MÁS · MÁS",
    text: "Al hover el texto corre en bucle dentro del botón, con la flecha fija.",
    content: (
      <>
        <span className="mbo-ticker" aria-hidden>
          <span className="mbo-ticker__track">
            <span>Más · Más · Más · </span>
            <span>Más · Más · Más · </span>
          </span>
        </span>
        <span className="mbo-ticker__label">Más</span>
        <Arrow />
      </>
    ),
  },
  {
    id: "05",
    className: "mbo-btn mbo-btn--press",
    title: "Botón que se hunde",
    text: "Sombra dura tipo imprenta: al presionar baja y la sombra desaparece.",
    content: (
      <>
        Más <Arrow />
      </>
    ),
  },
  {
    id: "06",
    className: "mbo-btn mbo-btn--halftone",
    title: "Tramado que vibra",
    text: "Fondo de puntos en movimiento y flecha con rebote al hover.",
    content: (
      <>
        Más <Arrow />
      </>
    ),
  },
] as const;

/** Galería de variantes animadas para el botón MÁS. */
export function DemoBotonesMas() {
  return (
    <div className="mbo-grid">
      {OPTIONS.map((option) => (
        <figure key={option.id} className="mbo-card">
          <div className="mbo-stage">
            <button type="button" className={option.className}>
              {option.content}
            </button>
          </div>
          <figcaption>
            <span className="mbo-card__id">{option.id}</span>
            <span className="mbo-card__title">{option.title}</span>
            <span className="mbo-card__text">{option.text}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
