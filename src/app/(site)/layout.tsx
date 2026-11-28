import { Suspense } from "react";
import { Diseno3Footer } from "@/app/diseno-3/diseno-3-footer";
import { HomeDesignMarker } from "@/components/layout/home-design-marker";
import { NavHeroDimOverlay } from "@/components/layout/nav-hero-dim-overlay";
import { SiteScrollHygiene } from "@/components/layout/site-scroll-hygiene";

/** Chrome del sitio público: sin navbar (retirado); footer de Diseño 3. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[999] focus:rounded focus:bg-fg focus:px-4 focus:py-2 focus:text-surface"
      >
        Saltar al contenido
      </a>
      <Suspense fallback={null}>
        <HomeDesignMarker />
      </Suspense>
      <Suspense fallback={null}>
        <SiteScrollHygiene />
      </Suspense>
      <NavHeroDimOverlay />
      <main id="contenido" className="site-main flex-1">{children}</main>
      <div className="wb3">
        <Diseno3Footer variant="split" basePath="/" />
      </div>
    </>
  );
}
