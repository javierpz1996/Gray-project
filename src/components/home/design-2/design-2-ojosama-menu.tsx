"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { COVER2_KILL_BLUE_MENU } from "@/content/cover-2-kill-blue-menu";
import {
  DESIGN2_PALETTES,
  applyDesign2Palette,
  readDesign2Palette,
  type Design2PaletteId,
} from "@/lib/design-2-palette";
import "./design-2-ojosama-menu.css";

const ITEMS = COVER2_KILL_BLUE_MENU;
const RIGHT_COLUMN = Math.ceil(ITEMS.length / 2);

/**
 * Menú de Diseño 2, copia del botón + overlay de giant-ojosama-anime.com.
 * Solo se monta en /diseno-2.
 */
export function Design2OjosamaMenu() {
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState<Design2PaletteId>("original");
  const closeRef = useRef<HTMLButtonElement>(null);

  /* Aplica la paleta guardada al cargar (la página queda con su color). */
  useEffect(() => {
    applyDesign2Palette(readDesign2Palette());
  }, []);

  const selectPalette = (id: Design2PaletteId) => {
    setPalette(id);
    applyDesign2Palette(id);
  };

  useEffect(() => {
    const id = "d2-teko-font";
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=LINE+Seed+JP:wght@400;700;800&family=Teko:wght@300..700&display=swap";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <header id="d2-oj-menu" className="d2-oj__header" data-open={open} inert={!open}>
        <div className="d2-oj__bg" aria-hidden>
          <div className="d2-oj__dec d2-oj__dec--right">
            <Image src="/media/diseno2/menu-decoracion/dec-puntos-grande.png" alt="" fill sizes="360px" />
          </div>
          <div className="d2-oj__dec d2-oj__dec--right-small">
            <Image src="/media/diseno2/menu-decoracion/dec-puntos-pequeno.png" alt="" fill sizes="130px" />
          </div>
          <div className="d2-oj__dec d2-oj__dec--left">
            <Image src="/media/diseno2/menu-decoracion/dec-puntos-pequeno.png" alt="" fill sizes="200px" />
          </div>
        </div>
        <div className="d2-oj__abs">
          <div className="d2-oj__main">
            <nav className="d2-oj__gnav" aria-label="Secciones">
              <ul className="d2-oj__list">
                {ITEMS.map((item, index) => (
                  <li
                    key={item.label}
                    className={index < RIGHT_COLUMN ? "d2-oj__item d2-oj__item--right" : "d2-oj__item"}
                  >
                    <Link className="d2-oj__link" href={item.href} onClick={() => setOpen(false)}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="d2-oj__palettes" role="group" aria-label="Paleta de colores">
              <span className="d2-oj__palettes-label">Paleta</span>
              <div className="d2-oj__swatches">
                {DESIGN2_PALETTES.filter((entry) => !entry.pro).map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    className="d2-oj__swatch"
                    data-active={palette === entry.id}
                    aria-pressed={palette === entry.id}
                    aria-label={`Paleta ${entry.label}`}
                    title={entry.label}
                    onClick={() => selectPalette(entry.id)}
                  >
                    <span
                      className="d2-oj__swatch-dots"
                      aria-hidden
                      style={{
                        background: `conic-gradient(from 0deg, ${entry.swatch[0]} 0 33.33%, ${entry.swatch[1]} 33.33% 66.66%, ${entry.swatch[2]} 66.66% 100%)`,
                      }}
                    />
                    <span className="d2-oj__swatch-name">{entry.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="d2-oj__palettes d2-oj__palettes--pro" role="group" aria-label="Paleta Pro">
              <span className="d2-oj__palettes-label">
                Paleta Pro
                <span className="d2-oj__pro-badge">PRO</span>
              </span>
              <div className="d2-oj__swatches">
                <button
                  type="button"
                  className="d2-oj__swatch d2-oj__swatch--reset"
                  data-active={palette === "original"}
                  aria-pressed={palette === "original"}
                  aria-label="Volver a la paleta original"
                  title="Original (restaurar)"
                  onClick={() => selectPalette("original")}
                >
                  <span
                    className="d2-oj__swatch-dots d2-oj__swatch-dots--reset"
                    aria-hidden
                  />
                  <span className="d2-oj__swatch-name">Original</span>
                </button>
                {DESIGN2_PALETTES.filter((entry) => entry.pro).map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    className="d2-oj__swatch"
                    data-active={palette === entry.id}
                    aria-pressed={palette === entry.id}
                    aria-label={`Paleta ${entry.label}`}
                    title={entry.note ?? entry.label}
                    onClick={() => selectPalette(entry.id)}
                  >
                    <span
                      className="d2-oj__swatch-dots"
                      aria-hidden
                      style={{
                        background: `conic-gradient(from 0deg, ${entry.swatch[0]} 0 33.33%, ${entry.swatch[1]} 33.33% 66.66%, ${entry.swatch[2]} 66.66% 100%)`,
                      }}
                    />
                    <span className="d2-oj__swatch-name">{entry.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="d2-oj__btn">
        <button
          ref={closeRef}
          type="button"
          className="d2-oj-btn"
          data-open={open}
          aria-expanded={open}
          aria-controls="d2-oj-menu"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => {
            if (!open) setPalette(readDesign2Palette());
            setOpen((value) => !value);
          }}
        >
          <span className="d2-oj-btn__inner">
            <span className="d2-oj-btn__txt" />
            <span className="d2-oj-btn__bars" aria-hidden>
              <span />
              <span />
            </span>
          </span>
        </button>
      </div>
    </>
  );
}
