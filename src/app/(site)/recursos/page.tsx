import type { Metadata } from "next";
import { readResources } from "@/lib/resources";
import { RecursosView } from "./recursos-view";

export const metadata: Metadata = {
  title: "Recursos",
  description:
    "Notas, guías y archivos descargables. Artículos con texto, imágenes y PDFs.",
  alternates: { canonical: "/recursos" },
  robots: { index: true, follow: true },
};

/** Los recursos viven en Supabase: puede bloquear la navegación. */
export const instant = false;

export default async function Page() {
  const items = await readResources();
  return <RecursosView items={items} />;
}
