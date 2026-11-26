"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  homeHeroExtension,
  isHomeHeroMediaSlot,
  isHomeHeroVideoSlot,
} from "@/content/home-hero";
import {
  deleteHomeHeroMedia,
  saveHomeHeroMedia,
  saveHomeHeroYoutube,
} from "@/lib/home-hero-store";
import {
  deleteNewsBanner as deleteNewsBannerRecord,
  moveNewsBanner as moveNewsBannerRecord,
  newsBannerExtension,
  newsBannerHrefMax,
  newsBannerImageUrlMax,
  newsBannerSubtitleMax,
  newsBannerTitleMax,
  normalizeNewsHref,
  normalizeNewsImageUrl,
  saveNewsBanner as saveNewsBannerRecord,
} from "@/lib/news-banners";
import {
  deleteExclusiveVideo as deleteExclusiveVideoRecord,
  exclusiveVideoExtension,
  exclusiveVideoPosterExtension,
  exclusiveVideoUrlMax,
  moveExclusiveVideo as moveExclusiveVideoRecord,
  normalizeMediaUrl,
  saveExclusiveVideo as saveExclusiveVideoRecord,
} from "@/lib/exclusive-videos";
import {
  promotionDescriptionMax,
  promotionExtension as promotionImageExtension,
  promotionImageUrl,
  promotionTitleMax,
} from "@/content/promotion";
import {
  deletePromotion as deletePromotionRecord,
  deletePromotionImage as deletePromotionImageRecord,
  readPromotion,
  savePromotion as savePromotionRecord,
} from "@/lib/promotion";
import {
  bookCoverUrl,
  bookDetailMax,
  bookImageExtension,
  bookMediaUrlMax,
  bookTitleMax,
  bookTopicMax,
  bookUrlMax,
  bookVideoExtension,
  deleteBook as deleteBookRecord,
  moveBook as moveBookRecord,
  parseBookTopics,
  readBookBySlug,
  saveBook as saveBookRecord,
  type BookMediaItem,
  type BookMediaSaveInput,
  type BookMediaType,
} from "@/lib/books";
import { parseYoutubeVideoId } from "@/lib/youtube";
import {
  closePanelAdminSession,
  isPanelAdmin,
  openPanelAdminSession,
  passwordMatches,
} from "@/lib/panel-admin-session";

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_VIDEO_BYTES = 10 * 1024 * 1024;

export type PanelResult = { ok: true } | { ok: false; message: string };

export async function enterPanel(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (!process.env.ADMIN_PASSWORD) redirect("/panel?error=config");
  if (!passwordMatches(password)) redirect("/panel?error=clave");
  await openPanelAdminSession();
  redirect("/panel");
}

export async function leavePanel() {
  await closePanelAdminSession();
  redirect("/panel");
}

function storageMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : "";
  if (/SUPABASE_SECRET_KEY/i.test(message)) {
    return "Falta SUPABASE_SECRET_KEY en el entorno del servidor.";
  }
  if (/home_hero|home_hero_config|schema cache|PGRST/i.test(message)) {
    return "Falta la tabla. Ejecuta supabase/home_hero.sql en el SQL Editor de Supabase.";
  }
  return "No se pudo guardar. Intenta de nuevo.";
}

export async function saveHeroMedia(formData: FormData): Promise<PanelResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }

  const slot = String(formData.get("slot") ?? "");
  if (!isHomeHeroMediaSlot(slot)) {
    return { ok: false, message: "Casilla desconocida." };
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, message: "Elige un archivo antes de guardar." };
  }

  const video = isHomeHeroVideoSlot(slot);
  const maxBytes = video ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
  if (file.size > maxBytes) {
    return {
      ok: false,
      message: video
        ? "El vídeo supera 10 MB. Recórtalo o comprímelo."
        : "La imagen supera 8 MB.",
    };
  }

  const extension = homeHeroExtension(file.type);
  const isVideoFile = extension === "mp4" || extension === "webm";
  if (!extension || isVideoFile !== video) {
    return {
      ok: false,
      message: video
        ? "Usa un vídeo MP4 o WebM."
        : "Usa JPG, PNG o WebP.",
    };
  }

  try {
    await saveHomeHeroMedia(
      slot,
      Buffer.from(await file.arrayBuffer()),
      extension,
    );
  } catch (error) {
    return { ok: false, message: storageMessage(error) };
  }

  revalidatePath("/");
  revalidatePath("/panel");
  return { ok: true };
}

