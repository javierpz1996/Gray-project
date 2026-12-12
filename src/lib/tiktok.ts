/**
 * Acepta una URL de TikTok o un ID numérico y devuelve el ID del vídeo.
 *
 * Se usa para abrir el reproductor embebido de TikTok en el modal de la home.
 * Las URLs cortas (`vm.tiktok.com`) necesitan resolverse en el servidor, así
 * que por ahora no se consideran acá.
 */
export function parseTikTokVideoId(value: string): string | null {
  const raw = value.trim();
  if (!raw) return null;

  if (/^\d{10,25}$/.test(raw)) return raw;

  let url: URL;
  try {
    url = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
  if (host !== "tiktok.com" && !host.endsWith(".tiktok.com")) return null;

  /* @usuario/video/ID, embed/v2/ID, embed/ID y player/v1/ID. */
  const match = url.pathname.match(
    /\/(?:video|embed(?:\/v2)?|player\/v1)\/(\d{10,25})(?:\/|$)/,
  );
  return match?.[1] ?? null;
}
