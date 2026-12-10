"use client";

import { useState } from "react";

import { BuscadorNotas, filtrarNotas } from "./BuscadorNotas";
import styles from "./notas.module.css";
import type { Nota } from "./tipos";

// "Novedades y Tendencias" de sumunlatam.com/noticias: filtros y grilla de notas.
export function NoticiasGrid({ notas, destacadas = [] }: { notas: Nota[]; destacadas?: Nota[] }) {
  const categorias = ["Ver todo", ...Array.from(new Set(notas.map((n) => n.categoria).filter(Boolean) as string[]))];
  const [activa, setActiva] = useState("Ver todo");
  const [busqueda, setBusqueda] = useState("");
  // El buscador se combina con el filtro de categoría.
  const visibles = filtrarNotas(
    activa === "Ver todo" ? notas : notas.filter((n) => n.categoria === activa),
    busqueda,
    activa === "Ver todo" ? destacadas : [],
  );

  return (
    <section className={styles.section} aria-labelledby="tendencias-title">
      <div className={styles.cabecera}>
        <h2 id="tendencias-title" className={styles.seccionTitulo}>
          Novedades y Tendencias
        </h2>
        <p className={styles.seccionBajada}>
          Descubre lo último: noticias, lanzamientos, ideas y contenidos pensados para mantenerte siempre al día.
        </p>
      </div>

      <BuscadorNotas valor={busqueda} onCambio={setBusqueda} etiqueta="Buscar noticias" resultados={visibles.length} />

      <div className={styles.filtros} role="group" aria-label="Filtrar noticias">
        {categorias.map((categoria) => (
          <button
            key={categoria}
            type="button"
            className={categoria === activa ? `${styles.filtro} ${styles.filtroActivo}` : styles.filtro}
            aria-pressed={categoria === activa}
            onClick={() => setActiva(categoria)}
          >
            {categoria}
          </button>
        ))}
      </div>

      {visibles.length === 0 ? (
        <p className={styles.vacio}>No encontramos noticias con esa búsqueda. Prueba con otras palabras.</p>
      ) : null}

      <ul key={activa} className={`${styles.grid} ${styles.gridNueva}`}>
        {visibles.map((nota) => (
          <li key={nota.title} className={`${styles.card} ${styles.cardNoticia}`}>
            {nota.image ? (
              <a className={`${styles.foto} ${styles.fotoAlta}`} href={nota.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                <img src={nota.image} alt="" loading="lazy" decoding="async" />
              </a>
            ) : null}
            <div className={styles.cuerpo}>
              <h3 className={`${styles.titulo} ${styles.tituloNoticia}`}>
                <a href={nota.href} target="_blank" rel="noopener noreferrer">
                  {nota.title}
                </a>
              </h3>
              {nota.excerpt ? <p className={`${styles.bajada} ${styles.bajadaNoticia}`}>{nota.excerpt}</p> : null}
              {nota.href ? (
                <a className={styles.leer} href={nota.href} target="_blank" rel="noopener noreferrer">
                  Leer noticia completa
                  <span aria-hidden="true">→</span>
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
