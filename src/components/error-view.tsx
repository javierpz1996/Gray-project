"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";

export function ErrorView({
  onRetry,
  title,
  message,
}: {
  onRetry: () => void;
  title?: string;
  message?: string;
}) {
  const t = useT();

  return (
    <div className="mx-auto flex min-h-[60dvh] w-full max-w-site flex-col justify-center px-6 py-20">
      <p className="eyebrow">{t("Error")}</p>
      <h1 className="mt-4 font-display text-h1 font-bold leading-heading tracking-title text-fg">
        {title ?? t("Algo salió mal")}
      </h1>
      <p className="mt-6 max-w-prose text-lead text-fg-muted">
        {message ??
          t("No pudimos cargar esta página. Probá de nuevo en unos segundos.")}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button type="button" onClick={onRetry}>
          {t("Reintentar")}
        </Button>
        <Button asChild variant="outline">
          <Link href="/">{t("Volver al inicio")}</Link>
        </Button>
      </div>
    </div>
  );
}
