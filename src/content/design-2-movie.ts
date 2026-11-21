/** Carrusel de vídeos — diseño 2. */

export const design2MovieVideos = [
  {
    videoSrc: "/media/videos/muestra.mp4",
    posterSrc: "/media/diseno2/poster-videos-exclusivos.png",
    caption: "1.er PV",
  },
  {
    videoSrc: "/media/videos/muestra.mp4",
    posterSrc: "/media/hero/collage.png",
    caption: "Modelado de formas",
  },
  {
    videoSrc: "/media/videos/muestra.mp4",
    posterSrc: "/media/libros/completo.jpg",
    caption: "Edición completa",
  },
  {
    videoSrc: "/media/videos/muestra.mp4",
    posterSrc: "/media/diseno2/banner-novedades-3.png",
    caption: "Anatomía express",
  },
  {
    videoSrc: "/media/videos/muestra.mp4",
    posterSrc: "/media/hero/panel-centro.png",
    caption: "Apunte dinámico",
  },
  {
    videoSrc: "/media/videos/muestra.mp4",
    posterSrc: "/media/libros/tema-2.jpg",
    caption: "Perspectiva",
  },
] as const;

export type Design2MovieVideo = (typeof design2MovieVideos)[number];

function modIndex(n: number, count: number): number {
  return ((n % count) + count) % count;
}

/** Acceso tipado (noUncheckedIndexedAccess). */
export function getDesign2MovieVideoAt(index: number): Design2MovieVideo {
  const count = design2MovieVideos.length;
  const at = design2MovieVideos[modIndex(index, count)];
  if (at !== undefined) {
    return at;
  }
  const first = design2MovieVideos[0];
  if (first !== undefined) {
    return first;
  }
  throw new Error("design2MovieVideos no puede estar vacío");
}