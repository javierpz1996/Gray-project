import { readBookImage } from "@/lib/books";

/**
 * Sirve la portada de un libro.
 * La URL lleva `?v=<updated_at>`, así que se puede cachear para siempre.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const numeric = Number(id);
  if (!Number.isInteger(numeric) || numeric <= 0) {
    return new Response("Libro desconocido", { status: 404 });
  }

  try {
    const file = await readBookImage(numeric);
    if (!file) return new Response("Sin portada", { status: 404 });

    return new Response(new Uint8Array(file.bytes), {
      headers: {
        "Content-Type": file.contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Imagen no disponible", { status: 404 });
  }
}
