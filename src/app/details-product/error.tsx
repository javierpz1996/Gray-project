"use client";

import { useEffect } from "react";
import { ErrorView } from "@/components/error-view";

export default function DetailsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[details-product] Error de ruta:", error);
  }, [error]);

  return (
    <main className="flex flex-1 flex-col">
      <ErrorView
        onRetry={reset}
        title="No pudimos cargar este libro"
        message="Puede ser un problema momentáneo. Probá de nuevo o volvé al inicio."
      />
    </main>
  );
}
