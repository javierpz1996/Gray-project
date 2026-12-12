/** Tipos de favicon que acepta el panel y el navegador. */
export type FaviconContentType =
  | "image/png"
  | "image/jpeg"
  | "image/svg+xml"
  | "image/x-icon";

/**
 * Detecta el tipo real por los bytes, no por el nombre del archivo.
 *
 * Es importante: un JPG renombrado a .png llegaba al navegador como
 * `image/png` y, con `nosniff`, el favicon no se mostraba.
 */
export function detectFaviconContentType(
  bytes: Uint8Array,
): FaviconContentType | null {
  if (bytes.length >= 8) {
    const png =
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47 &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a;
    if (png) return "image/png";
  }

  if (bytes.length >= 3) {
    const jpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    if (jpeg) return "image/jpeg";
  }

  if (
    bytes.length >= 4 &&
    bytes[0] === 0x00 &&
    bytes[1] === 0x00 &&
    bytes[2] === 0x01 &&
    bytes[3] === 0x00
  ) {
    return "image/x-icon";
  }

  const head = new TextDecoder().decode(bytes.slice(0, 2048)).trimStart();
  if (head.startsWith("<svg") || (head.startsWith("<?xml") && head.includes("<svg"))) {
    return "image/svg+xml";
  }

  return null;
}
