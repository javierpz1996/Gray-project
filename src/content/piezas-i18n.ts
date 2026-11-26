/** Traducciones al inglés de las piezas del portafolio. */

import type { Pieza } from "@/content/piezas";
import type { Lang } from "@/lib/i18n";

type PiezaOverride = Pick<Pieza, "titulo" | "tecnica" | "alt" | "descripcion">;

export const PIEZAS_EN: Record<string, PiezaOverride> = {
  "sin-titulo-i": {
    titulo: "Untitled (I)",
    tecnica: "Oil on canvas",
    alt: "Abstract composition in neutral tones, Untitled (I), 2025",
    descripcion:
      "First piece in the cycle. Work on layered surfaces and raking light.",
  },
  "sin-titulo-ii": {
    titulo: "Untitled (II)",
    tecnica: "Oil on canvas",
    alt: "Abstract composition in neutral tones, Untitled (II), 2025",
    descripcion: "Second piece in the cycle, in direct dialogue with the first.",
  },
  umbral: {
    titulo: "Threshold",
    tecnica: "Ink on paper",
    alt: "Ink drawing on paper, Threshold, 2024",
  },
  campo: {
    titulo: "Field",
    tecnica: "Lithography",
    alt: "Lithograph on paper, Field, 2024",
    descripcion: "Edition of 30, signed and numbered.",
  },
  deriva: {
    titulo: "Drift",
    tecnica: "Mixed media on paper",
    alt: "Mixed media on paper, Drift, 2023",
  },
  respiracion: {
    titulo: "Breath",
    tecnica: "Oil on canvas",
    alt: "Oil on canvas, Breath, 2023",
  },
};

export function localizePieza(pieza: Pieza, lang: Lang): Pieza {
  if (lang === "es") return pieza;
  const override = PIEZAS_EN[pieza.slug];
  return override ? { ...pieza, ...override } : pieza;
}
