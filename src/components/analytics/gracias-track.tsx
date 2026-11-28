"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

/** Evento de compra completada (solo analítica, no verifica el pago). */
export function GraciasTrack({ book }: { book: string }) {
  useEffect(() => {
    track("purchase_success", { book });
  }, [book]);

  return null;
}
