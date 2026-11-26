"use client";

import Image from "next/image";
import Link from "next/link";
import type { Pieza } from "@/content/piezas";
import { localizePieza } from "@/content/piezas-i18n";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";

export function PiezaView({
  pieza,
  anterior,
  siguiente,
}: {
  pieza: Pieza;
  anterior?: Pieza;
  siguiente?: Pieza;
}) {
  const { lang, t } = useLang();
  const p = localizePieza(pieza, lang);
  const prev = anterior ? localizePieza(anterior, lang) : undefined;
  const next = siguiente ? localizePieza(siguiente, lang) : undefined;

  return (
    <article className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-site px-6">
        <Link
          href="/#portafolio"
          className="text-small text-fg-muted underline-offset-4 transition-colors duration-150 ease-out hover:text-primary hover:underline"
        >
          ← {t("Volver al portafolio")}
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="col-span-12 md:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-border bg-surface shadow-card">
              <Image
                src={p.imagen}
                alt={p.alt}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>

          <div className="col-span-12 md:col-span-5">
            <p className="eyebrow">{t("Ficha")}</p>

            <h1 className="mt-4 font-display text-h1 font-bold leading-heading tracking-title text-fg">
              {p.titulo}
            </h1>

            <dl className="mt-8 border-t border-border">
              <Fila label={t("Año")} valor={String(p.anio)} />
              <Fila label={t("Técnica")} valor={p.tecnica} />
              <Fila label={t("Dimensiones")} valor={p.dimensiones} />
            </dl>

            {p.descripcion ? (
              <p className="mt-8 max-w-prose text-body leading-body text-fg-muted">
                {p.descripcion}
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap gap-3">
              {prev ? (
                <Button variant="outline" asChild>
                  <Link href={`/portafolio/${prev.slug}`}>
                    ← {t("Anterior")}
                  </Link>
                </Button>
              ) : null}
              {next ? (
                <Button variant="outline" asChild>
                  <Link href={`/portafolio/${next.slug}`}>
                    {t("Siguiente")} →
                  </Link>
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function Fila({ label, valor }: { label: string; valor: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-border py-3">
      <dt className="text-small text-fg-subtle">{label}</dt>
      <dd className="text-right text-small text-fg">{valor}</dd>
    </div>
  );
}
