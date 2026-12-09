/** Utilidades de contraste para los fondos configurables del sitio. */

export function isDarkColor(value: string): boolean {
  const raw = value.trim().replace("#", "");
  const hex =
    raw.length === 3
      ? raw.split("").map((char) => char + char).join("")
      : raw;
  if (!/^[0-9a-f]{6}$/i.test(hex)) return false;
  const r = parseInt(hex.slice(0, 2), 16) / 255;
  const g = parseInt(hex.slice(2, 4), 16) / 255;
  const b = parseInt(hex.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.52;
}

type AutoTextOptions = {
  /** Si hay una imagen de fondo, se asume un fondo oscuro. */
  hasImage?: boolean;
  /** Color de fondo cuando la configuración está vacía. */
  fallbackBackground?: string;
  dark?: string;
  light?: string;
};

/** Elige blanco o negro (o los colores indicados) según el fondo. */
export function autoTextColor(
  background: string,
  {
    hasImage = false,
    fallbackBackground = "",
    dark = "#f5f5f7",
    light = "#101114",
  }: AutoTextOptions = {},
): string {
  const value = background.trim() || fallbackBackground;
  return hasImage || isDarkColor(value) ? dark : light;
}
