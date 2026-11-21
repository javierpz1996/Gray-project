import "./design-2-scroll-text-frame.css";

type ScrollDir = "ltr" | "rtl";

type Edge = "top";

const DEFAULT_PHRASES = [
  "GRAYBY",
  "GRAYBYART",
  "FUNDAMENTOS DEL DIBUJO",
  "LIBROS",
  "TUTORIALES",
  "APRENDÉ A TU PROPIO RITMO",
] as const;

function ScrollTextEdge({
  edge,
  dir,
  phrases,
}: {
  edge: Edge;
  dir: ScrollDir;
  phrases: readonly string[];
}) {
  const loop = [...phrases, ...phrases];

  return (
    <div className={`d2-text-frame__line d2-text-frame__line--${edge}`}>
      <div className="d2-text-frame__slide" data-dir={dir}>
        <div className="d2-text-frame__slide-in">
          {loop.map((text, index) => (
            <span
              key={`${edge}-${index}`}
              className="d2-text-frame__phrase"
              aria-hidden={index >= phrases.length ? true : undefined}
            >
              {text}
              <span className="d2-text-frame__dot" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Banda superior: texto en bucle (referencia contFrame / contSlideText). */
export function Design2ScrollTextFrame({
  phrases = DEFAULT_PHRASES,
}: {
  phrases?: readonly string[];
}) {
  return (
    <div className="d2-text-frame" aria-hidden>
      <ScrollTextEdge edge="top" dir="rtl" phrases={phrases} />
    </div>
  );
}