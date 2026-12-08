import { Fragment } from "react";

/**
 * Títulos con reveal por letras.
 *
 * Cada letra se anima por separado, pero las letras se agrupan por palabra
 * para que el navegador solo pueda cortar la línea entre palabras completas.
 * Si una palabra no entra en el contenedor, se achica el título lo justo.
 */

export const LETTER_WORD_CLASS = "wb3-letter-word";

export function splitTitleWords(title: string): string[] {
  return title.trim().split(/\s+/).filter(Boolean);
}

type LetterTitleProps = {
  title: string;
  letterClassName: string;
  baseDelay?: number;
  stepDelay?: number;
};

/** Render de React para un título agrupado por palabras. */
export function LetterTitle({
  title,
  letterClassName,
  baseDelay = 0.05,
  stepDelay = 0.05,
}: LetterTitleProps) {
  const words = splitTitleWords(title);

  return (
    <>
      {words.map((word, wordIndex) => {
        const startIndex = words
          .slice(0, wordIndex)
          .reduce((total, previous) => total + Array.from(previous).length + 1, 0);

        return (
          <Fragment key={`${word}-${wordIndex}`}>
            {wordIndex > 0 ? " " : null}
            <span className={LETTER_WORD_CLASS}>
              {Array.from(word).map((char, charIndex) => {
                const index = startIndex + charIndex;
                return (
                  <span
                    key={`${char}-${index}`}
                    className={letterClassName}
                    style={{
                      transitionDelay: `${(
                        baseDelay +
                        index * stepDelay
                      ).toFixed(2)}s`,
                    }}
                    aria-hidden="true"
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          </Fragment>
        );
      })}
    </>
  );
}

type LetterTitleOptions = {
  baseDelay?: number;
  stepDelay?: number;
};

/** Reemplaza el contenido de un título animado por letras agrupadas por palabra. */
export function setLetterTitle(
  element: Element | null,
  title: string,
  letterClass: string,
  { baseDelay = 0.06, stepDelay = 0.05 }: LetterTitleOptions = {},
) {
  if (!element) return;

  element.setAttribute("aria-label", title);

  const isFlex = getComputedStyle(element).display.includes("flex");
  const nodes: Node[] = [];
  let letterIndex = 0;

  splitTitleWords(title).forEach((word, wordIndex) => {
    if (wordIndex > 0) {
      if (isFlex) {
        const spacer = document.createElement("span");
        spacer.className = letterClass;
        spacer.setAttribute("aria-hidden", "true");
        spacer.textContent = "\u00a0";
        spacer.style.flexShrink = "0";
        spacer.style.transitionDelay = `${(
          baseDelay +
          letterIndex * stepDelay
        ).toFixed(2)}s`;
        nodes.push(spacer);
      } else {
        nodes.push(document.createTextNode(" "));
      }
      letterIndex += 1;
    }

    const wordElement = document.createElement("span");
    wordElement.className = LETTER_WORD_CLASS;

    for (const char of Array.from(word)) {
      const letter = document.createElement("span");
      letter.className = letterClass;
      letter.setAttribute("aria-hidden", "true");
      letter.textContent = char;
      letter.style.transitionDelay = `${(
        baseDelay +
        letterIndex * stepDelay
      ).toFixed(2)}s`;
      wordElement.appendChild(letter);
      letterIndex += 1;
    }

    nodes.push(wordElement);
  });

  element.replaceChildren(...nodes);
  fitLetterTitle(element);
}

/**
 * Si una palabra es más ancha que el contenedor, reduce el font-size del
 * título completo para que entre entera. Se recalcula siempre desde el
 * tamaño base definido en CSS.
 */
export function fitLetterTitle(element: Element | null) {
  if (!(element instanceof HTMLElement)) return;

  element.style.removeProperty("font-size");

  const available = element.clientWidth;
  if (!available) return;

  let widest = 0;
  element
    .querySelectorAll<HTMLElement>(`.${LETTER_WORD_CLASS}`)
    .forEach((word) => {
      widest = Math.max(widest, word.scrollWidth);
    });

  if (widest <= available) return;

  const base = parseFloat(getComputedStyle(element).fontSize);
  if (!Number.isFinite(base) || base <= 0) return;

  const scaled = Math.max(1, base * (available / widest) * 0.98);
  element.style.fontSize = `${scaled.toFixed(2)}px`;
}
