import { Suspense } from "react";
import type { Metadata } from "next";
import { site } from "@/config/site";
import { readSiteSettings } from "@/lib/site-settings";
import { DetailsProductView } from "./details-product-d3";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Libros",
  description:
    "Libros de ilustración de autoría: edición completa y tomos individuales en PDF.",
  alternates: { canonical: "/details-product" },
  openGraph: {
    title: "Libros",
    description:
      "Libros de ilustración de autoría: edición completa y tomos individuales en PDF.",
    url: `${site.url}/details-product`,
    images: [{ url: `${site.url}/og.png`, alt: site.wordmark }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Libros",
    description:
      "Libros de ilustración de autoría: edición completa y tomos individuales en PDF.",
    images: [`${site.url}/og.png`],
  },
};

function DetailsProductFallback() {
  return <div className="min-h-[50dvh] bg-canvas" aria-hidden="true" />;
}

export default async function DetailsProductPage() {
  const settings = await readSiteSettings();

  return (
    <>
      <Suspense fallback={<DetailsProductFallback />}>
        <DetailsProductView
          menu={settings.menu}
          whatsappPhone={settings.whatsappPhone}
        />
      </Suspense>
    </>
  );
}
