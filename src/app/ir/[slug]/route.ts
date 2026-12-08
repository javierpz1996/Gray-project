import { NextResponse } from "next/server";
import { readBookBySlug } from "@/lib/books";
import { resolveCountry } from "@/lib/geo-country";

/** El destino depende del país de la visita; nunca cachear esta respuesta. */
export const dynamic = "force-dynamic";

function isHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value);
}

/**
 * Redirect de compra por país.
 *
 * Argentina → link ARS del libro.
 * Resto del mundo → link USD.
 * Si falta el link del país se usa el otro; si faltan los dos, 404.
 */
export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const book = await readBookBySlug(slug);
  if (!book) {
    return new Response("Libro no encontrado", { status: 404 });
  }

  const country = resolveCountry(request.headers);

  const ars = book.end.buyUrlArs.trim();
  const usd = book.end.buyUrlUsd.trim();
  const target = country === "AR" ? ars || usd : usd || ars;

  if (!target || !isHttpUrl(target)) {
    return new Response("Link de compra no disponible", { status: 404 });
  }

  return NextResponse.redirect(target, {
    status: 302,
    headers: { "Cache-Control": "no-store" },
  });
}
