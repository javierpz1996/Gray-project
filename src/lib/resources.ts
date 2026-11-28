/**
 * Recursos: lectura pública, guardado desde el panel y blobs (portadas,
 * imágenes del cuerpo y PDFs).
 *
 * Mismo patrón que libros y novedades: los ficheros se guardan como bytea en
 * Supabase y se sirven por una ruta de API con caché inmutable.
 */

import { FilterXSS } from "xss";
import {
  normalizeResourceSlug,
  normalizeResourceUrl,
  parseResourceAttachments,
  resourceBodyMax,
  resourceExcerptMax,
  resourceMax,
  resourceSlugFromTitle,
  resourceSlugMax,
  resourceTitleMax,
  type ResourceAttachment,
  type ResourceRecord,
} from "@/content/resources";
import { createSupabaseAdmin } from "@/lib/supabase/client";

export type { ResourceAttachment, ResourceRecord };

const TABLE = "resources";
const ASSETS = "resource_assets";
const BUCKET = "recursos";

async function ensureBucket(): Promise<void> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase.storage.getBucket(BUCKET);
  if (!error && data) return;
  const { error: createError } = await supabase.storage.createBucket(BUCKET, {
    public: false,
  });
  if (createError && !/already exists/i.test(createError.message)) {
    throw new Error(
      `No se pudo preparar el almacenamiento de archivos: ${createError.message}`,
    );
  }
}

type Row = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover_url: string | null;
  cover_content_type: string | null;
  attachments: unknown;
  published: boolean | null;
  published_at: string;
  updated_at: string;
};

function decodeBytea(value: unknown): Buffer {
  if (Buffer.isBuffer(value)) return value;
  if (value instanceof Uint8Array) return Buffer.from(value);
  if (value instanceof ArrayBuffer) return Buffer.from(value);
  const text = String(value);
  if (text.startsWith("\\x")) return Buffer.from(text.slice(2), "hex");
  return Buffer.from(text, "base64");
}

const SELECT =
  "id, slug, title, excerpt, body, cover_url, cover_content_type, attachments, published, published_at, updated_at";

function toRecord(row: Row): ResourceRecord {
  return {
    id: Number(row.id),
    slug: String(row.slug ?? ""),
    title: String(row.title ?? ""),
    excerpt: String(row.excerpt ?? ""),
    body: String(row.body ?? ""),
    coverUrl: String(row.cover_url ?? ""),
    hasCover: Boolean(row.cover_content_type),
    attachments: parseResourceAttachments(row.attachments),
    published: row.published !== false,
    publishedAt: String(row.published_at ?? ""),
    updatedAt: String(row.updated_at ?? ""),
  };
}

export async function readResources(includeDrafts = false): Promise<ResourceRecord[]> {
  if (!process.env.SUPABASE_SECRET_KEY) return [];
  const supabase = createSupabaseAdmin();
  let query = supabase
    .from(TABLE)
    .select(SELECT)
    .order("published_at", { ascending: false })
    .order("id", { ascending: false });
  if (!includeDrafts) query = query.eq("published", true);

  const { data, error } = await query;
  if (error || !data) return [];
  return (data as Row[]).map(toRecord);
}

export async function readResourceBySlug(
  slug: string,
  includeDrafts = false,
): Promise<ResourceRecord | null> {
  if (!process.env.SUPABASE_SECRET_KEY) return null;
  const supabase = createSupabaseAdmin();
  let query = supabase.from(TABLE).select(SELECT).eq("slug", slug);
  if (!includeDrafts) query = query.eq("published", true);
  const { data, error } = await query.maybeSingle();
  if (error || !data) return null;
  return toRecord(data as Row);
}

export async function resourcesReady(): Promise<boolean> {
  if (!process.env.SUPABASE_SECRET_KEY) return false;
  const supabase = createSupabaseAdmin();
  const [resources, assets] = await Promise.all([
    supabase.from(TABLE).select("id").limit(1),
    supabase.from(ASSETS).select("id").limit(1),
  ]);
  return !resources.error && !assets.error;
}

/**
 * Solo se permite HTML del editor: sin scripts, sin iframes y con estilos
 * limitados (alineación, color y fondo de texto).
 */
const bodyFilter = new FilterXSS({
  whiteList: {
    p: ["style"],
    h2: ["style"],
    h3: ["style"],
    h4: ["style"],
    strong: [],
    b: [],
    em: [],
    i: [],
    u: [],
    s: [],
    strike: [],
    code: [],
    pre: [],
    blockquote: [],
    ul: [],
    ol: [],
    li: ["style"],
    a: ["href", "target", "rel", "title"],
    img: ["src", "alt", "title", "width", "height"],
    hr: [],
    br: [],
    span: ["style"],
    mark: ["style", "data-color"],
    figure: [],
    figcaption: [],
  },
  stripIgnoreTag: true,
  stripIgnoreTagBody: ["script", "style", "iframe", "object", "embed", "form"],
});

