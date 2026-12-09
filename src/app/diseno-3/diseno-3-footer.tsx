"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { pick, useLang } from "@/lib/i18n";
import {
  footerBannerHeight,
  footerBannerWidth,
  siteSettingsDefaults,
  type SiteSettings,
} from "@/content/site-settings";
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
  { href: "/recursos", anchor: null, label: "Recursos" },
] as const;

const SOCIAL_ITEMS = [
  { id: "instagram", label: "Instagram" },
  { id: "x", label: "X" },
  { id: "tiktok", label: "TikTok" },
] as const;

type SocialSettings = SiteSettings["social"];

function SocialIcon({ id }: { id: (typeof SOCIAL_ITEMS)[number]["id"] }) {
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

type FooterBannerLinks = {
  banner1Href: string;
  banner2Href: string;
};

function FooterBannerImage({
  src,
  href,
  label,
}: {
  src: string;
  href: string;
  label: string;
}) {
  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={footerBannerWidth}
      height={footerBannerHeight}
      loading="lazy"
      decoding="async"
      className="wb3-footer__banner-img"
    />
  );

  if (!href) {
    return <span className="wb3-footer__banner-link">{image}</span>;
  }

  const external = /^(https?:)?\/\//i.test(href);
  return (
    <a
      className="wb3-footer__banner-link"
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {image}
    </a>
  );
}

function FooterBanners({ stacked = false }: { stacked?: boolean }) {
  const [links, setLinks] = useState<FooterBannerLinks>({
    banner1Href: "",
    banner2Href: "",
  });

  useEffect(() => {
    let active = true;
    fetch("/api/site-settings/footer", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: FooterBannerLinks | null) => {
        if (!active || !data) return;
        setLinks({
          banner1Href: data.banner1Href ?? "",
          banner2Href: data.banner2Href ?? "",
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className={`wb3-footer__banners${stacked ? " wb3-footer__banners--stacked" : ""}`}
    >
      <FooterBannerImage
        src="/api/site-media/footer-1"
        href={links.banner1Href}
        label="Banner 1"
      />
      <FooterBannerImage
        src="/api/site-media/footer-2"
        href={links.banner2Href}
        label="Banner 2"
      />
    </div>
  );
}

function FooterLogo({
  basePath = "",
  src,
}: {
  basePath?: string;
  src: string;
}) {
  const { lang } = useLang();
  return (
    <a
      className="wb3-footer__logo-link"
      href={`${basePath}#anc-top`}
      data-anchor={basePath ? undefined : "top"}
      aria-label={pick(lang, "Volver arriba", "Back to top")}
    >
      <Image
        src={src}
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

function FooterSocial({ social }: { social: SocialSettings }) {
  return (
    <div className="wb3-footer__social">
      {SOCIAL_ITEMS.map((item) => {
        const config = social[item.id];
        if (!config.enabled || !config.href.trim()) return null;
        return (
          <a
            key={item.id}
            className="wb3-footer__social-link"
            href={config.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
          >
            <SocialIcon id={item.id} />
          </a>
        );
      })}
      {social.custom.map((item, index) => {
        if (!item.enabled || !item.href.trim() || !item.label.trim()) {
          return null;
        }
        const letter =
          Array.from(item.label.trim())[0]?.toUpperCase() ?? "•";
        return (
          <a
            key={`custom-${index}-${item.label}`}
            className="wb3-footer__social-link"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
          >
            <span className="wb3-footer__social-letter" aria-hidden="true">
              {letter}
            </span>
          </a>
        );
      })}
    </div>
  );
}

type Diseno3FooterProps = {
  variant?: Diseno3FooterVariant;
  /** Prefijo para los enlaces internos (p. ej. "/" fuera del home). */
  basePath?: string;
  /** Logo de letras editable desde el panel. */
  brandLogoUrl?: string;
  /** Redes sociales configurables desde el panel. */
  social?: SocialSettings;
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
  brandLogoUrl = "/api/site-media/logo-letters",
  social,
}: Diseno3FooterProps) {
  const { lang } = useLang();
  const showBanners = variant === "compact" || variant === "poster";
  const [liveSocial, setLiveSocial] = useState<SocialSettings>(
    social ?? siteSettingsDefaults.social,
  );

  useEffect(() => {
    if (social) return;
    let active = true;
    fetch("/api/site-settings/social", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { social?: SocialSettings } | null) => {
        if (active && data?.social) setLiveSocial(data.social);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [social]);

  return (
    <footer
      className={`wb3-footer wb3-footer--${variant}`}
      aria-label={pick(lang, "Pie de página", "Footer")}
    >
      <div className="wb3-footer__inner">
        {variant === "split" ? (
          <>
            <div className="wb3-footer__brand">
              <FooterLogo basePath={basePath} src={brandLogoUrl} />
            </div>
            <div className="wb3-footer__side">
              <div className="wb3-footer__gallery">
                <FooterBanners stacked />
              </div>
              <div className="wb3-footer__info">
                <FooterNav basePath={basePath} />
                <FooterSocial social={liveSocial} />
              </div>
            </div>
          </>
        ) : (
          <>
            {showBanners ? <FooterBanners /> : null}
            <FooterLogo basePath={basePath} src={brandLogoUrl} />
            <FooterNav basePath={basePath} />
            <FooterSocial social={liveSocial} />
          </>
        )}
      </div>
    </footer>
  );
}
