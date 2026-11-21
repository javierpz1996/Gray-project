import Image from "next/image";
import "./introduccion-section.css";

/** Sección de Libros: texto sobre el autor + portada del libro, 50/50. */
export function IntroduccionSection() {
  return (
    <div className="introduccion-section">
      <div className="introduccion-section__media">
        <Image
          src="/media/diseno2/intro-principal.png"
          alt=""
          width={2400}
          height={1323}
          unoptimized
          sizes="(max-width: 800px) 90vw, 45vw"
          className="introduccion-section__img"
        />
      </div>

      <div className="introduccion-section__text">
        <p className="introduccion-section__claim">
          <span className="introduccion-section__claim-menu">
            Más de 10 años dedicados al arte
          </span>{" "}
          <span className="introduccion-section__claim-menu introduccion-section__claim-menu--pink">
            Compartiendo contenido
          </span>
        </p>
        <p className="introduccion-section__body">
          A lo largo de su trayectoria, logró reunir una comunidad de más de{" "}
          <mark className="introduccion-section__mark">
            200.000 seguidores en TikTok e Instagram
          </mark>{" "}
          y acompañar a más de{" "}
          <mark className="introduccion-section__mark">
            120 alumnos en clases particulares
          </mark>
          , compartiendo técnicas, conocimientos y experiencias.
        </p>
        <p className="introduccion-section__body">
          Hoy lleva todo ese recorrido a sus{" "}
          <mark className="introduccion-section__mark">
            propios libros de dibujo
          </mark>
          , para inspirar a nuevas generaciones de artistas.
        </p>
      </div>
    </div>
  );
}
