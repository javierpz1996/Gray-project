import type { Metadata } from "next";
import { site } from "@/config/site";
import { readResources } from "@/lib/resources";
import { RecursosView } from "./recursos-view";

export const metadata: Metadata = {
  title: "Recursos",
  description:
    "Notas, guías y archivos descargables. Artículos con texto, imágenes y PDFs.",
  alternates: { canonical: "/recursos" },
  openGraph: {
    type: "website",
    siteName: site.wordmark,
    title: "Recursos — GRAYBY",
    description:
      "Notas, guías y archivos descargables para llevar tu dibujo al siguiente nivel.",
    url: `${site.url}/recursos`,
    images: [
      {
        url: `${site.url}/og/home.jpg`,
        width: 1200,
        height: 630,
        alt: "GRAYBY — Dibujo, libros y recursos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Recursos — GRAYBY",
    description:
      "Notas, guías y archivos descargables para llevar tu dibujo al siguiente nivel.",
    images: [`${site.url}/og/home.jpg`],
  },
  robots: { index: true, follow: true },
};

export const dynamic = "force-dynamic";

export default async function Page() {
  const items = await readResources();
  return <RecursosView items={items} />;
}
