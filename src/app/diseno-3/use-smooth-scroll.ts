"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Misma curva que giant-ojosama-anime.com (expo out). */
const EASING = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

/**
 * Scroll suave con Lenis, igual que la referencia:
 * duración 1.2 s, easing expo y rueda suavizada.
 * Devuelve la instancia para integrar anclas, menú y modales.
 */
export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: EASING,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    /* El menú lateral tiene su propio scroll: Lenis no debe secuestrarlo. */
    document
      .querySelectorAll<HTMLElement>(".wb3 .l-nav, .wb3-modal")
      .forEach((element) => element.setAttribute("data-lenis-prevent", ""));

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };
    frame = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return lenisRef;
}
