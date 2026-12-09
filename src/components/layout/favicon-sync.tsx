"use client";

import { useEffect } from "react";

type FaviconMeta = {
  uploaded?: boolean;
  href?: string;
  contentType?: string;
};

const FALLBACK = "/fallback-icon.svg";
const EVENT = "grayby:favicon";

function setIconLinks(href: string, contentType?: string) {
  document
    .querySelectorAll(
      'link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]',
    )
    .forEach((link) => link.remove());

  const add = (rel: string, extra: Record<string, string> = {}) => {
    const link = document.createElement("link");
    link.rel = rel;
    link.href = href;
    if (contentType) link.type = contentType;
    for (const [key, value] of Object.entries(extra)) {
      link.setAttribute(key, value);
    }
    document.head.append(link);
  };

  add("icon", { sizes: "any" });
  add("shortcut icon");
  add("apple-touch-icon");
}

/**
 * Mantiene el favicon versionado. El panel avisa por localStorage/evento
 * cuando sube uno nuevo, así las pestañas abiertas lo actualizan sin esperar.
 */
export function FaviconSync() {
  useEffect(() => {
    let active = true;

    const apply = async () => {
      const meta = await fetch("/api/favicon/meta", { cache: "no-store" })
        .then((response) => (response.ok ? response.json() : null))
        .catch(() => null);
      if (!active) return;
      const data = meta as FaviconMeta | null;
      setIconLinks(data?.href || FALLBACK, data?.contentType);
    };

    apply();

    const onStorage = (event: StorageEvent) => {
      if (event.key === "grayby-favicon-version") apply();
    };
    const onCustom = () => apply();

    window.addEventListener("storage", onStorage);
    window.addEventListener(EVENT, onCustom);
    return () => {
      active = false;
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(EVENT, onCustom);
    };
  }, []);

  return null;
}