export async function removeHeroVideo(): Promise<PanelResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }

  try {
    await deleteHomeHeroMedia("video");
  } catch (error) {
    return { ok: false, message: storageMessage(error) };
  }

  revalidatePath("/");
  revalidatePath("/panel");
  return { ok: true };
}

export async function saveHeroYoutube(formData: FormData): Promise<PanelResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }

  const raw = String(formData.get("youtube") ?? "").trim();
  if (raw && !parseYoutubeVideoId(raw)) {
    return {
      ok: false,
      message: "Pega una URL de YouTube válida o el ID del vídeo.",
    };
  }

  try {
    await saveHomeHeroYoutube(raw);
  } catch (error) {
    return { ok: false, message: storageMessage(error) };
  }

  revalidatePath("/");
  revalidatePath("/panel");
  return { ok: true };
}

function newsStorageMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : "";
  if (/SUPABASE_SECRET_KEY/i.test(message)) {
    return "Falta SUPABASE_SECRET_KEY en el entorno del servidor.";
  }
  if (/news_banners|schema cache|PGRST/i.test(message)) {
    return "Falta la tabla. Ejecuta supabase/news_banners.sql en el SQL Editor de Supabase.";
  }
  return message || "No se pudo guardar. Intenta de nuevo.";
}

export type NewsSaveResult =
  | {
      ok: true;
      id: number;
      slug?: string;
      media?: {
        gallery: BookMediaItem[];
        feature1: BookMediaItem | null;
        feature2: BookMediaItem | null;
        endImage?: BookMediaItem | null;
        topics?: BookMediaItem[][];
      };
    }
  | { ok: false; message: string };

export async function saveNewsBanner(
  formData: FormData,
): Promise<NewsSaveResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }

  const rawId = String(formData.get("id") ?? "").trim();
  const id = rawId ? Number(rawId) : null;
  if (rawId && (!Number.isInteger(id) || Number(id) <= 0)) {
    return { ok: false, message: "Banner desconocido." };
  }

  const title = String(formData.get("title") ?? "").trim();
  const subtitle = String(formData.get("subtitle") ?? "").trim();
  const rawHref = String(formData.get("href") ?? "").trim();
  const rawImageUrl = String(formData.get("imageUrl") ?? "").trim();

  if (title.length > newsBannerTitleMax) {
    return {
      ok: false,
      message: `El título admite como máximo ${newsBannerTitleMax} caracteres.`,
    };
  }
  if (subtitle.length > newsBannerSubtitleMax) {
    return {
      ok: false,
      message: `El subtítulo admite como máximo ${newsBannerSubtitleMax} caracteres.`,
    };
  }
  if (rawHref.length > newsBannerHrefMax) {
    return { ok: false, message: "El enlace es demasiado largo." };
  }
  if (rawHref && !normalizeNewsHref(rawHref)) {
    return {
      ok: false,
      message: "El enlace debe empezar por https://, http://, / o #.",
    };
  }

  if (rawImageUrl.length > newsBannerImageUrlMax) {
    return { ok: false, message: "La URL de la imagen es demasiado larga." };
  }
  if (rawImageUrl && !normalizeNewsImageUrl(rawImageUrl)) {
    return {
      ok: false,
      message:
        "La URL de la imagen debe empezar por https://, http:// o / (ruta del proyecto).",
    };
  }

  const file = formData.get("file");
  let image: { bytes: Buffer; extension: string } | null = null;

  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_IMAGE_BYTES) {
      return { ok: false, message: "La imagen supera 8 MB." };
    }
    const extension = newsBannerExtension(file.type);
    if (!extension) {
      return { ok: false, message: "Usa JPG, PNG o WebP." };
    }
    image = { bytes: Buffer.from(await file.arrayBuffer()), extension };
  }

  if (!id && !image && !rawImageUrl && !title) {
    return {
      ok: false,
      message: "Añade una imagen (archivo o URL) o escribe un título.",
    };
  }

  try {
    const savedId = await saveNewsBannerRecord({
      id,
      title,
      subtitle,
      href: rawHref,
      imageUrl: rawImageUrl,
      image,
    });
    revalidatePath("/");
    revalidatePath("/panel");
    return { ok: true, id: savedId };
  } catch (error) {
    return { ok: false, message: newsStorageMessage(error) };
  }
}

