import { NextResponse } from "next/server";
import { getLibroBySlug } from "@/content/libros";
import { getDodoClient } from "@/lib/dodo";
import { getDodoProductId } from "@/lib/dodo-products";

/**
 * Crea una Checkout Session de Dodo y redirige al checkout hosted.
 * Recibe un POST de formulario con `slug`; no guarda datos ni expone la API key.
 */
export async function POST(request: Request) {
  const origin = new URL(request.url).origin;

  let slug = "";
  try {
    const form = await request.formData();
    slug = String(form.get("slug") ?? "").trim();
  } catch {
    return NextResponse.redirect(new URL("/checkout/error", origin), 303);
  }

  const libro = getLibroBySlug(slug);
  const productId = getDodoProductId(slug);

  if (!libro || !productId) {
    console.error(
      `[dodo] No se puede iniciar el checkout: libro "${slug}" o producto no configurado.`,
    );
    return NextResponse.redirect(new URL("/checkout/error", origin), 303);
  }

  try {
    const session = await getDodoClient().checkoutSessions.create({
      product_cart: [{ product_id: productId, quantity: 1 }],
      return_url: `${origin}/checkout/success`,
      cancel_url: `${origin}/checkout/${libro.slug}`,
      metadata: {
        book_slug: libro.slug,
        book_title: libro.titulo,
      },
    });

    if (!session.checkout_url) {
      throw new Error("Dodo no devolvió una URL de checkout.");
    }

    const checkoutUrl = session.checkout_url.startsWith("http")
      ? session.checkout_url
      : `https://${session.checkout_url}`;

    return NextResponse.redirect(checkoutUrl, 303);
  } catch (error) {
    console.error("[dodo] Error creando la Checkout Session:", error);
    return NextResponse.redirect(new URL("/checkout/error", origin), 303);
  }
}
