"use client";

import { useCallback, useEffect, useState } from "react";
import type { PromotionPublic } from "@/content/promotion";
import { celebrate } from "@/lib/celebrate";
import "./promo-popup.css";

export function PromoPopup() {
  const [promo, setPromo] = useState<PromotionPublic | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    const load = async () => {
      try {
        const response = await fetch("/api/promotion", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;
        const data = (await response.json()) as PromotionPublic;
        if (cancelled || !data?.enabled || !data.imageUrl) return;

        let seen: string | null = null;
        try {
          seen = sessionStorage.getItem("promo-seen");
        } catch {
          seen = null;
        }
        if (seen) return;

        setPromo(data);
        setOpen(true);
      } catch {
        /* Sin promoción o sin conexión: no se muestra nada. */
      }
    };

    void load();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    if (promo) {
      try {
        sessionStorage.setItem("promo-seen", promo.version || "1");
      } catch {
        /* sessionStorage bloqueado: se cerrará igual. */
      }
    }
  }, [promo]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  /* Confeti al ver la promoción, si la promoción lo tiene activado. */
  useEffect(() => {
    if (!open || !promo?.confetti) return;
    const timer = window.setTimeout(() => celebrate(), 250);
    return () => window.clearTimeout(timer);
  }, [open, promo]);

  if (!open || !promo) return null;

  return (
    <div
      className="promo-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={promo.title || "Promoción"}
      data-lenis-prevent=""
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <button
        type="button"
        className="promo-close"
        onClick={close}
        aria-label="Cerrar promoción"
      >
        ×
      </button>

      <div className="promo-dialog">
        {promo.title ? <h2 className="promo-title">{promo.title}</h2> : null}
        <div className="promo-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={promo.imageUrl} alt={promo.title || "Promoción"} />
        </div>
        {promo.description ? (
          <p className="promo-desc">{promo.description}</p>
        ) : null}
      </div>
    </div>
  );
}
