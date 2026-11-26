import type { Metadata } from "next";
import { DocumentosView } from "./documentos-view";

/** Ruta propia de documentos (ADR 0003): indexable y compartible. */
export const metadata: Metadata = {
  title: "Documentos",
  description:
    "Catálogo, dossier de prensa y currículum en PDF. Vista previa y descarga directa.",
  alternates: { canonical: "/documentos" },
};

export default function Page() {
  return <DocumentosView />;
}
