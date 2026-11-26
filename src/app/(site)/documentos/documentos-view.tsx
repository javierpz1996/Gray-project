"use client";

import { site } from "@/config/site";
import { DocumentoList } from "@/components/documentos/documento-list";
import { useLang } from "@/lib/i18n";

export function DocumentosView() {
  const { lang, t } = useLang();

  return (
    <div className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-site px-6">
        <p className="eyebrow">{t("Documentos")}</p>

        <h1 className="mt-4 font-display text-h1 font-bold leading-heading tracking-title text-fg">
          {t("Publicaciones y descargas")}
        </h1>

        <p className="mt-6 max-w-prose text-lead text-fg-muted">
          {lang === "en"
            ? `Catalogue, press dossier and CV by ${site.name}. Each document can be viewed in the browser or downloaded as a PDF.`
            : `Catálogo, dossier de prensa y currículum de ${site.name}. Cada documento se puede ver en el navegador o descargar en PDF.`}
        </p>

        <div className="mt-12">
          <DocumentoList />
        </div>
      </div>
    </div>
  );
}
