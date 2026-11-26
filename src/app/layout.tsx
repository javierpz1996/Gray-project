import type { Metadata, Viewport } from "next";
import {
  Archivo_Black,
  Barlow_Condensed,
  BBH_Bogle,
  Black_Han_Sans,
  Changa_One,
  Inter,
  Lexend,
  Noto_Sans_JP,
  Oswald,
  Outfit,
  Roboto,
} from "next/font/google";
import { site } from "@/config/site";
import { LangProvider } from "@/lib/i18n";
import { LangSwitcher } from "@/components/layout/lang-switcher";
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

/** Prueba: Black Han Sans (Google Fonts) para los ítems del menú diseño 2. */
const blackHanSans = Black_Han_Sans({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-black-han-sans",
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

/** greatpretender.jp — Noto Sans JP 400/900 (cuerpo). */
const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "900"],
  display: "swap",
  variable: "--font-noto-sans-jp",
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

/** Cinta de Video exclusivos (diseño 2): BBH Bogle. */
/** Menú del rail kill-blue (diseño 2). */
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-roboto",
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
      className={`${inter.variable} ${blackHanSans.variable} ${barlowCondensed.variable} ${oswald.variable} ${notoSansJp.variable} ${outfit.variable} ${bbhBogle.variable} ${changaOne.variable} ${roboto.variable} ${archivoBlack.variable} ${lexend.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <LangProvider>
          <LangSwitcher />
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
