/** Tipos y utilidades de los banners de Novedades (cliente y servidor). */

export const newsBannerMax = 12;
export const newsBannerTitleMax = 90;
export const newsBannerSubtitleMax = 160;
export const newsBannerHrefMax = 500;
export const newsBannerImageUrlMax = 1000;

/** Formato ideal del banner: 16:10. */
export const newsBannerRatio = "16:10";
export const newsBannerRecommendedSize = "1600 × 1000 px";
export const newsBannerMinSize = "1000 × 625 px";

/** Un banner tal como lo lee el panel. */
export type NewsBannerRecord = {
  id: number;
  title: string;
  subtitle: string;
  href: string;
  /** URL externa o ruta del proyecto. Si existe, manda sobre la imagen subida. */
  imageUrl: string;
  hasImage: boolean;
  updatedAt: string;
};

/** Un banner tal como lo consume la home. */
export type NewsBannerPublic = {
  id: number;
  title: string;
  subtitle: string;
  href: string;
  imageUrl: string;
};

export function newsBannerExtension(type: string): string | null {
  if (type === "image/jpeg") return "jpg";
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  return null;
}

/**
 * Banners de serie: los tres que ya usa el diseño.
 * Se usan mientras no haya ninguno configurado (igual que las imágenes del
 * hero caen a los assets de `public/`).
 */
export const newsBannerDefaults = [
  {
    title: "",
    subtitle: "",
    href: "",
    imageUrl: "/media/diseno2/imagenes-diseno3/1.webp",
  },
  {
    title: "",
    subtitle: "",
    href: "",
    imageUrl: "/media/diseno2/imagenes-diseno3/3.webp",
  },
  {
    title: "",
    subtitle: "",
    href: "",
    imageUrl: "/media/diseno2/imagenes-diseno3/4.webp",
  },
] as const;

/**
 * Acepta enlaces web (http/https) y rutas internas ("/…", "#…").
 * Devuelve "" si el valor no es seguro.
 */
export function normalizeNewsHref(value: string): string {
  const raw = value.trim();
  if (!raw) return "";
  if (raw.startsWith("#")) return raw.length > 1 ? raw : "";
  if (raw.startsWith("/")) return raw.startsWith("//") ? "" : raw;
  try {
    const url = new URL(raw);
    if (url.protocol === "http:" || url.protocol === "https:") {
      return url.toString();
    }
  } catch {
    return "";
  }
  return "";
}

/**
 * Imagen del banner: URL web o ruta del proyecto ("/media/…").
 * No admite data: ni rutas relativas sin barra.
 */
export function normalizeNewsImageUrl(value: string): string {
  const raw = value.trim();
  if (!raw) return "";
  if (raw.startsWith("/")) return raw.startsWith("//") ? "" : raw;
  try {
    const url = new URL(raw);
    if (url.protocol === "http:" || url.protocol === "https:") {
      return url.toString();
    }
  } catch {
    return "";
  }
  return "";
}
