import { readPromotionImage } from "@/lib/promotion";

/** Sirve la imagen de una promoción. La URL lleva ?v=<updated_at>. */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const promoId = Number(id);

  try {
    const file = await readPromotionImage(promoId);
    if (!file) return new Response("Sin imagen", { status: 404 });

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