const ALLOWED_DECLARATION = [
  /^text-align:\s*(left|right|center|justify)$/i,
  /^background-color:\s*(#[0-9a-f]{3,8}|rgba?\([\d.,%\s]+\))$/i,
  /^color:\s*(#[0-9a-f]{3,8}|rgba?\([\d.,%\s]+\))$/i,
];

/** Deja solo declaraciones CSS seguras dentro de un atributo style. */
function sanitizeStyleValue(value: string): string {
  const kept = value
    .split(";")
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .filter((part) => ALLOWED_DECLARATION.some((rule) => rule.test(part)));
  return kept.join("; ");
}

export function sanitizeResourceBody(html: string): string {
  const clean = bodyFilter.process(html.slice(0, resourceBodyMax));

  // xss deja pasar el atributo style tal cual: lo revalidamos declaración a
  // declaración para que solo queden alineación, color y fondo.
  return clean
    .replace(/\sstyle="([^"]*)"/gi, (match, css: string) => {
      const safe = sanitizeStyleValue(css);
      return safe ? ` style="${safe}"` : "";
    })
    .replace(
      /<a\b([^>]*?)href="(https?:\/\/[^"]*)"([^>]*)>/gi,
      (match, before: string, href: string, after: string) => {
        const attrs = `${before}${after}`.replace(/\s(target|rel)="[^"]*"/gi, "");
        return `<a${attrs} href="${href}" target="_blank" rel="noopener noreferrer">`;
      },
    )
    .trim();
}

export type ResourceSaveInput = {
  id: number | null;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  coverUrl: string;
  keepCover: boolean;
  published: boolean;
  attachments: ResourceAttachment[];
  cover?: { bytes: Buffer; extension: string } | null;
};

const coverContentTypes: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  pdf: "application/pdf",
};

export async function saveResource(
  input: ResourceSaveInput,
): Promise<{ id: number; slug: string }> {
  if (!process.env.SUPABASE_SECRET_KEY) {
    throw new Error("Falta SUPABASE_SECRET_KEY.");
  }

  const supabase = createSupabaseAdmin();
  const title = String(input.title ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, resourceTitleMax);
  const excerpt = String(input.excerpt ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, resourceExcerptMax);
  const body = sanitizeResourceBody(String(input.body ?? ""));
  const coverUrl = normalizeResourceUrl(input.coverUrl);
  const attachments = parseResourceAttachments(input.attachments);

  const patch: Record<string, unknown> = {
    title,
    excerpt,
    body,
    attachments,
    published: input.published,
    updated_at: new Date().toISOString(),
  };

  if (input.cover) {
    patch.cover_content_type =
      coverContentTypes[input.cover.extension] ?? "image/webp";
    patch.cover_image = `\\x${input.cover.bytes.toString("hex")}`;
    patch.cover_url = "";
  } else if (coverUrl) {
    patch.cover_content_type = null;
    patch.cover_image = null;
    patch.cover_url = coverUrl;
  } else if (!input.keepCover) {
    patch.cover_content_type = null;
    patch.cover_image = null;
    patch.cover_url = "";
  }

  if (input.id) {
    const slug =
      normalizeResourceSlug(input.slug) || resourceSlugFromTitle(title);
    const { data, error } = await supabase
      .from(TABLE)
      .update({ ...patch, slug })
      .eq("id", input.id)
      .select("id, slug")
      .single();
    if (error) {
      throw new Error(
        error.message.includes("duplicate")
          ? "Ese enlace (slug) ya está en uso."
          : error.message,
      );
    }
    return { id: Number(data.id), slug: String(data.slug ?? slug) };
  }

  const existing = await readResources(true);
  if (existing.length >= resourceMax) {
    throw new Error(`Máximo ${resourceMax} recursos.`);
  }

  const base = normalizeResourceSlug(input.slug) || resourceSlugFromTitle(title);
  let candidate = base;
  let suffix = 2;
  while (existing.some((item) => item.slug === candidate)) {
    candidate = `${base.slice(0, resourceSlugMax - 3)}-${suffix}`;
    suffix += 1;
  }

  const { data, error } = await supabase
    .from(TABLE)
    .insert({ ...patch, slug: candidate })
    .select("id, slug")
    .single();
  if (error) throw new Error(error.message);
  return { id: Number(data.id), slug: String(data.slug ?? candidate) };
}

export async function deleteResource(id: number): Promise<void> {
  if (!Number.isInteger(id) || id <= 0) throw new Error("Recurso desconocido.");
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from(TABLE).delete().eq("id", id);
  if (error) throw new Error(error.message);
}

/**
 * La columna `storage_path` llega con la migración de supabase/resources.sql.
 * Si aún no existe, se sigue guardando en la base (límite práctico menor).
 */
let storageColumnReady: boolean | null = null;

