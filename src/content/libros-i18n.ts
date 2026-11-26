/**
 * Traducciones al inglés del contenido editorial de Libros.
 *
 * El español sigue siendo la fuente de verdad (`src/content/libros.ts`).
 * Aquí solo viven los textos alternativos en inglés y el índice detallado.
 */

import type { Lang } from "@/lib/i18n";
import type { Libro } from "@/content/libros";
import type { LibroIndiceDetallado } from "@/content/libros-indice-detallado";

type LibroOverride = Partial<
  Pick<
    Libro,
    | "titulo"
    | "alt"
    | "descripcion"
    | "eyebrow"
    | "formato"
    | "apuntes"
    | "contenido"
    | "consultaIndice"
    | "idioma"
  >
>;

export const LIBROS_EN: Record<string, LibroOverride> = {
  "fundamentos-dibujo": {
    titulo: "Drawing Fundamentals",
    alt: "Cover — Complete edition: Drawing Fundamentals",
    descripcion:
      "A complete A4 PDF compilation bringing together drawing fundamentals, the study of forms, anatomy, facial construction and guided practical exercises to develop and refine your artistic skills in a single volume.",
    idioma: "Spanish",
    eyebrow: "Complete edition",
    formato: "A4 PDF · full colour",
    apuntes: [
      "Study notes. A4 PDF format. 64 full-colour pages.",
      "Techniques and explanations with step-by-step illustrations.",
    ],
    contenido: [
      "Form and volume in space",
      "Face: proportions and structure",
    ],
    consultaIndice: "Ask for the full table of contents.",
  },
  "formas-espacio-3d": {
    titulo: "Forms in 3D Space",
    alt: "Cover — Topic I: Forms in 3D Space",
    descripcion:
      "An A4 PDF study guide covering volumes, perspective and light applied to drawing characters and environments.",
    idioma: "Spanish",
    apuntes: [
      "Study notes. A4 PDF format. 16 full-colour pages.",
      "Techniques and explanations with step-by-step illustrations.",
    ],
    contenido: [
      "Basic volumes in space",
      "Perspective and construction axes",
      "Sphere, cube and cylinder",
      "Light on simple forms",
      "From geometric sketch to illustration",
    ],
    consultaIndice: "Ask for the full table of contents.",
  },
  "anatomia-constructiva": {
    titulo: "Constructive Anatomy",
    alt: "Cover — Topic II: Constructive Anatomy",
    descripcion:
      "An A4 PDF study guide for building the body with blocks, axes and proportions before anatomical detail.",
    idioma: "Spanish",
    apuntes: [
      "Study notes. A4 PDF format. 16 full-colour pages.",
      "Techniques and explanations with step-by-step illustrations.",
    ],
    contenido: [
      "Mannequin and main blocks",
      "Axes, balance and contrapposto",
      "Chest and pelvic box",
      "Simplified limbs",
      "Figure in motion",
    ],
    consultaIndice: "Ask for the full table of contents.",
  },
  "apunte-dibujo": {
    titulo: "Drawing Notes",
    alt: "Cover — Topic III: Drawing Notes",
    descripcion:
      "An A4 PDF study guide with observation, line and rhythm exercises to strengthen your stroke.",
    idioma: "Spanish",
    apuntes: [
      "Study notes. A4 PDF format. 16 full-colour pages.",
      "Techniques and explanations with step-by-step illustrations.",
    ],
    contenido: [
      "Line and stroke weight",
      "Observation and simplification",
      "Quick sketching and review",
      "Reference and visual memory",
      "Suggested daily exercises",
    ],
    consultaIndice: "Ask for the full table of contents.",
  },
  "rostro-proporciones": {
    titulo: "Face: Proportions & Structure",
    alt: "Cover — Topic IV: Face, proportions and structure",
    descripcion:
      "An A4 PDF, 16 full-colour pages, with techniques and step-by-step illustrations.",
    idioma: "Spanish",
    apuntes: [
      "Study notes. A4 PDF format. 16 full-colour pages.",
      "Techniques and explanations with step-by-step illustrations.",
    ],
    contenido: [
      "Proportions",
      "3/4, profile, front",
      "Construction: front, profile, 3/4",
      "The planes of the face",
      "Volume and constructive schemas",
    ],
    consultaIndice: "Ask for the full table of contents.",
  },
};

