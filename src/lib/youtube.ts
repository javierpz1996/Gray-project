/** Acepta una URL de YouTube o un ID de 11 caracteres y devuelve el ID. */
export function parseYoutubeVideoId(value: string): string | null {
  const raw = value.trim();
  if (!raw) return null;

  if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;

  let url: URL;
  try {
    url = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
  const isValidHost =
    host === "youtube.com" ||
    host === "youtu.be" ||
    host === "youtube-nocookie.com" ||
    host.endsWith(".youtube.com");
  if (!isValidHost) return null;

  if (host === "youtu.be") {
    const id = url.pathname.split("/").filter(Boolean)[0];
    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  }

  const fromQuery = url.searchParams.get("v");
  if (fromQuery && /^[A-Za-z0-9_-]{11}$/.test(fromQuery)) return fromQuery;

  const parts = url.pathname.split("/").filter(Boolean);
  const index = parts.findIndex((part) =>
    ["embed", "shorts", "live", "v"].includes(part),
  );
  const id = index >= 0 ? parts[index + 1] : parts[0];
  return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
}
