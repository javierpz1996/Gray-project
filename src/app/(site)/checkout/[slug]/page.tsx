import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLibroBySlug, libros } from "@/content/libros";
import { getDodoProductId } from "@/lib/dodo-products";
import { CheckoutView } from "./checkout-view";
import "../checkout.css";

/** El checkout depende del slug de la URL; puede bloquear la navegación. */
export const instant = false;

export function generateStaticParams() {
  return libros.map((libro) => ({ slug: libro.slug }));
}

export async function generateMetadata(
  props: PageProps<"/checkout/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const libro = getLibroBySlug(slug);

  return {
    title: libro ? `Comprar ${libro.titulo}` : "Comprar un libro",
    robots: { index: false, follow: false },
  };
}

export default async function CheckoutPage(
  props: PageProps<"/checkout/[slug]">,
) {
  const { slug } = await props.params;
  const libro = getLibroBySlug(slug);

  if (!libro) notFound();

  const configured = Boolean(
    getDodoProductId(libro.slug) && process.env.DODO_PAYMENTS_API_KEY?.trim(),
  );

  return <CheckoutView libro={libro} configured={configured} />;
}
