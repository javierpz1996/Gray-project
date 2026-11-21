"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./design-2-scroll-reveal.css";

gsap.registerPlugin(ScrollTrigger);

type RevealVariant =
  | "up"
  | "tilt"
  | "clip"
  | "wipe"
  | "pop"
  | "fade"
  | "stagger"
  | "tilted"
  | "media";

type RevealDirection = "down" | "up";

type RevealTween = {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
};

const EASE = "expo.out";

function playTilted(el: HTMLElement, delay: number, direction: RevealDirection) {
  const sign = direction === "up" ? -1 : 1;
  const tilt = readNumber(el.dataset.d2Tilt, -3);

  gsap.killTweensOf(el);
  gsap
    .timeline({ delay })
    .fromTo(
      el,
      { opacity: 0, y: 40 * sign, rotation: 0, scale: 0.94 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.85,
        ease: "expo.out",
      },
    )
    .to(
      el,
      {
        rotation: tilt,
        duration: 1.05,
        ease: "elastic.out(1, 0.55)",
      },
      "-=0.42",
    );
}

/**
 * Bajando, el elemento entra desde abajo; subiendo, entra desde arriba.
 * Así la animación tiene sentido en ambos sentidos del scroll.
 */
function variantTween(
  variant: RevealVariant,
  direction: RevealDirection,
): RevealTween {
  const sign = direction === "up" ? -1 : 1;

  switch (variant) {
    case "tilt":
      return {
        from: {
          opacity: 0,
          y: 74 * sign,
          rotation: 2.4 * sign,
          scale: 0.972,
          transformOrigin: direction === "up" ? "50% 0%" : "50% 100%",
        },
        to: {
          opacity: 1,
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 1.05,
          ease: "power4.out",
        },
      };
    case "clip":
      return {
        from: {
          opacity: 0,
          clipPath:
            direction === "up"
              ? "inset(100% 0% 0% 0%)"
              : "inset(0% 0% 100% 0%)",
          scale: 1.045,
        },
        to: {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 1.15,
          ease: "power3.inOut",
        },
      };
    case "wipe":
      return {
        from: {
          opacity: 0,
          clipPath:
            direction === "up"
              ? "inset(0% 0% 0% 100%)"
              : "inset(0% 100% 0% 0%)",
        },
        to: {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          ease: "power3.inOut",
        },
      };
    case "pop":
      return {
        from: { opacity: 0, scale: 0.9 },
        to: { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" },
      };
    case "fade":
      return {
        from: { opacity: 0 },
        to: { opacity: 1, duration: 0.9, ease: "power2.out" },
      };
    case "up":
    default:
      return {
        from: { opacity: 0, y: 56 * sign },
        to: { opacity: 1, y: 0, duration: 0.95, ease: EASE },
      };
  }
}

function readNumber(value: string | undefined, fallback = 0): number {
  const parsed = Number.parseFloat(value ?? "");
  return Number.isFinite(parsed) ? parsed : fallback;
}

function clearTweenProps(el: HTMLElement, variant: RevealVariant) {
  const wantsClip = variant === "clip" || variant === "wipe";
  gsap.set(el, {
    clearProps: wantsClip ? "transform,clipPath" : "transform",
  });
}

function revealStagger(
  el: HTMLElement,
  delay: number,
  direction: RevealDirection,
) {
  const explicit = el.querySelectorAll<HTMLElement>("[data-d2-item]");
  const items =
    explicit.length > 0 ? Array.from(explicit) : Array.from(el.children);

  if (items.length === 0) {
    gsap.set(el, { opacity: 1 });
    return;
  }

  const sign = direction === "up" ? -1 : 1;
  const stagger = readNumber(el.dataset.d2Stagger, 0.09);

  gsap.killTweensOf(items);
  gsap.fromTo(
    items,
    {
      opacity: 0,
      y: 44 * sign,
      rotation: 1.4 * sign,
      transformOrigin: direction === "up" ? "50% 0%" : "50% 100%",
    },
    {
      opacity: 1,
      y: 0,
      rotation: 0,
      duration: 1,
      ease: EASE,
      stagger,
      delay,
      onComplete: () => gsap.set(items, { clearProps: "transform" }),
    },
  );
}

function playReveal(el: HTMLElement, direction: RevealDirection) {
  const variant = (el.dataset.d2Reveal ?? "up") as RevealVariant;
  const delay = readNumber(el.dataset.d2Delay, 0);

  if (variant === "stagger") {
    revealStagger(el, delay, direction);
    return;
  }

  if (variant === "tilted") {
    playTilted(el, delay, direction);
    return;
  }

  if (variant === "media") {
    const img = el.querySelector<HTMLElement>("img");
    if (!img) return;
    gsap.killTweensOf(img);
    gsap.fromTo(
      img,
      { opacity: 0, scale: 1.16, transformOrigin: "50% 100%" },
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: EASE,
        delay,
        onComplete: () => gsap.set(img, { clearProps: "transform" }),
      },
    );
    return;
  }

  const tween = variantTween(variant, direction);

  gsap.killTweensOf(el);
  gsap.fromTo(el, tween.from, {
    ...tween.to,
    delay,
    onComplete: () => clearTweenProps(el, variant),
  });
}

