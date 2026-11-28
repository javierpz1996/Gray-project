"use client";

import { useEffect } from "react";
import { ErrorView } from "@/components/error-view";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[site] Error de ruta:", error);
  }, [error]);

  return (
    <main className="site-main flex flex-1 flex-col">
      <ErrorView onRetry={reset} />
    </main>
  );
}
