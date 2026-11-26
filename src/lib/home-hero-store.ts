/**
 * Medios del hero de la home (Diseño 3).
 *
 * Las imágenes y el vídeo viven en Supabase (`public.home_hero`). Si un slot
 * no tiene archivo, la ruta de API redirige al asset estático de `public/`,
 * así el sitio nunca queda vacío.
 *
 * La configuración de YouTube vive en `public.home_hero_config`.
 */

import {
  homeHeroExtension,
  homeHeroMediaFallback,
  homeHeroMediaLabels,
  homeHeroMediaSlots,
  isHomeHeroMediaSlot,
  isHomeHeroVideoSlot,
  type HomeHeroMediaSlot,
} from "@/content/home-hero";
import { createSupabaseAdmin } from "@/lib/supabase/client";

export {
  homeHeroExtension,
  homeHeroMediaFallback,
  homeHeroMediaLabels,
  homeHeroMediaSlots,
  isHomeHeroMediaSlot,
  isHomeHeroVideoSlot,
};
export type { HomeHeroMediaSlot };

const MEDIA_TABLE = "home_hero";
const CONFIG_TABLE = "home_hero_config";

const contentTypes: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  mp4: "video/mp4",
  webm: "video/webm",
};

function decodeBytea(value: unknown): Buffer {
  if (Buffer.isBuffer(value)) return value;
  if (value instanceof Uint8Array) return Buffer.from(value);
  if (value instanceof ArrayBuffer) return Buffer.from(value);
  const text = String(value);
  if (text.startsWith("\\x")) return Buffer.from(text.slice(2), "hex");
  return Buffer.from(text, "base64");
}

/* Caché de proceso: evita 6 lecturas a Supabase por cada visita al hero.
   Se invalida al guardar desde el panel. Usa una época (no `Date.now()`),
   porque este módulo también se evalúa durante el prerender del panel. */
type Cached<T> = { value: T; epoch: number };
const cacheEpoch = { current: 0 };
const mediaCache = new Map<HomeHeroMediaSlot, Cached<{ bytes: Buffer; contentType: string } | null>>();
const existsCache = new Map<HomeHeroMediaSlot, Cached<boolean>>();
let youtubeCache: Cached<string> | null = null;

function cacheGet<T>(entry: Cached<T> | undefined): T | undefined {
  if (!entry || entry.epoch !== cacheEpoch.current) return undefined;
  return entry.value;
}

function cacheSet<T>(value: T): Cached<T> {
  return { value, epoch: cacheEpoch.current };
}

export function clearHomeHeroCache(): void {
  cacheEpoch.current += 1;
  mediaCache.clear();
  existsCache.clear();
  youtubeCache = null;
}

export async function readHomeHeroMedia(
  slot: HomeHeroMediaSlot,
): Promise<{ bytes: Buffer; contentType: string } | null> {
  const cached = cacheGet(mediaCache.get(slot));
  if (cached !== undefined) return cached;
  if (!process.env.SUPABASE_SECRET_KEY) {
    mediaCache.set(slot, cacheSet(null));
    return null;
  }

  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from(MEDIA_TABLE)
    .select("content_type, image")
    .eq("slot", slot)
    .maybeSingle();

  if (error) throw new Error(error.message);
  const value = data
    ? {
        bytes: decodeBytea(data.image),
        contentType: String(data.content_type ?? "application/octet-stream"),
      }
    : null;
  mediaCache.set(slot, cacheSet(value));
  return value;
}

export async function homeHeroMediaExists(
  slot: HomeHeroMediaSlot,
): Promise<boolean> {
  const cached = cacheGet(existsCache.get(slot));
  if (cached !== undefined) return cached;
  if (!process.env.SUPABASE_SECRET_KEY) {
    existsCache.set(slot, cacheSet(false));
    return false;
  }

  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from(MEDIA_TABLE)
    .select("slot")
    .eq("slot", slot)
    .maybeSingle();

  const value = !error && Boolean(data);
  existsCache.set(slot, cacheSet(value));
  return value;
}

export async function saveHomeHeroMedia(
  slot: HomeHeroMediaSlot,
  bytes: Buffer,
  extension: string,
): Promise<void> {
  const contentType = contentTypes[extension] ?? "application/octet-stream";
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from(MEDIA_TABLE).upsert({
    slot,
    content_type: contentType,
    image: `\\x${bytes.toString("hex")}`,
    updated_at: new Date().toISOString(),
  });
  if (error) throw new Error(error.message);
  clearHomeHeroCache();
}

export async function deleteHomeHeroMedia(
  slot: HomeHeroMediaSlot,
): Promise<void> {
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from(MEDIA_TABLE).delete().eq("slot", slot);
  if (error) throw new Error(error.message);
  clearHomeHeroCache();
}

export async function homeHeroMediaRevision(): Promise<string> {
  if (!process.env.SUPABASE_SECRET_KEY) return "0";
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from(MEDIA_TABLE)
    .select("slot, updated_at");
  if (error || !data) return "0";
  return data.map((row) => `${row.slot}:${row.updated_at}`).join("|");
}

/** Comprueba que la tabla exista y que haya clave de servidor. */
export async function homeHeroStorageReady(): Promise<boolean> {
  if (!process.env.SUPABASE_SECRET_KEY) return false;
  const supabase = createSupabaseAdmin();
  const { error } = await supabase
    .from(MEDIA_TABLE)
    .select("slot")
    .limit(1);
  return !error;
}

/** URL de YouTube guardada (vacía = usar el vídeo por defecto). */
export async function readHomeHeroYoutube(fresh = false): Promise<string> {
  const cached = fresh ? undefined : youtubeCache ? cacheGet(youtubeCache) : undefined;
  if (cached !== undefined) return cached;
  if (!process.env.SUPABASE_SECRET_KEY) {
    youtubeCache = cacheSet("");
    return "";
  }
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from(CONFIG_TABLE)
    .select("video_youtube")
    .eq("id", 1)
    .maybeSingle();
  const value = error || !data ? "" : String(data.video_youtube ?? "");
  youtubeCache = cacheSet(value);
  return value;
}

export async function saveHomeHeroYoutube(value: string): Promise<void> {
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from(CONFIG_TABLE).upsert({
    id: 1,
    video_youtube: value,
    updated_at: new Date().toISOString(),
  });
  if (error) throw new Error(error.message);
  clearHomeHeroCache();
}
