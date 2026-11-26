"use client";

import Image from "next/image";
import type { Documento } from "@/content/documentos";
import { localizeDocumento } from "@/content/documentos-i18n";
import { useLang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

/**
 * Documento — DESIGN.md §6.
 * Portada aspect-[3/4] con borde hairline; debajo, metadata y dos acciones:
 *   Ver        → visor modal (<iframe>) con "Descargar" dentro
 *   Descargar  → descarga directa desde la tarjeta
 * Siempre ambas (decisión Q14, Ronda 2).
 */
export function DocumentoCard({ documento }: { documento: Documento }) {
  const { lang, t } = useLang();
  const doc = localizeDocumento(documento, lang);

  return (
    <article className="flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-border bg-surface shadow-card">
        <Image
          src={doc.portada}
          alt={doc.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      <p className="eyebrow mt-5">
        {t(doc.tipo)} · {doc.anio} · {doc.paginas} {t("pág")}
      </p>

      <h3 className="mt-2 font-display text-h3 font-semibold leading-heading tracking-title text-fg">
        {doc.titulo}
      </h3>

      <p className="mt-2 text-small text-fg-muted">{doc.resumen}</p>

      <div className="mt-5 flex flex-wrap gap-3">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">{t("Ver")}</Button>
          </DialogTrigger>

          <DialogContent
            showCloseButton={false}
            className="gap-0 overflow-hidden border border-border bg-surface p-0 sm:max-w-viewer"
          >
            <DialogTitle className="sr-only">
              {doc.titulo}
            </DialogTitle>

            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
              <div className="min-w-0">
                <p className="truncate font-display text-h3 font-semibold leading-heading tracking-title text-fg">
                  {doc.titulo}
                </p>
                <p className="mt-1 text-small text-fg-muted">
                  {t(doc.tipo)} · {doc.anio} · {doc.paginas} {t("páginas")}
                </p>
              </div>

              <DialogClose asChild>
                <Button variant="ghost" className="shrink-0">
                  {t("Cerrar")}
                </Button>
              </DialogClose>
            </div>

            <iframe
              src={doc.archivo}
              title={`${t("Vista previa de")} ${doc.titulo}`}
              className="h-[65vh] w-full bg-surface"
            />

            <div className="flex justify-end border-t border-border px-6 py-4">
              <Button asChild>
                <a href={doc.archivo} download>
                  {t("Descargar PDF")}
                </a>
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Button variant="ghost" asChild>
          <a href={doc.archivo} download>
            {t("Descargar")}
          </a>
        </Button>
      </div>
    </article>
  );
}
