/**
 * Banners de la sección NOVEDADES de la home (Diseño 3).
 *
 * El contenido editorial (título, subtítulo y enlace) vive en la tabla
 * `public.news_banners`; la imagen es opcional y se guarda como bytea.
 * Si no hay ningún banner, se siembran los tres de serie (imágenes actuales)
 * para que el panel parta de ellos, como el hero con sus assets de `public/`.
 */

import {
  newsBannerDefaults,
  newsBannerExtension,
  newsBannerHrefMax,
  newsBannerImageUrlMax,
  newsBannerMax,
  newsBannerSubtitleMax,
  newsBannerTitleMax,
  normalizeNewsHref,
  normalizeNewsImageUrl,
  type NewsBannerRecord,
} from "@/content/news-banners";
import { createSupabaseAdmin } from "@/lib/supabase/client";

export {
  newsBannerDefaults,
  newsBannerExtension,
  newsBannerHrefMax,
  newsBannerImageUrlMax,
  newsBannerMax,
  newsBannerSubtitleMax,
  newsBannerTitleMax,
  normalizeNewsHref,
  normalizeNewsImageUrl,
};
export type { NewsBannerRecord };

const TABLE = "news_banners";

const contentTypes: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

type Row = {
  id: number;
  title: string;
  subtitle: string;
  href: string;
  image_url: string | null;
  content_type: string | null;
  updated_at: string;
};

export type NewsBannerSaveInput = {
  id: number | null;
  title: string;
  subtitle: string;
  href: string;
  imageUrl?: string;
  image?: { bytes: Buffer; extension: string } | null;
};

function decodeBytea(value: unknown): Buffer {
  if (Buffer.isBuffer(value)) return value;
  if (value instanceof Uint8Array) return Buffer.from(value);
  if (value instanceof ArrayBuffer) return Buffer.from(value);
  const text = String(value);
  if (text.startsWith("\\x")) return Buffer.from(text.slice(2), "hex");
  return Buffer.from(text, "base64");
}

/* Sin caché de lista: en producción hay varias instancias y un cambio del
   panel debe verse en todas al instante. La imagen se sirve con URL versionada. */

function cleanText(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function toRecord(row: Row): NewsBannerRecord {
  return {
    id: Number(row.id),
    title: String(row.title ?? ""),
    subtitle: String(row.subtitle ?? ""),
    href: String(row.href ?? ""),
    imageUrl: String(row.image_url ?? ""),
    hasImage: Boolean(row.content_type),
    updatedAt: String(row.updated_at ?? ""),
  };
}

async function fetchBanners(): Promise<NewsBannerRecord[]> {
  if (!process.env.SUPABASE_SECRET_KEY) return [];
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from(TABLE)
    .select("id, title, subtitle, href, image_url, content_type, updated_at")
    .order("position", { ascending: true })
    .order("id", { ascending: true });

  if (error || !data) return [];
  return (data as Row[]).map(toRecord);
}

let seedPromise: Promise<void> | null = null;

/**
 * Si no hay ningún banner, deja los tres de serie como filas editables.
 * Así el panel parte de las imágenes actuales, igual que el hero cae a sus
 * assets de `public/` cuando no hay archivo subido.
 */
async function seedDefaultBanners(): Promise<void> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase.from(TABLE).select("id").limit(1);
  if (error || (data && data.length > 0)) return;

  await supabase.from(TABLE).insert(
    newsBannerDefaults.map((banner, index) => ({
      position: index,
      title: banner.title,
      subtitle: banner.subtitle,
      href: banner.href,
      image_url: banner.imageUrl,
    })),
  );
}

export async function readNewsBanners(): Promise<NewsBannerRecord[]> {
  const rows = await fetchBanners();
  if (rows.length > 0) return rows;
  if (!process.env.SUPABASE_SECRET_KEY) return rows;

  if (!seedPromise) {
    seedPromise = seedDefaultBanners()
      .catch(() => {
        /* Tabla o columna ausente: la home conserva los banners estáticos. */
      })
      .finally(() => {
        seedPromise = null;
      });
  }
  await seedPromise;
  return fetchBanners();
}

