/** Promociones de entrada al sitio (aviso tipo modal). */

export const promotionTitleMax = 90;
export const promotionDescriptionMax = 400;
export const promotionUrlMax = 1000;
export const promotionMax = 20;

export type PromotionRecord = {
  id: number;
  enabled: boolean;
  confetti: boolean;
  title: string;
  description: string;
  imageUrl: string;
  hasImage: boolean;
  updatedAt: string;
};

export type PromotionPublic = {
  enabled: boolean;
  confetti: boolean;
  title: string;
  description: string;
  imageUrl: string;
  version: string;
};

/** Borrador en memoria para crear una promoción nueva desde el panel. */
export function emptyPromotion(): PromotionRecord {
  return {
    id: 0,
    enabled: false,
    confetti: false,
    title: "",
    description: "",
    imageUrl: "",
    hasImage: false,
    updatedAt: "",
  };
}

export function promotionExtension(type: string): string | null {
  if (type === "image/jpeg") return "jpg";
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  return null;
}

export function promotionImageUrl(value: string): string {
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