export async function deleteNewsBanner(id: number): Promise<PanelResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Banner desconocido." };
  }

  try {
    await deleteNewsBannerRecord(id);
  } catch (error) {
    return { ok: false, message: newsStorageMessage(error) };
  }

  revalidatePath("/");
  revalidatePath("/panel");
  return { ok: true };
}

export async function moveNewsBanner(
  id: number,
  direction: "up" | "down",
): Promise<PanelResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Banner desconocido." };
  }

  try {
    await moveNewsBannerRecord(id, direction === "up" ? "up" : "down");
  } catch (error) {
    return { ok: false, message: newsStorageMessage(error) };
  }

  revalidatePath("/");
  revalidatePath("/panel");
  return { ok: true };
}

function videoStorageMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : "";
  if (/SUPABASE_SECRET_KEY/i.test(message)) {
    return "Falta SUPABASE_SECRET_KEY en el entorno del servidor.";
  }
  if (/exclusive_videos|schema cache|PGRST/i.test(message)) {
    return "Falta la tabla. Ejecuta supabase/exclusive_videos.sql en el SQL Editor de Supabase.";
  }
  return message || "No se pudo guardar. Intenta de nuevo.";
}

export async function saveExclusiveVideo(
  formData: FormData,
): Promise<NewsSaveResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }

  const rawId = String(formData.get("id") ?? "").trim();
  const id = rawId ? Number(rawId) : null;
  if (rawId && (!Number.isInteger(id) || Number(id) <= 0)) {
    return { ok: false, message: "Vídeo desconocido." };
  }

  const rawPosterUrl = String(formData.get("posterUrl") ?? "").trim();
  const rawVideoUrl = String(formData.get("videoUrl") ?? "").trim();

  if (rawPosterUrl.length > exclusiveVideoUrlMax) {
    return { ok: false, message: "La URL del póster es demasiado larga." };
  }
  if (rawVideoUrl.length > exclusiveVideoUrlMax) {
    return { ok: false, message: "La URL del vídeo es demasiado larga." };
  }
  if (rawPosterUrl && !normalizeMediaUrl(rawPosterUrl)) {
    return {
      ok: false,
      message: "La URL del póster debe empezar por https://, http:// o /.",
    };
  }
  if (rawVideoUrl && !normalizeMediaUrl(rawVideoUrl)) {
    return {
      ok: false,
      message: "La URL del vídeo debe empezar por https://, http:// o /.",
    };
  }

  const posterFile = formData.get("posterFile");
  const videoFile = formData.get("videoFile");

  let poster: { bytes: Buffer; extension: string } | null = null;
  let video: { bytes: Buffer; extension: string } | null = null;

  if (posterFile instanceof File && posterFile.size > 0) {
    if (posterFile.size > MAX_IMAGE_BYTES) {
      return { ok: false, message: "El póster supera 8 MB." };
    }
    const extension = exclusiveVideoPosterExtension(posterFile.type);
    if (!extension) {
      return { ok: false, message: "El póster debe ser JPG, PNG o WebP." };
    }
    poster = {
      bytes: Buffer.from(await posterFile.arrayBuffer()),
      extension,
    };
  }

  if (videoFile instanceof File && videoFile.size > 0) {
    if (videoFile.size > MAX_VIDEO_BYTES) {
      return {
        ok: false,
        message: "El vídeo supera 10 MB. Súbelo a YouTube y pega la URL.",
      };
    }
    const extension = exclusiveVideoExtension(videoFile.type);
    if (!extension) {
      return { ok: false, message: "El vídeo debe ser MP4 o WebM." };
    }
    video = {
      bytes: Buffer.from(await videoFile.arrayBuffer()),
      extension,
    };
  }

  if (!id && !poster && !rawPosterUrl) {
    return {
      ok: false,
      message: "Añade un póster (archivo o URL) para crear el vídeo.",
    };
  }

  try {
    const savedId = await saveExclusiveVideoRecord({
      id,
      posterUrl: rawPosterUrl,
      poster,
      videoUrl: rawVideoUrl,
      video,
    });
    revalidatePath("/");
    revalidatePath("/panel");
    return { ok: true, id: savedId };
  } catch (error) {
    return { ok: false, message: videoStorageMessage(error) };
  }
}

