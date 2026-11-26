/** Traducciones al inglés de los documentos publicados. */

import type { Lang } from "@/lib/i18n";
import type { Documento } from "@/content/documentos";

type DocumentoOverride = Pick<Documento, "titulo" | "alt" | "resumen">;

export const DOCUMENTOS_EN: Record<string, DocumentoOverride> = {
  "/documentos/catalogo-2023-2025.pdf": {
    titulo: "Catalogue raisonné 2023–2025",
    alt: "Cover of the catalogue raisonné 2023–2025",
    resumen:
      "Selection of work with technical details, dimensions and provenance.",
  },
  "/documentos/dossier-prensa.pdf": {
    titulo: "Press dossier",
    alt: "Cover of the press dossier",
    resumen:
      "Biography, critical text and a selection of high-resolution images.",
  },
  "/documentos/cv.pdf": {
    titulo: "Curriculum vitæ",
    alt: "Cover of the curriculum vitæ",
    resumen: "Exhibitions, awards, collections and education.",
  },
};

export function localizeDocumento(
  documento: Documento,
  lang: Lang,
): Documento {
  if (lang === "es") return documento;
  const override = DOCUMENTOS_EN[documento.archivo];
  return override ? { ...documento, ...override } : documento;
}
