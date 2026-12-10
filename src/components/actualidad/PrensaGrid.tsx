"use client";

import { useState } from "react";

import { BuscadorNotas, filtrarNotas } from "./BuscadorNotas";
import styles from "./notas.module.css";
import type { Nota } from "./tipos";

// Grilla de notas de prensa: foto, píldoras "Prensa escrita" / "Prensa", título y bajada.
export function PrensaGrid({ notas, destacadas = [] }: { notas: Nota[]; destacadas?: Nota[] }) {
  const [busqueda, setBusqueda] = useState("");
  const visibles = filtrarNotas(notas, busqueda, destacadas);

  return (
    <section className={styles.section} aria-label="Sumun en los medios">
      <BuscadorNotas valor={busqueda} onCambio={setBusqueda} etiqueta="Buscar en prensa" resultados={visibles.length} />

      {visibles.length === 0 ? (
        <p className={styles.vacio}>No encontramos notas de prensa con esa búsqueda. Prueba con otras palabras.</p>
      ) : null}

      <ul className={styles.grid}>
        {visibles.map((nota) => {
          const Enlace = nota.href ? "a" : "span";
          const props = nota.href ? { href: nota.href, target: "_blank", rel: "noopener noreferrer" } : {};
          return (
            <li key={nota.title} className={styles.card}>
              {nota.image ? (
                <Enlace className={styles.foto} {...props} tabIndex={-1} aria-hidden="true">
                  <img src={nota.image} alt="" loading="lazy" decoding="async" />
                </Enlace>
              ) : null}
              {nota.etiquetas ? (
                <div className={styles.etiquetas}>
                  {nota.etiquetas.map((etiqueta, i) => (
                    <span key={etiqueta} className={i === 0 ? styles.etiquetaNaranja : styles.etiquetaCeleste}>
                      {etiqueta}
                    </span>
                  ))}
                </div>
              ) : null}
              <h2 className={styles.titulo}>
                <Enlace {...props}>{nota.title}</Enlace>
              </h2>
              {nota.excerpt ? <p className={styles.bajada}>{nota.excerpt}</p> : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
