import { whatsappUrl } from "@/config/site";
import {
  siteMenuItemIds,
  siteSettingsDefaults,
  type SiteMenuItemId,
  type SiteMenuSettings,
} from "@/content/site-settings";
import type { Lang } from "@/lib/i18n";

export type SiteMenuLink = {
  id: SiteMenuItemId;
  label: string;
  href: string;
  /** Ancla para el menú de la home; null en enlaces normales. */
  anchor: string | null;
  external: boolean;
};

/**
 * Enlaces del menú principal. Los destinos son fijos para que los textos se
 * puedan cambiar desde el panel sin romper la navegación.
 */
export function siteMenuLinks(
  menu: SiteMenuSettings,
  lang: Lang,
  whatsappPhone: string = siteSettingsDefaults.whatsappPhone,
): SiteMenuLink[] {
  const isEn = lang === "en";

  return siteMenuItemIds.map((id) => {
    const item = menu[id] ?? siteSettingsDefaults.menu[id];
    const label = (isEn ? item.labelEn : item.label) || item.label;

    switch (id) {
      case "home":
        return { id, label, href: "/", anchor: "top", external: false };
      case "news":
        return {
          id,
          label,
          href: "/#novedades",
          anchor: "#novedades",
          external: false,
        };
      case "videos":
        return {
          id,
          label,
          href: "/#videos",
          anchor: "#videos",
          external: false,
        };
      case "books":
        return {
          id,
          label,
          href: "/#libros",
          anchor: "#libros",
          external: false,
        };
      case "about":
        return {
          id,
          label,
          href: "/#sobre-mi",
          anchor: "#sobre-mi",
          external: false,
        };
      case "resources":
        return {
          id,
          label,
          href: "/recursos",
          anchor: null,
          external: false,
        };
      case "contact":
        return {
          id,
          label,
          href: whatsappUrl(whatsappPhone),
          anchor: null,
          external: true,
        };
    }
  });
}
