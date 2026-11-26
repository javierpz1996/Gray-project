"use client";

/**
 * i18n mínimo del sitio (ES/EN).
 *
 * - El idioma vive en el cliente y se persiste en localStorage.
 * - `LangProvider` sincroniza `<html lang>` y `data-lang`.
 * - `useT()` traduce cadenas de interfaz con un diccionario ES → EN.
 * - `applyMarkupTranslations()` traduce el marcado estático del clon de la
 *   home (texto y atributos accesibles) sin tocar el HTML original.
 *
 * El contenido editorial (libros, documentos, piezas) tiene su propio
 * diccionario en `src/content/*-i18n.ts`.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "es" | "en";

export const LANG_STORAGE_KEY = "grayby-lang";
export const DEFAULT_LANG: Lang = "es";

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (es: string, en?: string) => string;
};

const LangContext = createContext<LangContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: (es) => es,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    } catch {
      stored = null;
    }
    if (stored === "en" || stored === "es") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hidratación desde localStorage
      setLangState(stored);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    if (!hydrated) return;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      /* almacenamiento no disponible: el idioma dura la sesión */
    }
  }, [lang, hydrated]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      t: (es, en) => (lang === "en" ? (en ?? EN_UI[es] ?? es) : es),
    }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Atajo para componentes que solo traducen interfaz. */
export function useT() {
  return useContext(LangContext).t;
}

/** Texto según idioma sin pasar por el diccionario. */
export function pick(lang: Lang, es: string, en: string): string {
  return lang === "en" ? en : es;
}

/* ------------------------------------------------------------------ */
/* Interfaz                                                            */
/* ------------------------------------------------------------------ */

