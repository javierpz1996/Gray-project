"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { COVER2_KILL_BLUE_MENU } from "@/content/cover-2-kill-blue-menu";
import { useLang, useT } from "@/lib/i18n";
import "./site-footer.css";

function SocialIcon({ id }: { id: "instagram" | "x" | "tiktok" }) {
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

/**
 * DESIGN.md §6 — Footer.
 *   border-t hairline · py-12 · text-small · fg-muted
 *   Sin `new Date()`: el año vive en src/config/site.ts (cacheComponents
 *   prohíbe valores no deterministas en el shell).
 *
 * La versión de Diseño 2 (logo, secciones y redes en círculos) se muestra
 * solo cuando la página monta `.design-2-stock`.
 */
export function SiteFooter() {
  const t = useT();
  const { lang } = useLang();
  const social: ReadonlyArray<{
    id: "instagram" | "x" | "tiktok";
    href: string;
    label: string;
  }> = [
    { id: "instagram", href: site.links.instagram, label: "Instagram" },
    { id: "x", href: site.links.x, label: "X" },
    { id: "tiktok", href: site.links.tiktok, label: "TikTok" },
  ];

  const footerLinks = COVER2_KILL_BLUE_MENU.filter(
    (item) => item.label !== "Presentación",
  );

  return (
    <footer className="site-footer">
      <div className="site-footer__classic mx-auto flex w-full max-w-site flex-col gap-6 px-6 py-12 text-small text-fg-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-prose">
          {lang === "en"
            ? "Books and illustration by the artist. Complete edition or by topic."
            : "Libros e ilustración de autoría. Edición completa o por temas."}
        </p>

        <nav className="flex flex-wrap items-center gap-6">
          {Object.entries(site.links)
            .filter(([, href]) => href.length > 0)
            .map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="capitalize underline-offset-4 transition-colors duration-150 ease-out hover:text-fg hover:underline"
              >
                {label}
              </a>
            ))}
          <Link
            href="/documentos"
            className="underline-offset-4 transition-colors duration-150 ease-out hover:text-fg hover:underline"
          >
            {t("Documentos")}
          </Link>
          <Link
            href="/recursos"
            className="underline-offset-4 transition-colors duration-150 ease-out hover:text-fg hover:underline"
          >
            {t("Recursos")}
          </Link>
          <Link
            href="/cookies"
            className="underline-offset-4 transition-colors duration-150 ease-out hover:text-fg hover:underline"
          >
            Cookies
          </Link>
        </nav>
      </div>

      <div className="site-footer__d2" data-d2-footer>
        <div className="footer-d2">
          <div className="footer-d2__brand">
            <div className="footer-d2__banners">
              <Image
                src="/media/diseno2/banner-footer.webp"
                alt=""
                width={960}
                height={320}
                sizes="120px"
                unoptimized
                className="footer-d2__banner"
                data-d2-reveal="up"
              />
              <Image
                src="/media/diseno2/banner-footer.webp"
                alt=""
                width={960}
                height={320}
                sizes="120px"
                unoptimized
                className="footer-d2__banner"
                data-d2-reveal="up"
                data-d2-delay="0.34"
              />
            </div>
            <Image
              src="/media/logo-alternative/logo-gris.png"
              alt={site.name}
              width={744}
              height={271}
              sizes="(max-width: 800px) 60vw, 22rem"
              className="footer-d2__logo"
              data-d2-reveal="pop"
              data-d2-delay="0.12"
            />
            <nav className="footer-d2__nav" aria-label={lang === "en" ? "Sections" : "Secciones"}>
              <ul data-d2-reveal="stagger" data-d2-delay="0.08">
                {footerLinks.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href}>{t(item.label)}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="footer-d2__social">
              {social.map((item, index) => (
                <a
                  key={item.id}
                  className="footer-d2__social-link"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  data-d2-reveal="pop"
                  data-d2-delay={0.15 + index * 0.08}
                >
                  <SocialIcon id={item.id} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
