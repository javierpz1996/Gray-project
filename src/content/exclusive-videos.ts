/** Tipos y utilidades de los vídeos exclusivos (cliente y servidor). */

export const exclusiveVideoMax = 12;
export const exclusiveVideoUrlMax = 1000;
export const exclusiveVideoPosterUrlMax = 1000;

/** El póster del carrusel es vertical, 9:16. */
export const exclusiveVideoPosterRatio = "9:16";
export const exclusiveVideoPosterSize = "1080 × 1920 px";
export const exclusiveVideoPosterMinSize = "720 × 1280 px";

/** Tope de subida de vídeo (el body de las Server Actions es de 12 MB). */
export const exclusiveVideoUploadMb = 10;

/** Un vídeo tal como lo lee el panel. */
export type ExclusiveVideoRecord = {
  id: number;
  posterUrl: string;
  hasPoster: boolean;
  videoUrl: string;
  hasVideoFile: boolean;
  updatedAt: string;
};

/** Un vídeo tal como lo consume la home. */
export type ExclusiveVideoPublic = {
  id: number;
  posterUrl: string;
  /** Valor listo para el modal: youtube:ID, tiktok:ID, video:URL o image:URL. */
  modal: string;
};

/** Los tres pósters que ya usa la sección, con el vídeo actual. */
export const exclusiveVideoDefaults = [
  {
    posterUrl: "/media/diseno2/imagenes-diseno3/4.webp",
    videoUrl: "/media/videos/muestra.mp4",
  },
  {
    posterUrl: "/media/diseno2/imagenes-diseno3/5.webp",
    videoUrl: "/media/videos/muestra.mp4",
  },
  {
    posterUrl: "/media/diseno2/imagenes-diseno3/6.webp",
    videoUrl: "/media/videos/muestra.mp4",
  },
] as const;

export function exclusiveVideoPosterExtension(type: string): string | null {
  if (type === "image/jpeg") return "jpg";
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  return null;
}

export function exclusiveVideoExtension(type: string): string | null {
  if (type.startsWith("video/mp4") || type === "video/quicktime") return "mp4";
  if (type.startsWith("video/webm")) return "webm";
  return null;
}

/**
 * URL de imagen o vídeo: web (http/https) o ruta del proyecto ("/…").
 * Devuelve "" si no es segura.
 */
export function normalizeMediaUrl(value: string): string {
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
