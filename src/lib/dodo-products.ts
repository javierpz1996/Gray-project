/**
 * Productos de Dodo Payments (pdt_...) por slug de libro.
 *
 * Los IDs viven en variables de entorno para no atar el repositorio a la
 * cuenta de Dodo. Crear un producto one-time por cada PDF en el dashboard.
 */
const PRODUCT_ENV_BY_SLUG = {
  "fundamentos-dibujo": "DODO_PRODUCT_FUNDAMENTOS_DIBUJO",
  "formas-espacio-3d": "DODO_PRODUCT_FORMAS_ESPACIO_3D",
  "anatomia-constructiva": "DODO_PRODUCT_ANATOMIA_CONSTRUCTIVA",
  "apunte-dibujo": "DODO_PRODUCT_APUNTE_DIBUJO",
  "rostro-proporciones": "DODO_PRODUCT_ROSTRO_PROPORCIONES",
} as const;

/** Devuelve el `product_id` de Dodo o `null` si el libro no está configurado. */
export function getDodoProductId(slug: string): string | null {
  const envName =
    PRODUCT_ENV_BY_SLUG[slug as keyof typeof PRODUCT_ENV_BY_SLUG];
  if (!envName) return null;

  const productId = process.env[envName]?.trim();
  return productId || null;
}
