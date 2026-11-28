/**
 * Cabeceras de caché para el contenido público.
 *
 * `max-age=0` obliga al navegador a revalidar, pero el CDN guarda la respuesta
 * unos segundos y sirve mientras revalida en segundo plano. Así el panel se ve
 * casi al instante y las visitas repetidas no vuelven a consultar Supabase.
 */
export const PUBLIC_CACHE =
  "public, max-age=0, s-maxage=30, stale-while-revalidate=300";

/** Imágenes del hero: URL fija, cache corta para reflejar cambios del panel. */
export const HERO_IMAGE_CACHE =
  "public, max-age=60, s-maxage=60, stale-while-revalidate=300";
