import type { Metadata, Viewport } from "next";
import {
  Archivo_Black,
  Barlow_Condensed,
  BBH_Bogle,
  Changa_One,
  Inter,
  Lexend,
  Oswald,
  Outfit,
} from "next/font/google";
import { site } from "@/config/site";
import { LangProvider } from "@/lib/i18n";
import { LangSwitcher } from "@/components/layout/lang-switcher";
import { WhatsappTab } from "@/components/layout/whatsapp-tab";
import {
  ConsentAnalytics,
  CookieConsentProvider,
} from "@/components/cookie-consent";
import { JsonLd, siteJsonLd } from "@/components/seo/json-ld";
import "./fonts-latin.css";
import "./globals.css";

/* Design system Gray — Barlow Condensed (display) + Inter (cuerpo). */

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/** majieku.com — Lexend para los enlaces del footer. */
const lexend = Lexend({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-lexend",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-barlow-condensed",
});

/** nabetama — Archivo Black para la barra superior (TOP / NEWS / MOVIE). */
const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-archivo-black",
});

/** greatpretender.jp — Oswald 700 (menú / títulos en inglés). */
const oswald = Oswald({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-oswald",
});

/** GRAYBY del hero: Changa One (Google Fonts). */
const changaOne = Changa_One({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-changa-one",
});

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  weight: ["800"],
  display: "swap",
  variable: "--font-outfit",
});

const bbhBogle = BBH_Bogle({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-bbh-bogle",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s · ${site.shortName}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: site.url,
    siteName: site.name,
    title: site.name,
    description: site.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${barlowCondensed.variable} ${oswald.variable} ${outfit.variable} ${bbhBogle.variable} ${changaOne.variable} ${archivoBlack.variable} ${lexend.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={siteJsonLd()} />
        <LangProvider>
          <CookieConsentProvider>
            <LangSwitcher />
            {children}
            <WhatsappTab />
            <ConsentAnalytics />
          </CookieConsentProvider>
        </LangProvider>
      </body>
    </html>
  );
}
