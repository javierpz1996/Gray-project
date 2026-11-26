"use client";

import Link from "next/link";
import { Check, Mail, X } from "lucide-react";
import { site } from "@/config/site";
import { useT } from "@/lib/i18n";
import "./checkout.css";

export function CheckoutSuccessView() {
  const t = useT();
  return (
    <section className="checkout">
      <div className="checkout__status">
        <span className="checkout__status-icon" aria-hidden>
          <Check />
        </span>
        <p className="checkout__eyebrow">{t("Pago completado")}</p>
        <h1 className="checkout__title">{t("Gracias por tu compra")}</h1>
        <p className="checkout__lead">
          {t(
            "Te enviamos el PDF al email que usaste en el checkout. Si no lo ves en tu bandeja de entrada, revisá spam o abrí el portal de clientes de Dodo Payments para volver a descargarlo.",
          )}
        </p>
        <div className="checkout__actions">
          <Link className="checkout__submit" href="/">
            {t("Volver al inicio")}
          </Link>
          <Link className="checkout__secondary" href="/details-product">
            {t("Ver los libros")}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CheckoutErrorView() {
  const t = useT();
  return (
    <section className="checkout">
      <div className="checkout__status">
        <span className="checkout__status-icon" aria-hidden>
          <X />
        </span>
        <p className="checkout__eyebrow">{t("Checkout")}</p>
        <h1 className="checkout__title">{t("No pudimos iniciar el pago")}</h1>
        <p className="checkout__lead">
          {t(
            "Puede ser un problema momentáneo o que el producto todavía no esté configurado. Probá de nuevo en unos minutos.",
          )}
        </p>
        <div className="checkout__actions">
          <Link className="checkout__submit" href="/details-product">
            {t("Volver a los libros")}
          </Link>
          <a className="checkout__secondary" href={`mailto:${site.email}`}>
            <Mail aria-hidden />
            {t("Escribirme")}
          </a>
        </div>
      </div>
    </section>
  );
}
