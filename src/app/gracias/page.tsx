import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Diseno3Footer } from "@/app/diseno-3/diseno-3-footer";
import { readBookBySlug } from "@/lib/books";
import { GraciasTrack } from "@/components/analytics/gracias-track";
import "@/components/not-found-page.css";
import "./gracias.css";

export const metadata: Metadata = {
  title: "Gracias por tu compra",
  description: "Tu compra se completó correctamente.",
  robots: { index: false, follow: false },
};

/** Depende de `searchParams`: puede bloquear la navegación. */
export const instant = false;

/** Pantalla posterior al pago (success URL de los links de Dodo). */
export default async function GraciasPage({
  searchParams,
}: PageProps<"/gracias">) {
  await connection();
  const params = await searchParams;
  const raw = params.libro;
  const slug = typeof raw === "string" ? raw : "";
  const book = slug ? await readBookBySlug(slug) : null;
  const bookTitle = book?.title || book?.detailTitle || "";

  return (
    <div className="d3-404 d3-thanks not-found-page">
      <GraciasTrack book={slug} />
      <main className="d3-404__main">
        <Link className="d3-404__brand" href="/" aria-label="GRAYBY — inicio">
          <Image
            src="/media/logo-alternative/logo-gris.png"
            alt="GRAYBY"
            width={744}
            height={271}
            sizes="(max-width: 767px) 42vw, 14rem"
            className="d3-404__brand-logo"
          />
        </Link>

        <span className="d3-thanks__check" aria-hidden="true">
          ✓
        </span>

        <p className="d3-404__eyebrow">Pago completado</p>
        <h1 className="d3-404__title">Gracias por tu compra</h1>
        <p className="d3-404__text">
          {bookTitle
            ? `Te enviamos “${bookTitle}” al email que usaste en el checkout.`
            : "Te enviamos el libro al email que usaste en el checkout."}{" "}
          Si no lo ves en tu bandeja de entrada, revisá spam o abrí el portal de
          clientes de Dodo Payments para volver a descargarlo.
        </p>

        <div className="d3-404__actions">
          <Link href="/" className="d3-404__btn">
            Volver al inicio
          </Link>
          <Link
            href="/details-product"
            className="d3-404__btn d3-404__btn--ghost"
          >
            Ver más libros
          </Link>
        </div>
      </main>

      <div className="wb3">
        <Diseno3Footer variant="split" basePath="/" />
      </div>
    </div>
  );
}
