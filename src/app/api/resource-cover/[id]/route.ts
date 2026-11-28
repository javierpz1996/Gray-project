import { readResourceCover } from "@/lib/resources";

/**
 * Sirve la portada de un recurso.
 * La URL lleva `?v=<updated_at>`, así que se puede cachear para siempre.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const numeric = Number(id);
  if (!Number.isInteger(numeric) || numeric <= 0) {
    return new Response("Recurso desconocido", { status: 404 });
  }

  try {
    const file = await readResourceCover(numeric);
    if (!file) return new Response("Sin portada", { status: 404 });

    return new Response(new Uint8Array(file.bytes), {
      headers: {
        "Content-Type": file.contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Portada no disponible", { status: 404 });
  }
}
