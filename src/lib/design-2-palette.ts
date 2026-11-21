/**
 * Paletas de color de Diseño 2.
 * Se aplican como `data-d2-palette` en <html> y sobreescriben los tokens
 * `--ds-d2-*` y los tokens propios del sitio (`--d2-*`).
 */

export type Design2PaletteId =
  | "original"
  | "oceano"
  | "fuego"
  | "menta"
  | "mono"
  | "magenta"
  | "magenta-neon"
  | "fucsia"
  | "pro-magenta-noir"
  | "pro-magenta-pop"
  | "pro-magenta-rosa"
  | "pro-azul";

export type Design2Palette = {
  id: Design2PaletteId;
  label: string;
  /** Tres colores para el selector (fondo, acento, secundario). */
  swatch: readonly [string, string, string];
  /** Paletas experimentales de la sección "Paleta Pro". */
  pro?: boolean;
  /** Descripción corta de la propuesta. */
  note?: string;
};

export const DESIGN2_PALETTES: readonly Design2Palette[] = [
  { id: "original", label: "Original", swatch: ["#5b4a8a", "#ff4f95", "#fefc54"] },
  { id: "oceano", label: "Océano", swatch: ["#1b4f8a", "#2ec5e8", "#8fe3ff"] },
  { id: "fuego", label: "Fuego", swatch: ["#6b2418", "#ff6a3d", "#ffcf5c"] },
  { id: "menta", label: "Menta", swatch: ["#15493d", "#34c99a", "#b9f5cd"] },
  { id: "mono", label: "Monocromo", swatch: ["#2e2e2e", "#8f8f8f", "#f0f0f0"] },
  { id: "magenta", label: "Magenta", swatch: ["#5f1b52", "#ff2fa0", "#f28ada"] },
  { id: "magenta-neon", label: "Neón", swatch: ["#170046", "#ff00c8", "#00e5ff"] },
  { id: "fucsia", label: "Fucsia", swatch: ["#6b2b4f", "#ff7ab8", "#ffe1ee"] },
  {
    id: "pro-magenta-noir",
    label: "Magenta Noir",
    note: "Ciruela profunda + magenta eléctrico + amarillo ácido.",
    swatch: ["#3b0f34", "#ff2d8f", "#ffe14d"],
    pro: true,
  },
  {
    id: "pro-magenta-pop",
    label: "Magenta Pop",
    note: "Magenta saturado con cobalto y blanco puro.",
    swatch: ["#6a1b6b", "#ff3ea5", "#4c6fff"],
    pro: true,
  },
  {
    id: "pro-magenta-rosa",
    label: "Rosa Suave",
    note: "Rosa pastel con ciruela y durazno.",
    swatch: ["#7d2a63", "#ff7ac2", "#ffe9a8"],
    pro: true,
  },
  {
    id: "pro-azul",
    label: "Azul Profundo",
    note: "Gama tonal de azules con celeste y hielo.",
    swatch: ["#213d78", "#4cc9f0", "#bfe6ff"],
    pro: true,
  },
];

export const DESIGN2_PALETTE_STORAGE_KEY = "d2-palette";

export function isDesign2PaletteId(value: unknown): value is Design2PaletteId {
  return DESIGN2_PALETTES.some((palette) => palette.id === value);
}

export function readDesign2Palette(): Design2PaletteId {
  if (typeof window === "undefined") return "original";
  try {
    const stored = window.localStorage.getItem(DESIGN2_PALETTE_STORAGE_KEY);
    return isDesign2PaletteId(stored) ? stored : "original";
  } catch {
    return "original";
  }
}

export function applyDesign2Palette(id: Design2PaletteId) {
  if (typeof document === "undefined" || !isDesign2PaletteId(id)) return;
  document.documentElement.dataset.d2Palette = id;
  try {
    window.localStorage.setItem(DESIGN2_PALETTE_STORAGE_KEY, id);
  } catch {
    // localStorage puede estar bloqueado; la paleta sigue aplicada en la sesión.
  }
}