/** Diccionario de cadenas de interfaz. Clave = texto en español. */
export const EN_UI: Record<string, string> = {
  /* Navegación */
  Inicio: "Home",
  Obra: "Work",
  Portafolio: "Portfolio",
  Libros: "Books",
  "Sistema de diseño": "Design system",
  Edición: "Edition",
  "Edición completa": "Complete edition",
  Contacto: "Contact",
  Menú: "Menu",
  REDES: "SOCIAL",
  Secciones: "Sections",
  "Pie de página": "Footer",
  "Volver arriba": "Back to top",
  Novedades: "News",
  Videos: "Videos",
  "Tema I": "Topic I",
  "Tema II": "Topic II",
  "Tema III": "Topic III",
  "Tema IV": "Topic IV",

  /* Navegación del sitio (chrome) */
  INICIO: "HOME",
  OBRA: "WORK",
  LIBROS: "BOOKS",
  EDICIÓN: "EDITION",
  SISTEMA: "SYSTEM",
  CONTACTO: "CONTACT",
  Catálogo: "Catalogue",
  Piezas: "Pieces",
  "Libro completo": "Complete book",
  "Guía visual": "Visual guide",
  Escribir: "Write",
  Portada: "Cover",
  Redes: "Social",
  "Sobre mí": "About me",
  Suscripción: "Subscription",
  próximamente: "coming soon",
  Cursos: "Courses",
  Info: "Info",
  Navegación: "Navigation",
  Principal: "Main",

  /* Libros / landside */
  "Landside — look editorial": "Landside — editorial look",
  Vista: "View",
  Amplio: "Wide",
  Grilla: "Grid",
  "Estilo de las tarjetas": "Card style",
  Hover: "Hover",
  "Look anterior": "Previous look",
  "Look siguiente": "Next look",
  "Fundamentos del dibujo": "Drawing Fundamentals",
  "Aprende los principios esenciales del dibujo desde cero. Descubre cómo observar, construir formas, comprender las proporciones y dar volumen a tus ilustraciones. Una guía práctica para desarrollar tus habilidades y ganar confianza en cada trazo.":
    "Learn the essential principles of drawing from scratch. Discover how to observe, build shapes, understand proportions and give volume to your illustrations. A practical guide to developing your skills and gaining confidence in every stroke.",
  "Explora libros completos o elige títulos individuales organizados por temática.":
    "Explore complete books or choose individual titles organised by topic.",
  "Encuentra inspiración, aprende nuevas técnicas":
    "Find inspiration, learn new techniques",
  "y lleva tu dibujo al siguiente nivel.":
    "and take your drawing to the next level.",
  "Introducción al dibujo": "Introduction to drawing",
  "Materiales y herramientas": "Materials and tools",
  "El lenguaje de las líneas": "The language of lines",
  "Formas y construcción": "Shapes and construction",
  "Pág. 04 — 09": "Pg. 04 — 09",
  "Pág. 10 — 17": "Pg. 10 — 17",
  "Pág. 18 — 25": "Pg. 18 — 25",
  "Pág. 26 — 35": "Pg. 26 — 35",
  "Temas individuales": "Individual topics",
  "Ver detalles": "View details",
  temas: "topics",
  hojas: "pages",

  /* Detalle de producto */
  "Detalle de producto": "Product details",
  "No se encontró el producto.": "Product not found.",
  "Volver a libros": "Back to books",
  Volver: "Back",
  Contenido: "Contents",
  "Temas": "Topics",
  "Técnicas del libro": "Techniques in the book",
  "Imagen anterior": "Previous image",
  "Imagen siguiente": "Next image",
  "Portada — Edición completa Fundamentos del dibujo":
    "Cover — Complete edition: Drawing Fundamentals",
  "Muestra del libro": "Book preview",
  "Muestra interior": "Interior preview",
  "Capítulo": "Chapter",
  "Todo junto": "All in one",
  "páginas full color": "full-colour pages",
  Comprar: "Buy",
  "Comprar libro completo": "Buy complete book",
  Ahorrás: "You save",
  "Por separado saldría": "Bought separately it would be",
  "ahorrás": "you save",
  "Si tenés algún problema con la descarga del archivo después de la compra, contactame por redes sociales lo antes posible.":
    "If you have any trouble downloading the file after purchase, contact me on social media as soon as possible.",
  "Revisá la descripción del producto antes de comprar.":
    "Check the product description before buying.",
  "Al ser un producto digital no se realizan reintegros ni devoluciones por ningún medio o plataforma de pago.":
    "As this is a digital product, no refunds or returns are offered through any payment method or platform.",
  "Mi libro “Fundamentos del dibujo” es la guía ideal si dejaste de dibujar hace mucho tiempo o si querés empezar desde cero. No dejes tu pasión por el dibujo: empezá hoy a retomar paso a paso tus prácticas.":
    "My book “Drawing Fundamentals” is the ideal guide if you stopped drawing long ago or want to start from scratch. Don’t give up your passion for drawing: start today and pick up your practice step by step.",
  "Vídeo del libro": "Book video",
  Vídeo: "Video",
  "Cerrar vídeo": "Close video",
  "Reproducir vídeo": "Play video",

  /* Checkout */
  "Volver al detalle": "Back to details",
  Formato: "Format",
  Páginas: "Pages",
  Idioma: "Language",
  "Pago único": "One-time payment",
  "Comprar ahora": "Buy now",
  "El checkout todavía no está configurado para este libro.":
    "Checkout is not configured for this book yet.",
  "Pago seguro procesado por Dodo Payments. Los impuestos se calculan según tu país.":
    "Secure payment processed by Dodo Payments. Taxes are calculated for your country.",
  "Al terminar recibirás el PDF en el email que uses al pagar. Si lo perdés, podés volver a descargarlo desde el portal de clientes de Dodo.":
    "When you finish, you’ll receive the PDF at the email you use to pay. If you lose it, you can download it again from the Dodo customer portal.",
  "Pago completado": "Payment complete",
  "Gracias por tu compra": "Thanks for your purchase",
  "Te enviamos el PDF al email que usaste en el checkout. Si no lo ves en tu bandeja de entrada, revisá spam o abrí el portal de clientes de Dodo Payments para volver a descargarlo.":
    "We sent the PDF to the email you used at checkout. If you don’t see it in your inbox, check spam or open the Dodo Payments customer portal to download it again.",
  "Volver al inicio": "Back to home",
  "Ver los libros": "See the books",
  Checkout: "Checkout",
  "No pudimos iniciar el pago": "We couldn’t start the payment",
  "Puede ser un problema momentáneo o que el producto todavía no esté configurado. Probá de nuevo en unos minutos.":
    "It may be a temporary problem or the product may not be configured yet. Try again in a few minutes.",
  "Volver a los libros": "Back to the books",
  Escribirme: "Email me",

  /* Documentos */
  Documentos: "Documents",
  "Publicaciones y descargas": "Publications & downloads",
  "Catálogo, dossier de prensa y currículum en PDF. Vista previa y descarga directa.":
    "Catalogue, press dossier and CV in PDF. Preview and direct download.",
  "Catálogo, dossier de prensa y currículum de GrayArt. Cada documento se puede ver en el navegador o descargar en PDF.":
    "Catalogue, press dossier and CV by GrayArt. Each document can be viewed in the browser or downloaded as a PDF.",
  Ver: "View",
  Cerrar: "Close",
  Descargar: "Download",
  "Descargar PDF": "Download PDF",
  "Vista previa de": "Preview of",
  páginas: "pages",
  pág: "pp.",
  Dossier: "Dossier",
  CV: "CV",
  Texto: "Text",

  /* Portafolio */
  Ficha: "Details",
  Año: "Year",
  Técnica: "Technique",
  Dimensiones: "Dimensions",
  Anterior: "Previous",
  Siguiente: "Next",
  "Volver al portafolio": "Back to the portfolio",

  /* 404 */
  "Error 404": "Error 404",
  "Esta página no existe": "This page doesn’t exist",
  "La pieza puede haberse retirado o la dirección está mal escrita.":
    "The piece may have been removed or the address may be misspelled.",
  "Ver portafolio": "View portfolio",
};

