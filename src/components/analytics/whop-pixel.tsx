"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    whop?: {
      track: (name: string, data?: Record<string, unknown>) => void;
    };
  }
}

/**
 * El snippet de Whop cuenta la primera visita. Este componente cuenta las
 * navegaciones internas de Next, que no recargan la página.
 */
export function WhopPageTracking() {
  const pathname = usePathname();
  /* El snippet del <head> ya cuenta la primera página; solo se trackean las
     navegaciones internas. Comparar con la ruta anterior también evita el
     doble efecto de StrictMode en desarrollo. */
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.whop?.track("page");
  }, [pathname]);

  return null;
}
