import Link from "next/link";

import { Avatar } from "./Avatar";
import { IdeasPagina } from "./IdeasPagina";
import styles from "./nota.module.css";
import { notas, type Nota } from "./notas";
import { RECURSOS_PDF } from "./rutaFamiliarDatos";
import { RutaFamiliar } from "./RutaFamiliar";
import { VideoCarrusel } from "./VideoCarrusel";
import { filtros, type Tarjeta } from "./videos";
import { VideoYoutube } from "./VideoYoutube";

const BASE = "/conversaciones-sumun";
const esEsta = (nota: Nota) => (tarjeta: Tarjeta) => tarjeta.href !== `${BASE}/${nota.slug}`;

// Misma estructura que las notas de sumunlatam.com: video (o portada), título y autores, relacionadas,
// descripción, sobre el autor y navegación entre notas del mismo eje.
export function NotaPagina({ nota }: { nota: Nota }) {
  // El especial de Gregorio Luri tiene su propia estructura (episodios y carruseles por eje).
  if (nota.slug === "ideas-que-impulsan-la-evolucion-educativa") {
    return <IdeasPagina nota={nota} />;
  }

  const relacionadas = (filtros.find((filtro) => filtro.label === nota.etiqueta)?.tarjetas ?? []).filter(esEsta(nota));
  const explorar = (filtros.find((filtro) => filtro.label === "Ver todo")?.tarjetas ?? []).filter(esEsta(nota));

  // Anterior / siguiente dentro del mismo eje, en el orden del sitio original.
  const mismoEje = notas.filter((n) => n.etiqueta === nota.etiqueta);
  const indice = mismoEje.findIndex((n) => n.slug === nota.slug);
  const anterior = indice > 0 ? mismoEje[indice - 1] : null;
  const siguiente = indice < mismoEje.length - 1 ? mismoEje[indice + 1] : null;

  return (
    <article>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.media}>
            {nota.youtube ? (
              <VideoYoutube id={nota.youtube} titulo={nota.titulo} />
            ) : nota.portada ? (
              <img className={styles.portada} src={nota.portada} alt="" width={1140} height={939} fetchPriority="high" />
            ) : null}
          </div>

          <div className={styles.fila}>
            <p className={styles.serie}>Conversaciones | Sumun</p>
            <span className={styles.etiqueta}>{nota.etiqueta}</span>
          </div>

          <h1 className={styles.titulo}>{nota.titulo}</h1>
          {nota.subtitulo ? <p className={styles.subtitulo}>{nota.subtitulo}</p> : null}

          <div className={styles.autoria}>
            <span className={styles.avatares}>
              {nota.autores.map((autor) => (
                <Avatar key={autor} nombre={autor} className={styles.avatar} />
              ))}
            </span>
            <span>
              <span className={styles.autoriaLabel}>Autor: </span>
              <strong>{nota.autores.join(" | ")}</strong>
              {nota.fecha ? (
                <span className={styles.fecha}>
                  {" · "}
                  {nota.fecha}
                  {nota.duracion ? ` · ${nota.duracion}` : null}
                </span>
              ) : null}
            </span>
          </div>

          <div className={styles.botones}>
            <a className={`${styles.boton} ${styles.botonOscuro}`} href="#autor">
              Sobre el autor
            </a>
            {nota.rutaFamiliar ? (
              <>
                <a className={`${styles.boton} ${styles.botonNaranja}`} href="#ruta">
                  Conoce la ruta familiar para la IA
                </a>
                <a className={`${styles.boton} ${styles.botonClaro}`} href={RECURSOS_PDF} target="_blank" rel="noopener noreferrer" download>
                  Descargar recursos
                </a>
              </>
            ) : (
              <a className={`${styles.boton} ${styles.botonNaranja}`} href="#descripcion">
                Descripción
              </a>
            )}
          </div>
        </div>
      </header>

      {relacionadas.length > 0 ? (
        <section className={styles.bloque} aria-labelledby="relacionadas-titulo">
          <h2 id="relacionadas-titulo" className={styles.carruselTitulo}>
            Más de {nota.etiqueta}
          </h2>
          <VideoCarrusel tarjetas={relacionadas} />
        </section>
      ) : null}

      {nota.rutaFamiliar ? <RutaFamiliar /> : null}

      <section id="descripcion" className={`${styles.bloque} ${styles.lectura}`} aria-labelledby="descripcion-titulo">
        <h2 id="descripcion-titulo" className={styles.lecturaTitulo}>
          Descripción
        </h2>
        {/* HTML de WordPress limpiado al importarlo (solo párrafos, listas, negritas y enlaces). */}
        <div className={styles.cuerpo} dangerouslySetInnerHTML={{ __html: nota.cuerpo }} />
      </section>

      <section id="autor" className={`${styles.bloque} ${styles.lectura}`} aria-labelledby="autor-titulo">
        <h2 id="autor-titulo" className={styles.lecturaTitulo}>
          {nota.bios.length > 1 ? "Sobre los autores" : "Sobre el autor"}
        </h2>
        {nota.bios.map((bio) => (
          <div key={bio.nombre} className={styles.bio}>
            <div className={styles.bioCabecera}>
              <Avatar nombre={bio.nombre} className={styles.avatar} />
              <h3>{bio.nombre}</h3>
            </div>
            {bio.bio.split("\n\n").map((parrafo) => (
              <p key={parrafo}>{parrafo}</p>
            ))}
          </div>
        ))}
      </section>

      <nav className={`${styles.bloque} ${styles.navegacion}`} aria-label="Más notas">
        {anterior ? (
          <Link className={styles.navLink} href={`${BASE}/${anterior.slug}`}>
            <span aria-hidden="true">←</span>
            <span>
              <small>Anterior</small>
              {anterior.titulo}
            </span>
          </Link>
        ) : (
          <Link className={styles.navLink} href={BASE}>
            <span aria-hidden="true">←</span>
            <span>
              <small>Volver</small>
              Conversaciones Sumun
            </span>
          </Link>
        )}
        {siguiente ? (
          <Link className={`${styles.navLink} ${styles.navLinkSiguiente}`} href={`${BASE}/${siguiente.slug}`}>
            <span>
              <small>Siguiente</small>
              {siguiente.titulo}
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        ) : null}
      </nav>

      {explorar.length > 0 ? (
        <section className={`${styles.bloque} ${styles.explorar}`} aria-labelledby="explorar-titulo">
          <h2 id="explorar-titulo" className={styles.carruselTitulo}>
            Sigue explorando nuestro contenido
          </h2>
          <VideoCarrusel tarjetas={explorar} />
        </section>
      ) : null}
    </article>
  );
}