/* ------------------------------------------------------------------ */
/* Marcado estático de la home                                         */
/* ------------------------------------------------------------------ */

const MARKUP_TEXT_EN: Record<string, string> = {
  LIBROS: "BOOKS",
  NOVEDADES: "NEWS",
  "Contenido anticipado de": "Early access content on",
  MAS: "MORE",
  "Ver más": "See more",
  "Ver imagen 1": "View image 1",
  "Ver imagen 2": "View image 2",
  "Ver imagen 3": "View image 3",
  "Ilustración principal": "Main illustration",
  "Personajes sobre el dragón": "Characters on the dragon",
  "Grupo de aventureros": "Group of adventurers",
  Idioma: "Language",
  Novedades: "News",
  "Novedad anterior": "Previous news",
  "Novedad siguiente": "Next news",
  "NOVEDAD 01": "NEWS 01",
  "NOVEDAD 02": "NEWS 02",
  "NOVEDAD 03": "NEWS 03",
  "Videos exclusivos": "Exclusive videos",
  "Vídeo anterior": "Previous video",
  "Vídeo siguiente": "Next video",
  "Vídeo exclusivo": "Exclusive video",
  "Reproducir vídeo": "Play video",
};

const MARKUP_ATTRS = ["aria-label", "alt", "title", "placeholder"] as const;

type TextOriginals = WeakMap<Text, string>;
type AttrOriginals = WeakMap<Element, Map<string, string>>;

const textOriginals: TextOriginals = new WeakMap();
const attrOriginals: AttrOriginals = new WeakMap();

function replacePreservingSpace(source: string, replacement: string): string {
  const leading = source.match(/^\s*/)?.[0] ?? "";
  const trailing = source.match(/\s*$/)?.[0] ?? "";
  return `${leading}${replacement}${trailing}`;
}

/**
 * Traduce el marcado estático de la home in situ.
 * Guarda los textos originales para poder volver a español.
 */
export function applyMarkupTranslations(root: HTMLElement, lang: Lang): void {
  const isEn = lang === "en";
  /* El portal de Landside vive dentro del marcado estático: es React y se
     traduce solo. Excluirlo evita pisar sus textos. */
  const landsideSlot = root.querySelector("#wb3-landside-slot");

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (landsideSlot?.contains(node)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const texts: Text[] = [];
  let current = walker.nextNode();
  while (current) {
    texts.push(current as Text);
    current = walker.nextNode();
  }

  for (const node of texts) {
    const original = textOriginals.get(node) ?? node.nodeValue ?? "";
    if (!textOriginals.has(node)) textOriginals.set(node, original);
    const trimmed = original.trim();
    if (!trimmed) continue;
    const translated = isEn ? MARKUP_TEXT_EN[trimmed] : undefined;
    node.nodeValue = translated
      ? replacePreservingSpace(original, translated)
      : original;
  }

  for (const element of Array.from(
    root.querySelectorAll<HTMLElement>(
      MARKUP_ATTRS.map((attr) => `[${attr}]`).join(","),
    ),
  )) {
    if (landsideSlot?.contains(element)) continue;
    let stored = attrOriginals.get(element);
    if (!stored) {
      stored = new Map<string, string>();
      attrOriginals.set(element, stored);
    }
    for (const attr of MARKUP_ATTRS) {
      const value = element.getAttribute(attr);
      if (value === null) continue;
      if (!stored.has(attr)) stored.set(attr, value);
      const original = stored.get(attr) ?? value;
      const translated = isEn ? MARKUP_TEXT_EN[original] : undefined;
      element.setAttribute(attr, translated ?? original);
    }
  }

  /* El título "VIDEOS EXCLUSIVOS" está partido en un span por letra para la
     animación. Se reconstruye con las mismas clases. */
  const videosTitle = root.querySelector<HTMLElement>(
    ".p-top_staff-title__inner",
  );
  if (videosTitle) {
    const label = isEn ? "EXCLUSIVE VIDEOS" : "VIDEOS EXCLUSIVOS";
    videosTitle.textContent = "";
    for (const char of label) {
      const span = document.createElement("span");
      span.className = "p-top_staff-title__item";
      span.innerHTML = char === " " ? "&nbsp;" : char;
      videosTitle.append(span);
    }
  }
}
