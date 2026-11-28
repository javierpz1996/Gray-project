import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { readBookBySlug } from "@/lib/books";
import { site } from "@/config/site";
import { JsonLd, bookJsonLd } from "@/components/seo/json-ld";
import { DetailsProductView } from "../details-product-d3";

/** La ficha lee el libro de Supabase: puede bloquear la navegación. */
export const instant = false;

function DetailFallback() {
  return <div className="min-h-[50dvh] bg-canvas" aria-hidden="true" />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = await readBookBySlug(slug);
  const title = book ? book.detailTitle || book.title : "Detalle de producto";
  const description = book
    ? (book.detailSubtitle || book.detail).slice(0, 160)
    : undefined;
  const cover = book
    ? book.hasImage
      ? `/api/book/${book.id}?v=${encodeURIComponent(book.updatedAt)}`
      : book.imageUrl
    : "";
  const image = cover ? new URL(cover, site.url).toString() : `${site.url}/og.png`;
  const url = `${site.url}/details-product/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: `/details-product/${slug}` },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: image, alt: book?.title ?? title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = await readBookBySlug(slug);
  if (!book) notFound();

  return (
    <>
      <JsonLd data={bookJsonLd(book)} />
      <Suspense fallback={<DetailFallback />}>
        <DetailsProductView
          initialBook={{
            slug: book.slug,
            title: book.title,
            detail: book.detail,
            detailTitle: book.detailTitle,
            detailSubtitle: book.detailSubtitle,
            imageUrl: book.hasImage
              ? `/api/book/${book.id}?v=${encodeURIComponent(book.updatedAt)}`
              : book.imageUrl,
            topics: book.topics,
            gallery: book.gallery,
            feature1: book.feature1,
            feature2: book.feature2,
            end: book.end,
          }}
        />
      </Suspense>
    </>
  );
}
