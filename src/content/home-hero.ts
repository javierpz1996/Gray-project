/** Constantes compartidas del hero de la home (cliente y servidor). */

export const homeHeroMediaSlots = [
  "slide-1",
  "slide-2",
  "slide-3",
  "banner-1",
  "video",
] as const;

/** ID de YouTube que se usa cuando no hay archivo ni URL propia. */
export const DEFAULT_HERO_YOUTUBE_ID = "VbadywNSKTs";

export type HomeHeroMediaSlot = (typeof homeHeroMediaSlots)[number];

export const homeHeroMediaLabels: Record<HomeHeroMediaSlot, string> = {
  "slide-1": "Imagen 1",
  "slide-2": "Imagen 2",
  "slide-3": "Imagen 3",
  "banner-1": "Banner bajo Libros",
  video: "Vídeo del hero",
};

/** Assets actuales del site: se usan mientras no haya archivo subido. */
export const homeHeroMediaFallback: Partial<Record<HomeHeroMediaSlot, string>> = {
  "slide-1": "/media/diseno2/imagenes-diseno3/2.webp",
  "slide-2": "/media/diseno2/imagenes-diseno3/4.webp",
  "slide-3": "/media/diseno2/imagenes-diseno3/6.webp",
  "banner-1": "/media/diseno2/imagenes-diseno3/7.webp",
};

export function isHomeHeroMediaSlot(value: string): value is HomeHeroMediaSlot {
  return (homeHeroMediaSlots as readonly string[]).includes(value);
}

export function isHomeHeroVideoSlot(slot: HomeHeroMediaSlot): boolean {
  return slot === "video";
}

export function homeHeroExtension(type: string): string | null {
  if (type === "image/jpeg") return "jpg";
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  if (type.startsWith("video/mp4") || type === "video/quicktime") return "mp4";
  if (type.startsWith("video/webm")) return "webm";
  return null;
}
