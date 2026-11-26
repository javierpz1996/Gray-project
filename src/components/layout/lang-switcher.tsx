"use client";

import { usePathname } from "next/navigation";
import { useLang } from "@/lib/i18n";

/**
 * Selector ES/EN flotante para las rutas que no traen su propio control
 * (la home del clon ya incluye uno dentro del héroe).
 */
export function LangSwitcher() {
  const pathname = usePathname();
  const { lang, setLang } = useLang();

  if (
    pathname === "/" ||
    pathname.startsWith("/panel") ||
    pathname.startsWith("/panel-admin")
  ) {
    return null;
  }

  return (
    <div
      className="fixed right-4 top-4 z-[80] flex items-center gap-0.5 rounded-full border border-border bg-surface/95 p-1 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-fg shadow-card backdrop-blur"
      role="group"
      aria-label="Idioma / Language"
    >
      <button
        type="button"
        aria-pressed={lang === "es"}
        onClick={() => setLang("es")}
        className={
          lang === "es"
            ? "rounded-full bg-fg px-2.5 py-1 text-surface"
            : "rounded-full px-2.5 py-1 text-fg-muted transition-colors hover:text-fg"
        }
      >
        ES
      </button>
      <button
        type="button"
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
        className={
          lang === "en"
            ? "rounded-full bg-fg px-2.5 py-1 text-surface"
            : "rounded-full px-2.5 py-1 text-fg-muted transition-colors hover:text-fg"
        }
      >
        EN
      </button>
    </div>
  );
}
