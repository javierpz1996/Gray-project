import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { resourceCoverSrc } from "@/content/resources";
import { readResourceBySlug } from "@/lib/resources";
import { RecursoView } from "./recurso-view";

/** El recurso vive en Supabase: puede bloquear la navegación. */
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await readResourceBySlug(slug);
  if (!item) return { title: "Recurso no encontrado" };

  const cover = resourceCoverSrc(item);
  const image = cover
    ? new URL(cover, site.url).toString()
    : `${site.url}/og.png`;
  const description = (item.excerpt || item.title).slice(0, 160);
  const url = `${site.url}/recursos/${item.slug}`;

  return {
    title: item.title,
    description,
    alternates: { canonical: `/recursos/${item.slug}` },
    openGraph: {
      type: "article",
      title: item.title,
      description,
      url,
      images: [{ url: image, alt: item.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description,
      images: [image],
    },
  };
}

export default async function RecursoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await readResourceBySlug(slug);
  if (!item) notFound();

  return <RecursoView item={item} />;
}
