/**
 * Redes disponibles para los enlaces extra del footer.
 * Los path de los íconos siguen el set Simple Icons (CC0).
 */

export const SOCIAL_ICON_OPTIONS = [
  { id: "instagram", label: "Instagram" },
  { id: "x", label: "X / Twitter" },
  { id: "tiktok", label: "TikTok" },
  { id: "youtube", label: "YouTube" },
  { id: "facebook", label: "Facebook" },
  { id: "behance", label: "Behance" },
  { id: "artstation", label: "ArtStation" },
  { id: "deviantart", label: "DeviantArt" },
  { id: "pinterest", label: "Pinterest" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "threads", label: "Threads" },
  { id: "tumblr", label: "Tumblr" },
  { id: "vimeo", label: "Vimeo" },
  { id: "kofi", label: "Ko-fi" },
  { id: "patreon", label: "Patreon" },
  { id: "discord", label: "Discord" },
  { id: "twitch", label: "Twitch" },
  { id: "website", label: "Sitio web / otro" },
] as const;

export type SocialIconId = (typeof SOCIAL_ICON_OPTIONS)[number]["id"];

const SOCIAL_ICON_IDS = new Set<string>(
  SOCIAL_ICON_OPTIONS.map((item) => item.id),
);

export function isSocialIconId(value: string): value is SocialIconId {
  return SOCIAL_ICON_IDS.has(value);
}

/**
 * Usa el ícono elegido o, si está en automático, lo deduce del enlace.
 * Si no reconoce la red, devuelve "" y el footer muestra la inicial.
 */
export function resolveSocialIcon(
  selected: string,
  href: string,
  label: string,
): SocialIconId | "" {
  if (isSocialIconId(selected)) return selected;

  let host = "";
  try {
    host = new URL(href, "https://example.com").hostname.toLowerCase();
  } catch {
    host = "";
  }
  const name = label.trim().toLowerCase();

  if (host.includes("youtube.") || host.includes("youtu.be")) return "youtube";
  if (host.includes("instagram.")) return "instagram";
  if (host.includes("tiktok.")) return "tiktok";
  if (host.includes("x.com") || host.includes("twitter.")) return "x";
  if (host.includes("facebook.") || host.includes("fb.com")) return "facebook";
  if (host.includes("behance.")) return "behance";
  if (host.includes("artstation.")) return "artstation";
  if (host.includes("deviantart.")) return "deviantart";
  if (host.includes("pinterest.")) return "pinterest";
  if (host.includes("linkedin.")) return "linkedin";
  if (host.includes("threads.")) return "threads";
  if (host.includes("tumblr.")) return "tumblr";
  if (host.includes("vimeo.")) return "vimeo";
  if (host.includes("ko-fi.")) return "kofi";
  if (host.includes("patreon.")) return "patreon";
  if (host.includes("discord.")) return "discord";
  if (host.includes("twitch.")) return "twitch";

  if (name.includes("youtube")) return "youtube";
  if (name.includes("instagram")) return "instagram";
  if (name.includes("tiktok")) return "tiktok";
  if (name === "x" || name.includes("twitter")) return "x";
  if (name.includes("facebook")) return "facebook";
  if (name.includes("behance")) return "behance";
  if (name.includes("artstation")) return "artstation";
  if (name.includes("deviantart")) return "deviantart";
  if (name.includes("pinterest")) return "pinterest";
  if (name.includes("linkedin")) return "linkedin";
  if (name.includes("threads")) return "threads";
  if (name.includes("tumblr")) return "tumblr";
  if (name.includes("vimeo")) return "vimeo";
  if (name.includes("ko-fi") || name.includes("kofi")) return "kofi";
  if (name.includes("patreon")) return "patreon";
  if (name.includes("discord")) return "discord";
  if (name.includes("twitch")) return "twitch";

  return "";
}