/** Comprueba que la tabla y la columna de URL existan. */
export async function newsBannersReady(): Promise<boolean> {
  if (!process.env.SUPABASE_SECRET_KEY) return false;
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from(TABLE).select("id, image_url").limit(1);
  return !error;
}

export async function readNewsBannerFile(
  id: number,
): Promise<{ bytes: Buffer; contentType: string } | null> {
  if (!Number.isInteger(id) || id <= 0) return null;
  if (!process.env.SUPABASE_SECRET_KEY) return null;

  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from(TABLE)
    .select("content_type, image")
    .eq("id", id)
    .maybeSingle();

  if (error || !data || !data.image) return null;
  return {
    bytes: decodeBytea(data.image),
    contentType: String(data.content_type ?? "application/octet-stream"),
  };
}

async function compactPositions(): Promise<void> {
  const rows = await fetchBanners();
  const supabase = createSupabaseAdmin();
  await Promise.all(
    rows.map((row, index) =>
      supabase.from(TABLE).update({ position: index }).eq("id", row.id),
    ),
  );
}

/** Crea o actualiza un banner. Devuelve el id resultante. */
export async function saveNewsBanner(
  input: NewsBannerSaveInput,
): Promise<number> {
  if (!process.env.SUPABASE_SECRET_KEY) {
    throw new Error("Falta SUPABASE_SECRET_KEY.");
  }

  const supabase = createSupabaseAdmin();
  const title = cleanText(input.title, newsBannerTitleMax);
  const subtitle = cleanText(input.subtitle, newsBannerSubtitleMax);
  const href = normalizeNewsHref(cleanText(input.href, newsBannerHrefMax));
  const imageUrl = normalizeNewsImageUrl(cleanText(input.imageUrl ?? "", newsBannerImageUrlMax));
  const image = input.image ?? null;

  const patch: Record<string, unknown> = {
    title,
    subtitle,
    href,
    image_url: imageUrl,
    updated_at: new Date().toISOString(),
  };

  if (image) {
    /* Un archivo nuevo sustituye a la URL: una sola fuente de imagen. */
    patch.content_type = contentTypes[image.extension] ?? "image/webp";
    patch.image = `\\x${image.bytes.toString("hex")}`;
    patch.image_url = "";
  } else if (imageUrl) {
    /* URL elegida: se descarta el binario anterior. */
    patch.content_type = null;
    patch.image = null;
  }

  if (input.id) {
    const { error } = await supabase
      .from(TABLE)
      .update(patch)
      .eq("id", input.id);
    if (error) throw new Error(error.message);
    return input.id;
  }

  const existing = await fetchBanners();
  if (existing.length >= newsBannerMax) {
    throw new Error(`Máximo ${newsBannerMax} banners.`);
  }

  const { data, error } = await supabase
    .from(TABLE)
    .insert({ ...patch, position: existing.length })
    .select("id")
    .single();
  if (error) throw new Error(error.message);
  return Number(data.id);
}

export async function deleteNewsBanner(id: number): Promise<void> {
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from(TABLE).delete().eq("id", id);
  if (error) throw new Error(error.message);
  await compactPositions();
}

export async function moveNewsBanner(
  id: number,
  direction: "up" | "down",
): Promise<void> {
  const rows = await fetchBanners();
  const index = rows.findIndex((row) => row.id === id);
  if (index < 0) return;
  const target = direction === "up" ? index - 1 : index + 1;
  if (target < 0 || target >= rows.length) return;

  const swap = rows[index];
  const other = rows[target];
  if (!swap || !other) return;

  const supabase = createSupabaseAdmin();
  const [first, second] = await Promise.all([
    supabase.from(TABLE).update({ position: target }).eq("id", swap.id),
    supabase.from(TABLE).update({ position: index }).eq("id", other.id),
  ]);
  if (first.error) throw new Error(first.error.message);
  if (second.error) throw new Error(second.error.message);
}
