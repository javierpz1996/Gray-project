"use client";

import Image from "next/image";
import "./cover-2-kv-thumbs.css";

type Cover2KvThumbsProps = {
  items: string[];
  active: number;
  onSelect: (index: number) => void;
};

/** Columna de miniaturas del KV — copia de fatesf-anime.com, al medio-derecha. */
export function Cover2KvThumbs({ items, active, onSelect }: Cover2KvThumbsProps) {
  return (
    <div className="cover-2-hero__kv-thumbs" role="group" aria-label="Elegir imagen de portada">
      {items.map((src, index) => (
        <button
          key={src}
          type="button"
          className={
            index === active
              ? "cover-2-hero__kv-thumb is-active"
              : "cover-2-hero__kv-thumb"
          }
          style={{ animationDelay: `${0.35 + index * 0.08}s` }}
          aria-label={`Ver imagen ${index + 1}`}
          aria-pressed={index === active}
          onClick={() => onSelect(index)}
        >
          <Image src={src} alt="" fill unoptimized sizes="64px" />
        </button>
      ))}
    </div>
  );
}
