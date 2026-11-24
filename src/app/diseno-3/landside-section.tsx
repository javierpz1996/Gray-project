"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./landside-section.css";

type Look = {
  name: string;
  code: string;
  note: string;
  price: number;
  img: string;
  vertical: boolean;
  discount?: number;
  temas: number;
  hojas: number;
};

const IMG = (n: number) => `/media/diseno2/imagenes-diseno3/${n}.webp`;

const LOOKS: Look[] = [
  { name: "Window Seat", code: "LS 201", note: "Gate 04. Boarding soon.", price: 985, img: IMG(1), vertical: false, temas: 6, hojas: 48 },
  { name: "Carry-On", code: "LS 203", note: "One bag. No plans.", price: 680, img: IMG(3), vertical: false, discount: 30, temas: 5, hojas: 36 },
  { name: "Red-Eye", code: "LS 207", note: "Landed 05:40. Still dreaming.", price: 365, img: IMG(2), vertical: true, temas: 4, hojas: 32 },
  { name: "Duty Free", code: "LS 211", note: "Last call at the gate.", price: 850, img: IMG(4), vertical: true, discount: 20, temas: 8, hojas: 64 },
  { name: "Layover", code: "LS 214", note: "Three hours. Still waiting.", price: 395, img: IMG(5), vertical: true, temas: 3, hojas: 24 },
  { name: "Arrivals Hall", code: "LS 218", note: "Someone is waiting.", price: 590, img: IMG(6), vertical: true, discount: 15, temas: 7, hojas: 56 },
  { name: "Final Call", code: "LS 222", note: "Doors closing now.", price: 500, img: IMG(7), vertical: false, temas: 5, hojas: 40 },
  { name: "Lost Luggage", code: "LS 226", note: "Left behind on belt 04.", price: 335, img: IMG(1), vertical: false, temas: 4, hojas: 28 },
  { name: "Home Time", code: "LS 230", note: "Welcome home. Mind the gap.", price: 520, img: IMG(2), vertical: true, discount: 10, temas: 6, hojas: 44 },
];

const CHAPTERS = [
  { n: "01", title: "Introducción al dibujo", pages: "Pág. 04 — 09" },
  { n: "02", title: "Materiales y herramientas", pages: "Pág. 10 — 17" },
  { n: "03", title: "El lenguaje de las líneas", pages: "Pág. 18 — 25" },
  { n: "04", title: "Formas y construcción", pages: "Pág. 26 — 35" },
];

const STEP = 0.42;
const TOTAL = LOOKS.length;

