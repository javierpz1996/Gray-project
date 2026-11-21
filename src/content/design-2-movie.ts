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