import { Suspense } from "react";
import type { Metadata } from "next";
import { DetailsProductView } from "./details-product-d3";

export const metadata: Metadata = {
  title: "Detalle de producto",
  description:
    "Recorrido con scroll vertical convertido en desplazamiento horizontal.",
  robots: { index: false, follow: false },
};

const FONTS =
  "https://fonts.googleapis.com/css2?family=Anton&family=M+PLUS+1p:wght@400;500;700;900&display=swap";

function DetailsProductFallback() {
  return <div className="min-h-[50dvh] bg-canvas" aria-hidden="true" />;
}

export default function DetailsProductPage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={FONTS} />
      <Suspense fallback={<DetailsProductFallback />}>
        <DetailsProductView />
      </Suspense>
    </>
  );
}