export async function deleteExclusiveVideo(id: number): Promise<PanelResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Vídeo desconocido." };
  }

  try {
    await deleteExclusiveVideoRecord(id);
  } catch (error) {
    return { ok: false, message: videoStorageMessage(error) };
  }

  revalidatePath("/");
  revalidatePath("/panel");
  return { ok: true };
}

export async function moveExclusiveVideo(
  id: number,
  direction: "up" | "down",
): Promise<PanelResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Vídeo desconocido." };
  }

  try {
    await moveExclusiveVideoRecord(id, direction === "up" ? "up" : "down");
  } catch (error) {
    return { ok: false, message: videoStorageMessage(error) };
  }

  revalidatePath("/");
  revalidatePath("/panel");
  return { ok: true };
}

function bookStorageMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : "";
  if (/SUPABASE_SECRET_KEY/i.test(message)) {
    return "Falta SUPABASE_SECRET_KEY en el entorno del servidor.";
  }
  if (/landside_books|schema cache|PGRST/i.test(message)) {
    return "Falta la tabla. Ejecuta supabase/landside_books.sql en el SQL Editor de Supabase.";
  }
  return message || "No se pudo guardar. Intenta de nuevo.";
}

export async function saveBook(formData: FormData): Promise<NewsSaveResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }

  const rawId = String(formData.get("id") ?? "").trim();
  const id = rawId ? Number(rawId) : null;
  if (rawId && (!Number.isInteger(id) || Number(id) <= 0)) {
    return { ok: false, message: "Libro desconocido." };
  }

  const title = String(formData.get("title") ?? "").trim();
  const detail = String(formData.get("detail") ?? "").trim();
  const detailTitle = String(formData.get("detailTitle") ?? "").trim();
  const detailSubtitle = String(formData.get("detailSubtitle") ?? "").trim();
  const rawImageUrl = String(formData.get("imageUrl") ?? "").trim();
  const endEyebrow = String(formData.get("endEyebrow") ?? "").trim();
  const endTitle = String(formData.get("endTitle") ?? "").trim();
  const endDescription = String(formData.get("endDescription") ?? "").trim();
  const endPriceArs = String(formData.get("endPriceArs") ?? "").trim();
  const endPriceUsd = String(formData.get("endPriceUsd") ?? "").trim();

  if (title.length > bookTitleMax) {
    return {
      ok: false,
      message: `El título admite como máximo ${bookTitleMax} caracteres.`,
    };
  }
  if (detail.length > bookDetailMax) {
    return {
      ok: false,
      message: `La descripción admite como máximo ${bookDetailMax} caracteres.`,
    };
  }
  if (detailTitle.length > 90) {
    return { ok: false, message: "El título del detalle es demasiado largo." };
  }
  if (detailSubtitle.length > 400) {
    return { ok: false, message: "El subtítulo del detalle es demasiado largo." };
  }
  if (endEyebrow.length > 90 || endTitle.length > 90) {
    return { ok: false, message: "El rótulo o el título del slide 3 es demasiado largo." };
  }
  if (endDescription.length > 800) {
    return { ok: false, message: "La descripción del slide 3 es demasiado larga." };
  }
  if (endPriceArs.length > 40 || endPriceUsd.length > 40) {
    return { ok: false, message: "El precio del slide 3 es demasiado largo." };
  }

  let rawEndTopics: unknown = [];
  try {
    rawEndTopics = JSON.parse(String(formData.get("endTopics") ?? "[]"));
  } catch {
    rawEndTopics = [];
  }
  const endTopics = (Array.isArray(rawEndTopics) ? rawEndTopics : [])
    .map((topic) => String(topic).replace(/\s+/g, " ").trim().slice(0, 120))
    .filter(Boolean)
    .slice(0, 40);
  if (rawImageUrl.length > bookUrlMax) {
    return { ok: false, message: "La URL de la portada es demasiado larga." };
  }
  if (rawImageUrl && !bookCoverUrl(rawImageUrl)) {
    return {
      ok: false,
      message: "La URL de la portada debe empezar por https://, http:// o /.",
    };
  }

  let rawTopics: unknown = [];
  try {
    rawTopics = JSON.parse(String(formData.get("topics") ?? "[]"));
  } catch {
    rawTopics = [];
  }
  if (Array.isArray(rawTopics) && rawTopics.length > bookTopicMax) {
    return {
      ok: false,
      message: `Máximo ${bookTopicMax} temas por libro.`,
    };
  }
  const topics = parseBookTopics(rawTopics);

  const file = formData.get("file");
  let image: { bytes: Buffer; extension: string } | null = null;

  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_IMAGE_BYTES) {
      return { ok: false, message: "La portada supera 8 MB." };
    }
    const extension = bookImageExtension(file.type);
    if (!extension) {
      return { ok: false, message: "La portada debe ser JPG, PNG o WebP." };
    }
    image = { bytes: Buffer.from(await file.arrayBuffer()), extension };
  }

  if (!id && !image && !rawImageUrl) {
    return {
      ok: false,
      message: "Añade una portada (archivo o URL) para crear el libro.",
    };
  }

  /* Multimedia del slide 1. El panel manda un JSON con el orden y, aparte,
     los archivos elegidos en `mediaFile:<key>`. */
  type RawMedia = {
    key?: string;
    id?: number | null;
    type?: string;
    url?: string;
  };
  type RawMediaForm = {
    gallery?: RawMedia[];
    feature1?: RawMedia | null;
    feature2?: RawMedia | null;
    endImage?: RawMedia | null;
    topics?: { index?: number; items?: RawMedia[] }[];
  };

  let rawMedia: RawMediaForm = {};
  try {
    rawMedia = JSON.parse(String(formData.get("media") ?? "{}")) as RawMediaForm;
  } catch {
    rawMedia = {};
  }

  let mediaError: string | null = null;

  async function readMedia(
    raw: RawMedia | null | undefined,
  ): Promise<BookMediaSaveInput | null> {
    if (!raw) return null;
    const type: BookMediaType = raw.type === "video" ? "video" : "image";
    const url = String(raw.url ?? "").trim();
    if (url.length > bookMediaUrlMax) {
      mediaError = "Una de las URLs de multimedia es demasiado larga.";
      return null;
    }
    if (url && !bookCoverUrl(url)) {
      mediaError =
        "Las URLs de multimedia deben empezar por https://, http:// o /.";
      return null;
    }

    const mediaId =
      typeof raw.id === "number" && Number.isInteger(raw.id) && raw.id > 0
        ? raw.id
        : null;

    const mediaFile = raw.key ? formData.get(`mediaFile:${raw.key}`) : null;
    let media: { bytes: Buffer; extension: string } | null = null;

    if (mediaFile instanceof File && mediaFile.size > 0) {
      if (type === "image") {
        if (mediaFile.size > MAX_IMAGE_BYTES) {
          mediaError = "Cada imagen del detalle debe pesar menos de 8 MB.";
          return null;
        }
        const extension = bookImageExtension(mediaFile.type);
        if (!extension) {
          mediaError = "Las imágenes deben ser JPG, PNG o WebP.";
          return null;
        }
        media = { bytes: Buffer.from(await mediaFile.arrayBuffer()), extension };
      } else {
        if (mediaFile.size > MAX_VIDEO_BYTES) {
          mediaError = "Cada vídeo del detalle debe pesar menos de 10 MB.";
          return null;
        }
        const extension = bookVideoExtension(mediaFile.type);
        if (!extension) {
          mediaError = "Los vídeos deben ser MP4 o WebM.";
          return null;
        }
        media = { bytes: Buffer.from(await mediaFile.arrayBuffer()), extension };
      }
    }

    if (!mediaId && !media && !url) return null;
    return { id: mediaId, type, url, file: media };
  }

  const galleryRaw = Array.isArray(rawMedia.gallery)
    ? rawMedia.gallery.slice(0, 8)
    : [];
  const gallery: BookMediaSaveInput[] = [];
  for (const item of galleryRaw) {
    const parsed = await readMedia(item);
    if (parsed) gallery.push(parsed);
  }
  const feature1 = await readMedia(rawMedia.feature1);
  const feature2 = await readMedia(rawMedia.feature2);
  const endImage = await readMedia(rawMedia.endImage);

  const topicImages: BookMediaSaveInput[][] = topics.map(() => []);
  if (Array.isArray(rawMedia.topics)) {
    for (const group of rawMedia.topics) {
      const index = Number(group.index);
      if (!Number.isInteger(index) || index < 0 || index >= topics.length) {
        continue;
      }
      const items = Array.isArray(group.items) ? group.items : [];
      for (const raw of items) {
        const parsed = await readMedia(raw);
        if (parsed) topicImages[index]?.push(parsed);
      }
    }
  }

  if (mediaError) {
    return { ok: false, message: mediaError };
  }

  try {
    const saved = await saveBookRecord({
      id,
      title,
      detail,
      detailTitle,
      detailSubtitle,
      imageUrl: rawImageUrl,
      topics,
      gallery,
      feature1,
      feature2,
      topicImages,
      endEyebrow,
      endTitle,
      endDescription,
      endTopics,
      endPriceArs,
      endPriceUsd,
      endImage,
      image,
    });
    revalidatePath("/");
    revalidatePath("/panel");
    const savedBook = await readBookBySlug(saved.slug);
    return {
      ok: true,
      id: saved.id,
      slug: saved.slug,
      media: savedBook
        ? {
            gallery: savedBook.gallery,
            feature1: savedBook.feature1,
            feature2: savedBook.feature2,
            endImage: savedBook.end.image,
            topics: savedBook.topics.map((topic) => topic.images),
          }
        : undefined,
    };
  } catch (error) {
    return { ok: false, message: bookStorageMessage(error) };
  }
}

