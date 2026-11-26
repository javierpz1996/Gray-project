import { readExclusiveVideoFile } from "@/lib/exclusive-videos";

/**
 * Sirve el vídeo subido de VIDEOS EXCLUSIVOS.
 * Soporta peticiones Range (necesario para buscar/avanzar en Safari).
 */
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const numeric = Number(id);
  if (!Number.isInteger(numeric) || numeric <= 0) {
    return new Response("Vídeo desconocido", { status: 404 });
  }

  try {
    const file = await readExclusiveVideoFile(numeric);
    if (!file) return new Response("Sin vídeo", { status: 404 });

    const bytes = new Uint8Array(file.bytes);
    const total = bytes.byteLength;
    const headers = {
      "Content-Type": file.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "Accept-Ranges": "bytes",
    };

    const range = request.headers.get("range");
    const match = range?.match(/bytes=(\d*)-(\d*)/);
    if (!match) {
      return new Response(bytes, {
        headers: { ...headers, "Content-Length": String(total) },
      });
    }

    const start = match[1] ? Number(match[1]) : 0;
    const end = match[2] ? Number(match[2]) : total - 1;
    if (start > end || end >= total) {
      return new Response(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${total}` },
      });
    }

    return new Response(bytes.slice(start, end + 1), {
      status: 206,
      headers: {
        ...headers,
        "Content-Length": String(end - start + 1),
        "Content-Range": `bytes ${start}-${end}/${total}`,
      },
    });
  } catch {
    return new Response("Vídeo no disponible", { status: 404 });
  }
}
