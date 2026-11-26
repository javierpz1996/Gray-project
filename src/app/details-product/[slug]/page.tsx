import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { readBookBySlug } from "@/lib/books";
import { DetailsProductView } from "../details-product-d3";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Anton&family=M+PLUS+1p:wght@400;500;700;900&display=swap";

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
  return {
    title: book ? book.detailTitle || book.title : "Detalle de producto",
    description: book ? book.detailSubtitle || book.detail : undefined,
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
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={FONTS} />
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