export async function deleteBook(id: number): Promise<PanelResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Libro desconocido." };
  }

  try {
    await deleteBookRecord(id);
  } catch (error) {
    return { ok: false, message: bookStorageMessage(error) };
  }

  revalidatePath("/");
  revalidatePath("/panel");
  return { ok: true };
}

export async function moveBook(
  id: number,
  direction: "up" | "down",
): Promise<PanelResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Libro desconocido." };
  }

  try {
    await moveBookRecord(id, direction === "up" ? "up" : "down");
  } catch (error) {
    return { ok: false, message: bookStorageMessage(error) };
  }

  revalidatePath("/");
  revalidatePath("/panel");
  return { ok: true };
}

function promotionStorageMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : "";
  if (/SUPABASE_SECRET_KEY/i.test(message)) {
    return "Falta SUPABASE_SECRET_KEY en el entorno del servidor.";
  }
  if (/promotions|schema cache|PGRST/i.test(message)) {
    return "Falta la tabla. Ejecuta supabase/promotions.sql en el SQL Editor de Supabase.";
  }
  return message || "No se pudo guardar. Intenta de nuevo.";
}

export type PromotionSaveResult =
  | { ok: true; id: number }
  | { ok: false; message: string };

export async function savePromotion(
  formData: FormData,
): Promise<PromotionSaveResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }

  const rawId = String(formData.get("id") ?? "").trim();
  const id = rawId ? Number(rawId) : null;
  if (rawId && (!Number.isInteger(id) || Number(id) <= 0)) {
    return { ok: false, message: "Promoción desconocida." };
  }

  const enabled = formData.get("enabled") === "on";
  const confetti = formData.get("confetti") === "on";
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const rawImageUrl = String(formData.get("imageUrl") ?? "").trim();

  if (title.length > promotionTitleMax) {
    return { ok: false, message: "El título de la promoción es demasiado largo." };
  }
  if (description.length > promotionDescriptionMax) {
    return { ok: false, message: "La descripción de la promoción es demasiado larga." };
  }
  if (rawImageUrl.length > 1000) {
    return { ok: false, message: "La URL de la imagen es demasiado larga." };
  }
  if (rawImageUrl && !promotionImageUrl(rawImageUrl)) {
    return {
      ok: false,
      message: "La URL de la imagen debe empezar por https://, http:// o /.",
    };
  }

  const file = formData.get("file");
  let image: { bytes: Buffer; extension: string } | null = null;

  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_IMAGE_BYTES) {
      return { ok: false, message: "La imagen supera 8 MB." };
    }
    const extension = promotionImageExtension(file.type);
    if (!extension) {
      return { ok: false, message: "Usa JPG, PNG o WebP." };
    }
    image = { bytes: Buffer.from(await file.arrayBuffer()), extension };
  }

  if (enabled && !image && !rawImageUrl) {
    /* Puede haber una imagen ya guardada en la base: en ese caso no hace falta
       volver a subirla para editar el título o la descripción. */
    let hasStoredImage = false;
    if (id) {
      try {
        hasStoredImage = Boolean((await readPromotion(id))?.hasImage);
      } catch {
        hasStoredImage = false;
      }
    }
    if (!hasStoredImage) {
      return { ok: false, message: "Añade una imagen para activar la promoción." };
    }
  }

  try {
    const savedId = await savePromotionRecord({
      id,
      enabled,
      confetti,
      title,
      description,
      imageUrl: rawImageUrl,
      image,
    });
    revalidatePath("/");
    revalidatePath("/panel");
    return { ok: true, id: savedId };
  } catch (error) {
    return { ok: false, message: promotionStorageMessage(error) };
  }
}

export async function removePromotionImage(id: number): Promise<PanelResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Promoción desconocida." };
  }

  try {
    await deletePromotionImageRecord(id);
  } catch (error) {
    return { ok: false, message: promotionStorageMessage(error) };
  }

  revalidatePath("/");
  revalidatePath("/panel");
  return { ok: true };
}

export async function deletePromotion(id: number): Promise<PanelResult> {
  if (!(await isPanelAdmin())) {
    return { ok: false, message: "La sesión caducó. Vuelve a entrar." };
  }
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, message: "Promoción desconocida." };
  }

  try {
    await deletePromotionRecord(id);
  } catch (error) {
    return { ok: false, message: promotionStorageMessage(error) };
  }

  revalidatePath("/");
  revalidatePath("/panel");
  return { ok: true };
}
