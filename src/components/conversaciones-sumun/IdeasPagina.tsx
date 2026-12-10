import Link from "next/link";

import { Avatar } from "./Avatar";
import styles from "./nota.module.css";
import { notaPorSlug, type Nota } from "./notas";
import { VideoCarrusel } from "./VideoCarrusel";
import { CULTURA, CURRICULAR, episodiosLuri, filtros, ideasLuri, MENOS, TALKS } from "./videos";
import { VideoYoutube } from "./VideoYoutube";

const porEtiqueta = (etiqueta: string) => filtros.find((filtro) => filtro.label === etiqueta)?.tarjetas ?? [];

// Las dos Sumun Talks que cierran la página, con su bajada, autor, fecha y duración.
const talks = [
  {
    slug: "sumun-talks-padres-hijos-e-inteligencia-artificial-como-encontrar-el-equilibrio",
    imagen: "/images/conversaciones-sumun/novedades/talks-padres-hijos-ia.webp",
  },
  {
    slug: "sumun-talks-el-rol-del-maestro-en-la-personalizacion-del-aprendizaje-cristobal-cobo",
    imagen: "/images/conversaciones-sumun/novedades/talks-rol-del-maestro.webp",
  },
]
  .map((talk) => ({ ...talk, nota: notaPorSlug(talk.slug) }))
  .filter((talk): talk is { slug: string; imagen: string; nota: Nota } => Boolean(talk.nota));

// Réplica de sumunlatam.com/ideas-que-impulsan-la-evolucion-educativa: la página que se abre al ver el especial.
export function IdeasPagina({ nota }: { nota: Nota }) {
  const bio = nota.bios[0];

  return (
    <article>
      <header className={`${styles.hero} ${styles.heroIdeas}`}>
        <div className={styles.heroInner}>
          <h1 className="sr-only">
            {nota.titulo}: {nota.subtitulo}
          </h1>
          <div className={styles.media}>{nota.youtube ? <VideoYoutube id={nota.youtube} titulo={nota.titulo} /> : null}</div>

          <div className={styles.botones}>
            <a className={`${styles.boton} ${styles.botonNaranja}`} href="#descripcion">
              Descripción
            </a>
            <a className={`${styles.boton} ${styles.botonOscuro}`} href="#autor">
              Sobre el autor
            </a>
            <a className={`${styles.boton} ${styles.botonNaranja}`} href="#ver-episodios">
              Ver episodios
            </a>
          </div>
        </div>
      </header>

      <section id="descripcion" className={`${styles.bloque} ${styles.ideasTexto}`} aria-labelledby="descripcion-titulo">
        <h2 id="descripcion-titulo" className={styles.lecturaTitulo}>
          Descripción
        </h2>
        <div className={styles.cuerpo} dangerouslySetInnerHTML={{ __html: nota.cuerpo }} />

        {bio ? (
          <div id="autor" className={styles.ideasAutor}>
            <div className={styles.bioCabecera}>
              <Avatar nombre={bio.nombre} className={styles.avatar} />
              <h2>{bio.nombre}</h2>
            </div>
            <div className={styles.bio}>
              {bio.bio.split("\n\n").map((parrafo) => (
                <p key={parrafo}>{parrafo}</p>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <div id="ver-episodios" className={styles.franjaEpisodios}>
        <section className={styles.bloque} aria-label="Episodios de Conversaciones Sumun">
          <img
            className={styles.logoConversaciones}
            src="/images/conversaciones-sumun/logo-conversaciones.webp"
            alt="Conversaciones | Sumun"
            width={500}
            height={41.69}
            loading="lazy"
            decoding="async"
          />
          <VideoCarrusel tarjetas={episodiosLuri} />
        </section>

        <section className={styles.bloque} aria-labelledby="ideas-luri-titulo">
          <h2 id="ideas-luri-titulo" className={styles.carruselTitulo}>
            Sigue explorando las ideas de Gregorio Luri
          </h2>
          <VideoCarrusel tarjetas={ideasLuri} />
        </section>
      </div>

      {[
        { id: "explorar", titulo: "Sigue explorando nuestro contenido", tarjetas: porEtiqueta(CURRICULAR) },
        { id: "menos", titulo: MENOS, tarjetas: porEtiqueta(MENOS) },
        { id: "cultura", titulo: CULTURA, tarjetas: porEtiqueta(CULTURA) },
      ].map((carrusel) => (
        <section key={carrusel.id} className={styles.bloque} aria-labelledby={`${carrusel.id}-titulo`}>
          <h2 id={`${carrusel.id}-titulo`} className={styles.carruselTitulo}>
            {carrusel.titulo}
          </h2>
          <VideoCarrusel tarjetas={carrusel.tarjetas} />
        </section>
      ))}

      <section className={`${styles.bloque} ${styles.talks}`} aria-labelledby="talks-titulo">
        <h2 id="talks-titulo" className={styles.talksTitulo}>
          <span>SUMUN</span> Talks
        </h2>
        <p className={styles.talksBajada}>
          Reúne voces expertas de Latinoamérica para reflexionar sobre los desafíos de la educación actual y actuar sobre el
          futuro de la educación. Ideas que inspiran a transformar nuestras escuelas y liderazgos.
        </p>
        <ul className={styles.talksGrid}>
          {talks.map(({ slug, imagen, nota: talk }) => (
            <li key={slug} className={styles.talk}>
              <Link href={`/conversaciones-sumun/${slug}`} className={styles.talkLink}>
                <span className={styles.talkFoto}>
                  <img src={imagen} alt="" width={960} height={540} loading="lazy" decoding="async" />
                </span>
                <span className={styles.talkTitulo}>{talk.titulo}</span>
              </Link>
              <p className={styles.talkResumen}>{talk.resumen}</p>
              <div className={styles.autoria}>
                <span className={styles.avatares}>
                  <Avatar nombre={talk.autores[0]} className={styles.avatar} />
                </span>
                <span>
                  <strong>{talk.autores.join(" | ")}</strong>
                  <span className={styles.fecha}>
                    {" · "}
                    {TALKS}
                  </span>
                  <br />
                  <span className={styles.fecha}>
                    {talk.fecha} · {talk.duracion}
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
