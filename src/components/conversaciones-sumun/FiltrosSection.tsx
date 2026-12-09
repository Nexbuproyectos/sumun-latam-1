"use client";

import { useState } from "react";

import { VideoCarrusel } from "./VideoCarrusel";
import styles from "./videoCarrusel.module.css";
import { filtros } from "./videos";

// "Novedades | Conversaciones Sumun" de sumunlatam.com: filtros por eje y un carrusel por filtro.
export function FiltrosSection() {
  const [activo, setActivo] = useState(filtros[0].label);
  const filtro = filtros.find((f) => f.label === activo) ?? filtros[0];

  return (
    <section className={styles.section} aria-labelledby="filtros-title">
      <div className={styles.content}>
        <h2 id="filtros-title" className={styles.title}>
          Novedades | Conversaciones Sumun
        </h2>

        <ul className={styles.filtros} aria-label="Filtrar por eje">
          {filtros.map((f) => (
            <li key={f.label}>
              <button
                type="button"
                className={f.label === activo ? `${styles.filtro} ${styles.filtroActivo}` : styles.filtro}
                aria-pressed={f.label === activo}
                onClick={() => setActivo(f.label)}
              >
                {f.label}
              </button>
            </li>
          ))}
        </ul>

        {/* key: al cambiar de filtro el carrusel vuelve al principio. */}
        <VideoCarrusel key={filtro.label} tarjetas={filtro.tarjetas} className={styles.carruselNuevo} />
      </div>
    </section>
  );
}
