"use client";

import { useEffect, useState } from "react";

import styles from "./destacadas.module.css";
import type { Nota } from "./tipos";

const DURACION = 7000;

// Slider de notas destacadas (arriba de Prensa y Noticias): foto a todo el ancho con el texto sobre un degradé.
export function Destacadas({ notas, titulo }: { notas: Nota[]; titulo: string }) {
  const [activa, setActiva] = useState(0);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    if (pausado || notas.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setTimeout(() => setActiva((a) => (a + 1) % notas.length), DURACION);
    return () => window.clearTimeout(id);
  }, [activa, pausado, notas.length]);

  return (
    <section
      className={styles.section}
      aria-roledescription="carrusel"
      aria-label={titulo}
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      <h1 className="sr-only">{titulo}</h1>
      <div className={styles.marco}>
        {notas.map((nota, i) => {
          const visible = i === activa;
          return (
            <article
              key={nota.title}
              className={visible ? `${styles.slide} ${styles.slideActiva}` : styles.slide}
              aria-hidden={!visible}
              inert={!visible}
            >
              {nota.image ? (
                <picture>
                  {nota.imageMovil ? <source media="(max-width: 700px)" srcSet={nota.imageMovil} /> : null}
                  <img
                    className={styles.foto}
                    src={nota.image}
                    alt=""
                    loading={i === 0 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : undefined}
                    decoding="async"
                  />
                </picture>
              ) : null}
              <div className={styles.texto}>
                {nota.etiqueta ? <span className={styles.etiqueta}>{nota.etiqueta}</span> : null}
                <h2 className={styles.titulo}>{nota.title}</h2>
                <div className={styles.pie}>
                  {nota.excerpt ? <p className={styles.bajada}>{nota.excerpt}</p> : null}
                  {nota.href ? (
                    <a className={styles.leer} href={nota.href} target="_blank" rel="noopener noreferrer">
                      Leer noticia completa
                      <span aria-hidden="true">→</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}

        {notas.length > 1 ? (
          <div className={styles.puntos}>
            {notas.map((nota, i) => (
              <button
                key={nota.title}
                type="button"
                className={i === activa ? `${styles.punto} ${styles.puntoActivo}` : styles.punto}
                aria-label={`Ver destacada ${i + 1} de ${notas.length}`}
                aria-current={i === activa}
                onClick={() => setActiva(i)}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