async function hasStorageColumn(): Promise<boolean> {
  if (storageColumnReady !== null) return storageColumnReady;
  const supabase = createSupabaseAdmin();
  const { error } = await supabase
    .from(ASSETS)
    .select("storage_path")
    .limit(1);
  storageColumnReady = !error;
  return storageColumnReady;
}

/** Marca que identifica una referencia a Storage guardada en la columna bytea. */
const STORAGE_MARKER = "\u0000GRAYSTORAGE:";

function objectPath(filename: string, kind: "image" | "file"): string {
  const safeName =
    filename
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w.-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 70) || "archivo";
  return `${kind}/${Date.now()}-${safeName}`;
}

export async function saveResourceAsset(input: {
  bytes: Buffer;
  contentType: string;
  filename: string;
  kind: "image" | "file";
}): Promise<number> {
  if (!process.env.SUPABASE_SECRET_KEY) {
    throw new Error("Falta SUPABASE_SECRET_KEY.");
  }

  const supabase = createSupabaseAdmin();
  const base = {
    kind: input.kind,
    filename: input.filename.slice(0, 140),
    content_type: input.contentType,
    size: input.bytes.byteLength,
  };

  const columnReady = await hasStorageColumn();

  // Archivos en Supabase Storage: sin límite práctico de la base.
  try {
    await ensureBucket();
    const path = objectPath(input.filename, input.kind);
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, input.bytes, {
        contentType: input.contentType,
        upsert: false,
      });
    if (uploadError) throw new Error(uploadError.message);

    const payload: Record<string, unknown> = columnReady
      ? { ...base, storage_path: path }
      : {
          ...base,
          bytes: `\\x${Buffer.from(`${STORAGE_MARKER}${path}`).toString("hex")}`,
        };

    const { data, error } = await supabase
      .from(ASSETS)
      .insert(payload)
      .select("id")
      .single();

    if (error) {
      await supabase.storage.from(BUCKET).remove([path]);
      throw new Error(error.message);
    }
    return Number(data.id);
  } catch (storageError) {
    // Sin Storage disponible: se guarda dentro de la base como antes.
    if (input.bytes.byteLength > 12 * 1024 * 1024) throw storageError;
    const { data, error } = await supabase
      .from(ASSETS)
      .insert({ ...base, bytes: `\\x${input.bytes.toString("hex")}` })
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    return Number(data.id);
  }
}

type AssetRow = {
  filename: string | null;
  content_type: string | null;
  storage_path?: string | null;
  bytes: unknown;
};

export async function readResourceAsset(id: number): Promise<{
  bytes: Buffer;
  contentType: string;
  filename: string;
} | null> {
  if (!Number.isInteger(id) || id <= 0) return null;
  if (!process.env.SUPABASE_SECRET_KEY) return null;

  const supabase = createSupabaseAdmin();
  let row: AssetRow | null = null;

  const withPath = await supabase
    .from(ASSETS)
    .select("filename, content_type, storage_path, bytes")
    .eq("id", id)
    .maybeSingle();

  if (withPath.error) {
    const fallback = await supabase
      .from(ASSETS)
      .select("filename, content_type, bytes")
      .eq("id", id)
      .maybeSingle();
    if (fallback.error) return null;
    row = (fallback.data as unknown as AssetRow) ?? null;
  } else {
    row = (withPath.data as unknown as AssetRow) ?? null;
  }

  if (!row) return null;
  const filename = String(row.filename ?? "archivo");
  const contentType = String(row.content_type ?? "application/octet-stream");

  const rawBytes = row.bytes ? decodeBytea(row.bytes) : null;
  const asText = rawBytes
    ? rawBytes.subarray(0, 64).toString("utf8")
    : "";

  let storagePath = row.storage_path ? String(row.storage_path) : "";
  if (!storagePath && asText.startsWith(STORAGE_MARKER) && rawBytes) {
    storagePath = rawBytes.toString("utf8").slice(STORAGE_MARKER.length);
  }

  if (storagePath) {
    const { data: blob, error: downloadError } = await supabase.storage
      .from(BUCKET)
      .download(storagePath);
    if (downloadError || !blob) return null;
    return {
      bytes: Buffer.from(await blob.arrayBuffer()),
      contentType,
      filename,
    };
  }

  if (!rawBytes) return null;
  return { bytes: rawBytes, contentType, filename };
}

export async function readResourceCover(
  id: number,
): Promise<{ bytes: Buffer; contentType: string } | null> {
  if (!Number.isInteger(id) || id <= 0) return null;
  if (!process.env.SUPABASE_SECRET_KEY) return null;

  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from(TABLE)
    .select("cover_content_type, cover_image")
    .eq("id", id)
    .maybeSingle();

  if (error || !data || !data.cover_image) return null;
  return {
    bytes: decodeBytea(data.cover_image),
    contentType: String(data.cover_content_type ?? "image/webp"),
  };
}
