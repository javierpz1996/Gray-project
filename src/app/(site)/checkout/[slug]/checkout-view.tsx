"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Lock, Mail } from "lucide-react";
import type { Libro } from "@/content/libros";
import { localizeLibro } from "@/content/libros-i18n";
import { useLang } from "@/lib/i18n";

/** Vista de checkout en el idioma activo (el servidor entrega el libro). */
export function CheckoutView({
  libro,
  configured,
}: {
  libro: Libro;
  configured: boolean;
}) {
  const { lang, t } = useLang();
  const l = localizeLibro(libro, lang);
  const price = l.precio?.usd ?? "—";

  return (
    <section className="checkout">
      <div className="checkout__inner">
        <Link
          className="checkout__back"
          href={`/details-product?product=${l.slug}`}
        >
          <ArrowLeft aria-hidden />
          {t("Volver al detalle")}
        </Link>

        <div className="checkout__grid">
          <div className="checkout__cover">
            <Image
              src={l.imagen}
              alt={l.alt}
              fill
              sizes="(max-width: 767px) 70vw, 320px"
              loading="eager"
              fetchPriority="high"
            />
          </div>

          <div className="checkout__body">
            <p className="checkout__eyebrow">
              {l.eyebrow} · PDF
            </p>
            <h1 className="checkout__title">{l.titulo}</h1>
            <p className="checkout__lead">{l.descripcion}</p>

            <dl className="checkout__facts">
              <div>
                <dt>{t("Formato")}</dt>
                <dd>{l.formato}</dd>
              </div>
              <div>
                <dt>{t("Páginas")}</dt>
                <dd>{l.paginas}</dd>
              </div>
              <div>
                <dt>{t("Idioma")}</dt>
                <dd>{l.idioma}</dd>
              </div>
            </dl>

            <div className="checkout__buy">
              <p className="checkout__price">
                {price}
                <span>{t("Pago único")}</span>
              </p>

              <form action="/api/checkout" method="post">
                <input type="hidden" name="slug" value={l.slug} />
                <button
                  className="checkout__submit"
                  type="submit"
                  disabled={!configured}
                >
                  {t("Comprar ahora")}
                  <ArrowRight aria-hidden />
                </button>
              </form>

              {!configured ? (
                <p className="checkout__warning" role="status">
                  {t("El checkout todavía no está configurado para este libro.")}
                </p>
              ) : null}
            </div>

            <ul className="checkout__notes">
              <li>
                <Lock aria-hidden />
                {t(
                  "Pago seguro procesado por Dodo Payments. Los impuestos se calculan según tu país.",
                )}
              </li>
              <li>
                <Mail aria-hidden />
                {t(
                  "Al terminar recibirás el PDF en el email que uses al pagar. Si lo perdés, podés volver a descargarlo desde el portal de clientes de Dodo.",
                )}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
