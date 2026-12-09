"use client";

import { Checkout, CheckoutElement, WhopElements } from "@whop/elements-react";
import { loadWhop } from "@whop/elements";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { pick, useLang } from "@/lib/i18n";
import "./whop-checkout.css";

/**
 * Checkout de Whop dentro de la ficha.
 *
 * El componente se importa de forma dinámica desde la ficha, así que el SDK
 * solo se descarga cuando la persona pulsa comprar. El Plan ID define el
 * precio y la moneda: el navegador nunca envía un importe.
 */
export function WhopCheckoutModal({
  planId,
  returnUrl,
  bookSlug,
  bookTitle,
  onClose,
}: {
  planId: string;
  returnUrl: string;
  bookSlug: string;
  bookTitle: string;
  onClose: () => void;
}) {
  const { lang } = useLang();
  const elements = useMemo(() => loadWhop(), []);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return createPortal(
    <div
      className="whop-checkout-modal"
      role="dialog"
      aria-modal="true"
      aria-label={pick(
        lang,
        `Comprar ${bookTitle || "libro"}`,
        `Buy ${bookTitle || "book"}`,
      )}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="whop-checkout-modal__panel">
        <div className="whop-checkout-modal__bar">
          <button
            ref={closeRef}
            type="button"
            className="whop-checkout-modal__close"
            aria-label={pick(lang, "Cerrar checkout", "Close checkout")}
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <WhopElements
          elements={elements}
          locale={lang === "en" ? "en" : "es"}
          onLoadError={() => setLoadError(true)}
          appearance={{ theme: { appearance: "light" } }}
        >
          <Checkout
            plan={planId}
            metadata={{ book_slug: bookSlug }}
            returnUrl={returnUrl}
            fallback={
              <p className="whop-checkout-modal__status">
                {pick(lang, "Preparando el checkout…", "Preparing checkout…")}
              </p>
            }
          >
            <CheckoutElement />
          </Checkout>
        </WhopElements>

        {loadError ? (
          <p className="whop-checkout-modal__status" role="alert">
            {pick(
              lang,
              "No se pudo cargar el checkout.",
              "The checkout could not be loaded.",
            )}{" "}
            <a
              href={`https://whop.com/checkout/${encodeURIComponent(planId)}/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {pick(lang, "Abrir en Whop", "Open on Whop")}
            </a>
            .
          </p>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
