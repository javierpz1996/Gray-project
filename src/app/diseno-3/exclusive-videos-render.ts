import type { ExclusiveVideoPublic } from "@/content/exclusive-videos";

/** Actualiza el botón de play con el modal del vídeo visible. */
export function syncExclusiveVideoPlay(
  carousel: HTMLElement,
  modal: string | undefined,
): void {
  const play = carousel.querySelector<HTMLElement>(".wb3-vc__play");
  if (!play) return;
  if (modal) {
    play.dataset.modal = modal;
    play.style.display = "";
    play.removeAttribute("aria-hidden");
  } else {
    delete play.dataset.modal;
    play.style.display = "none";
  }
}

/**
 * Sustituye los pósters estáticos de VIDEOS EXCLUSIVOS por los del panel y
 * guarda los modales de cada vídeo para que las flechas cambien ambos.
 */
export function renderExclusiveVideos(
  carousel: HTMLElement,
  items: readonly ExclusiveVideoPublic[],
): void {
  if (items.length === 0) return;

  const posters = items.map((item) => item.posterUrl);
  const modals = items.map((item) => item.modal);
  const total = items.length;

  carousel.dataset.posters = JSON.stringify(posters);
  carousel.dataset.modals = JSON.stringify(modals);
  carousel.dataset.index = "0";

  const at = (offset: number) =>
    posters[((offset % total) + total) % total] ?? "";
  const setImage = (selector: string, src: string) => {
    const image = carousel.querySelector<HTMLImageElement>(selector);
    if (image) image.src = src;
  };

  setImage("[data-vc-img]", at(0));
  setImage("[data-vc-prev-img]", at(-1));
  setImage("[data-vc-next-img]", at(1));
  setImage("[data-vc-prev2-img]", at(-2));
  setImage("[data-vc-next2-img]", at(2));

  syncExclusiveVideoPlay(carousel, modals[0]);
}
