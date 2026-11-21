import Image from "next/image";
import Link from "next/link";
import { design2News, type Design2NewsItem } from "@/content/design-2-news";
import "./design-2-news-section.css";

function NewsCard({ item }: { item: Design2NewsItem }) {
  return (
    <article className="d2-news-card">
      <Link className="d2-news-card__link" href={item.href}>
        <time className="d2-news-card__date">{item.date}</time>
        <span className="d2-news-card__title">{item.title}</span>
      </Link>
    </article>
  );
}

type Design2NewsSectionProps = {
  id?: string;
  title?: string;
  items?: readonly Design2NewsItem[];
};

/** Bloque de noticias: copia del NEWS de giant-ojosama-anime.com. */
export function Design2NewsSection({
  id = "noticias",
  title = "NOVEDADES",
  items = design2News,
}: Design2NewsSectionProps = {}) {
  const cards = items.slice(0, 3);

  return (
    <section className="d2-news" id={id} aria-labelledby={`${id}-title`}>
      <div className="d2-news__bg" aria-hidden>
        <Image
          className="d2-news__letter d2-news__letter--n"
          src="/media/diseno2/noticias/letra-n.png"
          alt=""
          width={335}
          height={366}
          sizes="(max-width: 900px) 20vw, 11rem"
        />
        <Image
          className="d2-news__letter d2-news__letter--e"
          src="/media/diseno2/noticias/letra-e.png"
          alt=""
          width={336}
          height={366}
          sizes="(max-width: 900px) 20vw, 11rem"
        />
        <Image
          className="d2-news__letter d2-news__letter--w"
          src="/media/diseno2/noticias/letra-w.png"
          alt=""
          width={406}
          height={366}
          sizes="(max-width: 900px) 24vw, 13rem"
        />
        <Image
          className="d2-news__letter d2-news__letter--s"
          src="/media/diseno2/noticias/letra-s.png"
          alt=""
          width={336}
          height={366}
          sizes="(max-width: 900px) 20vw, 11rem"
        />
      </div>

      <h2 className="d2-news__title" id={`${id}-title`}>
        {title}
      </h2>

      <div className="d2-news__list">
        {cards.map((item) => (
          <NewsCard key={`${item.date}-${item.title}`} item={item} />
        ))}
      </div>

      <div className="d2-news__more-wrap">
        <Link className="d2-news__more" href="/#portafolio" aria-label="Ver más novedades">
          <span className="d2-news__more-normal">
            <Image src="/media/diseno2/noticias/ver-mas.png" alt="" width={330} height={126} sizes="12rem" />
          </span>
          <span className="d2-news__more-arrow">
            <Image
              src="/media/diseno2/noticias/flecha-ver-mas.png"
              alt=""
              width={137}
              height={125}
              sizes="5rem"
            />
          </span>
        </Link>
      </div>
    </section>
  );
}
