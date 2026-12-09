/**
 * Persistencia de la configuración editable del sitio.
 *
 * `site_settings` guarda un único JSON; `site_media` guarda imágenes bytea
 * identificadas por claves estables. Si las tablas no existen todavía, el
 * sitio sigue funcionando con los valores por defecto.
 */

import {
  normalizeSiteSettings,
  siteSettingsDefaults,
  type SiteMediaKey,
  type SiteMediaVersions,
  type SiteSettings,
} from "@/content/site-settings";
import { createSupabaseAdmin } from "@/lib/supabase/client";

const SETTINGS_TABLE = "site_settings";
const MEDIA_TABLE = "site_media";

export const siteMediaContentTypes: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
};

export function siteMediaExtension(contentType: string): string | null {
  const entry = Object.entries(siteMediaContentTypes).find(
    ([, type]) => type === contentType,
  );
  return entry ? entry[0] : null;
}

export async function readSiteSettings(): Promise<SiteSettings> {
  if (!process.env.SUPABASE_SECRET_KEY) return siteSettingsDefaults;
  try {
    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase
      .from(SETTINGS_TABLE)
      .select("data")
      .eq("id", 1)
      .maybeSingle();
    if (error || !data) return siteSettingsDefaults;
    return normalizeSiteSettings(data.data);
  } catch {
    return siteSettingsDefaults;
  }
}

export async function saveSiteSettings(settings: SiteSettings): Promise<void> {
  if (!process.env.SUPABASE_SECRET_KEY) {
    throw new Error("Falta SUPABASE_SECRET_KEY en el entorno del servidor.");
  }
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from(SETTINGS_TABLE).upsert({
    id: 1,
    data: normalizeSiteSettings(settings),
    updated_at: new Date().toISOString(),
  });
  if (error) throw new Error(error.message);
}

export async function siteSettingsReady(): Promise<boolean> {
  if (!process.env.SUPABASE_SECRET_KEY) return false;
  try {
    const supabase = createSupabaseAdmin();
    const { error } = await supabase
      .from(SETTINGS_TABLE)
      .select("id")
      .limit(1);
    return !error;
  } catch {
    return false;
  }
}

type MediaRow = {
  content_type: string | null;
  image: unknown;
  updated_at: string | null;
};

function decodeBytea(value: unknown): Buffer {
  if (Buffer.isBuffer(value)) return value;
  if (value instanceof Uint8Array) return Buffer.from(value);
  if (value instanceof ArrayBuffer) return Buffer.from(value);
  const text = String(value);
  if (text.startsWith("\\x")) return Buffer.from(text.slice(2), "hex");
  return Buffer.from(text, "base64");
}

export async function readSiteMedia(
  key: SiteMediaKey,
): Promise<{
  bytes: Buffer;
  contentType: string;
  updatedAt: string;
} | null> {
  if (!process.env.SUPABASE_SECRET_KEY) return null;
  try {
    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase
      .from(MEDIA_TABLE)
      .select("content_type, image, updated_at")
      .eq("key", key)
      .maybeSingle<MediaRow>();
    if (error || !data?.image) return null;
    return {
      bytes: decodeBytea(data.image),
      contentType: String(data.content_type ?? "image/webp"),
      updatedAt: String(data.updated_at ?? ""),
    };
  } catch {
    return null;
  }
}

export async function saveSiteMedia(
  key: SiteMediaKey,
  bytes: Buffer,
  contentType: string,
): Promise<void> {
  if (!process.env.SUPABASE_SECRET_KEY) {
    throw new Error("Falta SUPABASE_SECRET_KEY en el entorno del servidor.");
  }
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from(MEDIA_TABLE).upsert({
    key,
    content_type: contentType,
    image: `\\x${bytes.toString("hex")}`,
    updated_at: new Date().toISOString(),
  });
  if (error) throw new Error(error.message);
}

export async function deleteSiteMedia(key: SiteMediaKey): Promise<void> {
  if (!process.env.SUPABASE_SECRET_KEY) {
    throw new Error("Falta SUPABASE_SECRET_KEY en el entorno del servidor.");
  }
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from(MEDIA_TABLE).delete().eq("key", key);
  if (error) throw new Error(error.message);
}

export async function readSiteMediaVersions(): Promise<SiteMediaVersions> {
  if (!process.env.SUPABASE_SECRET_KEY) return {};
  try {
    const supabase = createSupabaseAdmin();
    const { data, error } = await supabase
      .from(MEDIA_TABLE)
      .select("key, updated_at");
    if (error || !data) return {};
    const versions: SiteMediaVersions = {};
    for (const row of data as { key: string; updated_at: string }[]) {
      versions[row.key as SiteMediaKey] = String(row.updated_at ?? "");
    }
    return versions;
  } catch {
    return {};
  }
}

export async function siteMediaReady(): Promise<boolean> {
  if (!process.env.SUPABASE_SECRET_KEY) return false;
  try {
    const supabase = createSupabaseAdmin();
    const { error } = await supabase.from(MEDIA_TABLE).select("key").limit(1);
    return !error;
  } catch {
    return false;
  }
}