/** Índice detallado en inglés del PDF Nº4. */
export const INDICE_ROSTRO_EN: LibroIndiceDetallado = {
  tituloSeccion: "Contents",
  subtitulo: "10 chapters",
  headline: "Proportions and structure of the human face",
  capitulos: [
    {
      numero: "01",
      titulo: "Face fundamentals",
      temas: [
        "Introduction to facial structure",
        "General proportions",
        "Axes and reference lines",
        "Basic geometric shapes",
      ],
    },
    {
      numero: "02",
      titulo: "Building the head",
      temas: [
        "Volume and cranial structure",
        "Dividing the planes",
        "Frontal and lateral structure",
        "Three-dimensional construction",
      ],
    },
    {
      numero: "03",
      titulo: "Facial proportions",
      temas: [
        "Relationship between forehead, nose and chin",
        "Distance between the eyes",
        "Position of ears and mouth",
        "Variations in proportion",
      ],
    },
    {
      numero: "04",
      titulo: "Planes of the face",
      temas: [
        "Main planes of the head",
        "Forehead and cheekbones",
        "Jaw and chin",
        "Structural light and shadow",
      ],
    },
    {
      numero: "05",
      titulo: "Studying the eyes",
      temas: [
        "Structure of the eye",
        "Eyelids and eyebrows",
        "Perspective and depth",
        "Expressiveness",
      ],
    },
    {
      numero: "06",
      titulo: "Nose and mouth",
      temas: [
        "Building the nose",
        "Nasal planes and volumes",
        "Structure of the lips",
        "Relationship between nose and mouth",
      ],
    },
    {
      numero: "07",
      titulo: "Ears and jaw",
      temas: [
        "Simplified anatomy of the ear",
        "Mandibular structure",
        "Relationship with the skull",
        "Anatomical variations",
      ],
    },
    {
      numero: "08",
      titulo: "Perspective of the face",
      temas: [
        "Front view",
        "Profile view",
        "Three-quarter view",
        "Tilts and rotations",
      ],
    },
    {
      numero: "09",
      titulo: "Stylisation and application",
      temas: [
        "Simplifying shapes",
        "Variations in structure",
        "Character design",
        "Common mistakes",
      ],
    },
    {
      numero: "10",
      titulo: "Practical exercises",
      temas: [
        "Step-by-step construction",
        "Proportion studies",
        "Practising different angles",
        "Observation exercises",
      ],
    },
  ],
};

const INDICES_EN: Record<string, LibroIndiceDetallado> = {
  "rostro-proporciones": INDICE_ROSTRO_EN,
};

/** Devuelve el libro con sus textos en el idioma pedido. */
export function localizeLibro(libro: Libro, lang: Lang): Libro {
  if (lang === "es") return libro;
  const override = LIBROS_EN[libro.slug];
  if (!override) return libro;

  const alt = override.alt ?? libro.alt;
  const indice = libro.indiceDetallado
    ? (INDICES_EN[libro.slug] ?? libro.indiceDetallado)
    : undefined;

  return {
    ...libro,
    ...override,
    indiceDetallado: indice,
    galeria: libro.galeria.map((image, index) => ({
      src: image.src,
      alt:
        index === 0
          ? alt
          : `${alt} — interior preview ${index}`,
    })),
  };
}

export function localizeLibros(libros: readonly Libro[], lang: Lang): Libro[] {
  return libros.map((libro) => localizeLibro(libro, lang));
}