function bindReveal(el: HTMLElement) {
  const inFooter = Boolean(el.closest("[data-d2-footer]"));

  ScrollTrigger.create({
    trigger: el,
    // El footer es el último bloque: sus elementos nunca cruzan el 88%.
    start: inFooter ? "top bottom" : "top 88%",
    onEnter: () => playReveal(el, "down"),
    onEnterBack: () => playReveal(el, "up"),
  });
}

/** El barrido amarillo del título de Libros arranca cada vez que entra. */
function bindTitleWipe(el: HTMLElement) {
  const wipe = el.querySelector<HTMLElement>(".story-section__title-wipe");
  if (!wipe) return;

  const play = () => {
    gsap.killTweensOf(wipe);
    gsap.set(wipe, { scaleX: 1, transformOrigin: "100% 50%" });
    gsap.to(wipe, {
      scaleX: 0,
      duration: 0.72,
      ease: "power3.inOut",
      delay: 0.06,
    });
  };

  ScrollTrigger.create({
    trigger: el,
    start: "top 82%",
    onEnter: play,
    onEnterBack: play,
  });
}

/**
 * Animaciones de entrada al hacer scroll en Diseño 2.
 * Se reproducen al bajar y también al volver a subir, desde el lado
 * opuesto del viewport. Se apoya en GSAP + ScrollTrigger/Lenis.
 */
export function Design2ScrollReveal({ rootSelector = ".d2-reveal" }: { rootSelector?: string }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(rootSelector);
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let ctx: gsap.Context | undefined;

    const footerRoot = document.querySelector<HTMLElement>("[data-d2-footer]");
    const scopes = footerRoot ? [root, footerRoot] : [root];

    try {
      ctx = gsap.context(() => {
        scopes.forEach((scope) => {
          scope
            .querySelectorAll<HTMLElement>("[data-d2-reveal]")
            .forEach((el) => {
              bindReveal(el);
              if (el.classList.contains("story-section__heading-copy")) {
                bindTitleWipe(el);
              }
            });
        });
      }, root);
    } catch (error) {
      root.classList.add("d2-reveal--static");
      footerRoot?.classList.add("d2-reveal--static");
      console.error("Design2ScrollReveal:", error);
      return;
    }

    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    const onLoad = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") {
      requestAnimationFrame(onLoad);
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    // Las imágenes lazy cambian la altura: recalculamos en dos pasadas.
    const first = window.setTimeout(() => ScrollTrigger.refresh(), 450);
    const second = window.setTimeout(() => ScrollTrigger.refresh(), 1500);

    const onReducedChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        ctx?.revert();
        root.classList.add("d2-reveal--static");
        footerRoot?.classList.add("d2-reveal--static");
      }
    };
    reduced.addEventListener("change", onReducedChange);

    return () => {
      window.clearTimeout(first);
      window.clearTimeout(second);
      window.removeEventListener("load", onLoad);
      reduced.removeEventListener("change", onReducedChange);
      ctx?.revert();
    };
  }, [rootSelector]);

  return null;
}
