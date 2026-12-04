"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { pick, useLang } from "@/lib/i18n";
import "./diseno-3-footer.css";

export type Diseno3FooterVariant =
  | "compact"
  | "minimal"
  | "poster"
  | "split"
  | "dark";

const FOOTER_LINKS = [
  { href: "#videos", anchor: "#videos", label: "Videos" },
  { href: "#libros", anchor: "#libros", label: "Libros" },
  { href: "#novedades", anchor: "#novedades", label: "Novedades" },
  { href: "/portafolio", anchor: null, label: "Portafolio" },
] as const;

const SOCIAL_LINKS = [
  { id: "instagram", href: site.links.instagram, label: "Instagram" },
  { id: "x", href: site.links.x, label: "X" },
  { id: "tiktok", href: site.links.tiktok, label: "TikTok" },
] as const;

function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]["id"] }) {
  if (id === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden focusable="false">
        <rect
          x="3.5"
          y="3.5"
          width="17"
          height="17"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="17" cy="7" r="1.3" fill="currentColor" />
      </svg>
    );
  }

  if (id === "x") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden focusable="false">
        <path
          d="M5.5 4.5 18.5 19.5M18.5 4.5 5.5 19.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false">
      <path
        d="M14.5 3v10.2a3.4 3.4 0 1 1-2.6-3.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 5.2c1 1.6 2.4 2.5 4.3 2.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FooterBanners({ stacked = false }: { stacked?: boolean }) {
  return (
    <div
      className={`wb3-footer__banners${stacked ? " wb3-footer__banners--stacked" : ""}`}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/api/site-media/footer-1"
        alt=""
        width={554}
        height={185}
        loading="lazy"
        decoding="async"
        className="wb3-footer__banner"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/api/site-media/footer-2"
        alt=""
        width={554}
        height={185}
        loading="lazy"
        decoding="async"
        className="wb3-footer__banner"
      />
    </div>
  );
}

function FooterLogo({ basePath = "" }: { basePath?: string }) {
  const { lang } = useLang();
  return (
    <a
      className="wb3-footer__logo-link"
      href={`${basePath}#anc-top`}
      data-anchor={basePath ? undefined : "top"}
      aria-label={pick(lang, "Volver arriba", "Back to top")}
    >
      <Image
        src="/media/logo-alternative/logo-gris.png"
        alt="GRAYBY"
        width={744}
        height={271}
        sizes="(max-width: 800px) 62vw, 30rem"
        unoptimized
        className="wb3-footer__logo"
      />
    </a>
  );
}

function FooterNav({ basePath = "" }: { basePath?: string }) {
  const { t, lang } = useLang();
  return (
    <nav
      className="wb3-footer__nav"
      aria-label={pick(lang, "Secciones", "Sections")}
    >
      <ul>
        {FOOTER_LINKS.map((item) => (
          <li key={item.label}>
            {item.anchor && !basePath ? (
              <a href={item.href} data-anchor={item.anchor}>
                {t(item.label)}
              </a>
            ) : (
              <Link href={item.anchor ? `${basePath}${item.href}` : item.href}>
                {t(item.label)}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

function FooterSocial() {
  return (
    <div className="wb3-footer__social">
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.id}
          className="wb3-footer__social-link"
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
        >
          <SocialIcon id={item.id} />
        </a>
      ))}
    </div>
  );
}

type Diseno3FooterProps = {
  variant?: Diseno3FooterVariant;
  /** Prefijo para los enlaces internos (p. ej. "/" fuera del home). */
  basePath?: string;
};

/**
 * Footer de Diseño 3 con cinco variantes construidas con los recursos actuales.
 * - compact: banners + logo + navegación 2×2 + redes (por defecto).
 * - minimal: una sola fila, sin banners.
 * - poster: ilustración de fondo grande, texto blanco.
 * - split: logo a la izquierda, navegación y redes a la derecha.
 * - dark: negro con acento amarillo.
 */
export function Diseno3Footer({
  variant = "compact",
  basePath = "",
}: Diseno3FooterProps) {
  const { lang } = useLang();
  const showBanners = variant === "compact" || variant === "poster";

  return (
    <footer
      className={`wb3-footer wb3-footer--${variant}`}
      aria-label={pick(lang, "Pie de página", "Footer")}
    >
      <div className="wb3-footer__inner">
        {variant === "split" ? (
          <>
            <div className="wb3-footer__brand">
              <FooterLogo basePath={basePath} />
            </div>
            <div className="wb3-footer__side">
              <div className="wb3-footer__gallery">
                <FooterBanners stacked />
              </div>
              <div className="wb3-footer__info">
                <FooterNav basePath={basePath} />
                <FooterSocial />
              </div>
            </div>
          </>
        ) : (
          <>
            {showBanners ? <FooterBanners /> : null}
            <FooterLogo basePath={basePath} />
            <FooterNav basePath={basePath} />
            <FooterSocial />
          </>
        )}
      </div>
    </footer>
  );
}