/** Réplica animada del carrusel Landside (Scrolltide). */
export function LandsideSection() {
  const [view, setView] = useState<"belt" | "board">("belt");
  const [gridStyle, setGridStyle] = useState<1 | 2 | 3 | 4>(1);
  const [active, setActive] = useState(1);
  const [tagOpen, setTagOpen] = useState(true);
  const [dragAngle, setDragAngle] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [beltWidth, setBeltWidth] = useState(1200);

  const beltRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const dragRef = useRef({ startX: 0, active: false, dragging: false });

  const look = LOOKS[active] ?? LOOKS[0]!;

  useLayoutEffect(() => {
    const measure = () => {
      const belt = beltRef.current;
      if (belt) setBeltWidth(belt.clientWidth);

      const section = sectionRef.current;
      const stage = section?.querySelector(".wb3-ls__stage");
      const toggle = section?.querySelector(".wb3-ls__viewtoggle");
      const tag = section?.querySelector(".wb3-ls__tag");
      if (section && stage && tag) {
        const origin = toggle
          ? toggle.getBoundingClientRect().bottom
          : section.getBoundingClientRect().top;
        const distance = Math.max(
          0,
          tag.getBoundingClientRect().top - origin,
        );
        section.style.setProperty("--wb3-drop", `${Math.round(distance)}px`);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [view]);

  useEffect(() => {
    if (view !== "belt") return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % TOTAL),
      5200,
    );
    return () => window.clearInterval(timer);
  }, [view]);

  const goTo = (dir: number) =>
    setActive((current) => (current + dir + TOTAL) % TOTAL);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      startX: event.clientX,
      active: true,
      dragging: false,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = event.clientX - dragRef.current.startX;

    if (!dragRef.current.dragging) {
      if (Math.abs(dx) < 6) return;
      dragRef.current.dragging = true;
      setDragging(true);
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }

    setDragAngle(dx / (beltWidth * 0.4));
  };

  const onPointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    if (!dragRef.current.dragging) return;
    dragRef.current.dragging = false;
    setDragging(false);
    const steps = Math.round(-dragAngle / STEP);
    if (steps !== 0) {
      setActive((current) => (current + steps + TOTAL * 4) % TOTAL);
    }
    setDragAngle(0);
  };

  return (
    <section ref={sectionRef} id="libros" className="wb3-ls" aria-label="Landside — look editorial">
      <div className="wb3-ls__inner">
        <div className="wb3-ls__topbar">
          <div className="wb3-ls__intro">
            <h2 className="wb3-ls__intro-title">Libros</h2>
            <p className="wb3-ls__intro-text">
              Explora libros completos o elige títulos individuales organizados
              por temática.{" "}
              <span className="wb3-ls__intro-mark">
                Encuentra inspiración, aprende nuevas técnicas
              </span>{" "}
              y lleva tu dibujo al siguiente nivel.
            </p>
          </div>
          <div className="wb3-ls__viewtoggle" role="group" aria-label="Vista">
            <button
              type="button"
              data-active={view === "belt"}
              onClick={() => setView("belt")}
            >
              <svg viewBox="0 0 24 24" aria-hidden>
                <ellipse cx="12" cy="12" rx="9" ry="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <ellipse cx="12" cy="12" rx="4" ry="2.2" fill="currentColor" />
              </svg>
              Amplio
            </button>
            <button
              type="button"
              data-active={view === "board"}
              onClick={() => setView("board")}
            >
              <svg viewBox="0 0 24 24" aria-hidden>
                {[4, 12, 20].map((x) =>
                  [4, 12, 20].map((y) => (
                    <rect key={`${x}-${y}`} x={x - 2} y={y - 2} width="3" height="3" fill="currentColor" />
                  )),
                )}
              </svg>
              Grilla
            </button>
          </div>
        </div>

        {view === "belt" ? (
          <div className="wb3-ls__stage">
            <div
              ref={beltRef}
              className="wb3-ls__belt"
              data-dragging={dragging}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
            >
              {LOOKS.map((item, index) => {
                const raw = index - active;
                const offset = ((raw + TOTAL / 2 + TOTAL) % TOTAL) - TOTAL / 2;
                const angle = offset * STEP + dragAngle;
                const x = Math.sin(angle) * beltWidth * 0.4;
                const y = -(1 - Math.cos(angle)) * 150;
                const scale = 0.55 + 0.45 * Math.cos(angle);
                const blur =
                  index === active ? 0 : 2.2 + Math.abs(offset) * 1.2;
                const opacity = 1 - Math.min(0.45, (1 - Math.cos(angle)) * 0.32);

                return (
                  <button
                    key={`${item.code}-${index}`}
                    type="button"
                    className="wb3-ls__card"
                    data-active={index === active}
                    style={{
                      transform: `translateX(calc(-50% + ${x.toFixed(1)}px)) translateY(${y.toFixed(1)}px) scale(${scale.toFixed(3)})`,
                      filter: `blur(${blur.toFixed(2)}px)`,
                      opacity,
                      zIndex: 10 - Math.abs(Math.round(offset)),
                    }}
                    onClick={() => {
                      setActive(index);
                      setTagOpen(true);
                    }}
                  >
                    <img src={item.img} alt={item.name} draggable={false} />
                    {item.discount ? (
                      <span className="wb3-ls__discount">
                        −{item.discount}%
                      </span>
                    ) : null}
                  </button>
                );
              })}

              <div className="wb3-ls__arrows">
                <button
                  type="button"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={() => goTo(-1)}
                  aria-label="Look anterior"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={() => goTo(1)}
                  aria-label="Look siguiente"
                >
                  ›
                </button>
              </div>
            </div>

            <div
              className="wb3-ls__hang"
              key={look.code}
              data-open={tagOpen}
              aria-hidden={!tagOpen}
            >
              <span className="wb3-ls__thread" aria-hidden />
              <span className="wb3-ls__hook" aria-hidden />
              <aside className="wb3-ls__tag" data-open={tagOpen}>
                <h3 className="wb3-ls__book-title">Fundamentos del dibujo</h3>
                <p className="wb3-ls__book-desc">
                  Aprende los principios esenciales del dibujo desde cero.
                  Descubre cómo observar, construir formas, comprender las
                  proporciones y dar volumen a tus ilustraciones. Una guía
                  práctica para desarrollar tus habilidades y ganar confianza
                  en cada trazo.
                </p>

                <ol className="wb3-ls__book-toc">
                  {CHAPTERS.map((chapter) => (
                    <li key={chapter.n}>
                      <b>{chapter.n}</b>
                      <span>{chapter.title}</span>
                      <em>{chapter.pages}</em>
                    </li>
                  ))}
                </ol>

                <div className="wb3-ls__book-actions">
                  <a className="wb3-ls__book-btn wb3-ls__book-btn--ghost" href="#">
                    Temas individuales
                  </a>
                  <a className="wb3-ls__book-btn wb3-ls__book-btn--solid" href="/details-product">
                    Ver detalles <span aria-hidden>→</span>
                  </a>
                </div>
              </aside>
            </div>
          </div>
        ) : (
          <>
            <div
              className="wb3-ls__grid-styles"
              role="group"
              aria-label="Estilo de las tarjetas"
            >
              <span className="wb3-ls__grid-styles-label">Hover</span>
              {([1, 2, 3, 4] as const).map((style) => (
                <button
                  key={style}
                  type="button"
                  data-active={gridStyle === style}
                  onClick={() => setGridStyle(style)}
                >
                  {String(style).padStart(2, "0")}
                </button>
              ))}
            </div>

            <div className="wb3-ls__grid" data-style={gridStyle}>
              {LOOKS.map((item, index) => ({ item, index }))
                .filter(({ item }) => item.vertical)
                .map(({ item, index }) => (
                  <button
                    key={item.code}
                    type="button"
                    className="wb3-ls__grid-item"
                    data-active={index === active}
                    onClick={() => {
                      setActive(index);
                      setTagOpen(true);
                      setView("belt");
                    }}
                  >
                    <span className="wb3-ls__grid-media">
                      <img src={item.img} alt={item.name} />
                      {item.discount ? (
                        <span className="wb3-ls__discount">
                          −{item.discount}%
                        </span>
                      ) : null}
                      <span className="wb3-ls__grid-shade" aria-hidden="true" />
                      <span className="wb3-ls__grid-info">
                        <span className="wb3-ls__grid-title">{item.name}</span>
                        <span className="wb3-ls__grid-stats">
                          <span>
                            <b>{item.temas}</b> temas
                          </span>
                          <span>
                            <b>{item.hojas}</b> hojas
                          </span>
                        </span>
                        <span className="wb3-ls__grid-note">{item.note}</span>
                        <span className="wb3-ls__grid-price">€{item.price}</span>
                      </span>
                    </span>
                  </button>
                ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
