"use client";

import { useState, type KeyboardEvent } from "react";

import { Negritas } from "./Negritas";
import styles from "./nota.module.css";
import { acordeon, fichas, RECURSOS_PDF } from "./rutaFamiliarDatos";

// "Ruta familiar para la IA" + "Guía práctica" con las cinco fichas en pestañas.
export function RutaFamiliar() {
  const [activa, setActiva] = useState(0);
  const ficha = fichas[activa];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }
    event.preventDefault();
    const siguiente = (activa + (event.key === "ArrowRight" ? 1 : -1) + fichas.length) % fichas.length;
    setActiva(siguiente);
    document.getElementById(`ficha-tab-${siguiente}`)?.focus();
  };

  return (
    <>
      <section id="ruta" className={`${styles.bloque} ${styles.ruta}`} aria-labelledby="ruta-titulo">
        <div className={styles.rutaTexto}>
          <h2 id="ruta-titulo" className={styles.rutaTitulo}>
            Ruta familiar para la IA: guía práctica para aprender juntos en casa y en el colegio
          </h2>
          <div className={styles.acordeon}>
            {acordeon.map((item, i) => (
              <details key={item.pregunta} className={styles.acordeonItem} open={i === 0}>
                <summary>{item.pregunta}</summary>
                {item.respuesta.map((parrafo) => (
                  <p key={parrafo}>
                    <Negritas texto={parrafo} />
                  </p>
                ))}
              </details>
            ))}
          </div>
        </div>
        <img
          className={styles.rutaFoto}
          src="/images/conversaciones-sumun/notas/ruta-familiar.webp"
          alt="Padre e hijo aprendiendo juntos frente a un computador"
          width={1035}
          height={893}
          loading="lazy"
          decoding="async"
        />
      </section>

      <div className={`${styles.bloque} ${styles.rutaVideo}`}>
        <video src="/videos/conversaciones/ruta-familiar.mp4" autoPlay muted loop playsInline preload="none" aria-hidden="true" />
      </div>

      <section className={styles.bloque} aria-labelledby="guia-titulo">
        <h2 id="guia-titulo" className={styles.guiaTitulo}>
          Guía práctica para familias y educación digital
        </h2>
        <p className={styles.guiaBajada}>
          Cinco fichas breves para dialogar, acordar y acompañar el uso de la IA en el aprendizaje de niñas, niños y adolescentes.
        </p>

        <div className={styles.fichasTabs} role="tablist" aria-label="Fichas" onKeyDown={onKeyDown}>
          {fichas.map((f, i) => (
            <button
              key={f.numero}
              id={`ficha-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === activa}
              aria-controls="ficha-panel"
              tabIndex={i === activa ? 0 : -1}
              className={i === activa ? `${styles.fichaTab} ${styles.fichaTabActiva}` : styles.fichaTab}
              onClick={() => setActiva(i)}
            >
              Ficha {f.numero}
            </button>
          ))}
        </div>

        <div key={ficha.numero} id="ficha-panel" role="tabpanel" aria-labelledby={`ficha-tab-${activa}`} className={styles.ficha}>
          <h3 className={styles.fichaTitulo}>
            Ficha {ficha.numero} {ficha.titulo}
          </h3>
          <p className={styles.fichaTema}>{ficha.tema}</p>

          <div className={styles.fichaGrid}>
            <div className={styles.fichaCaja}>
              <h4>Ejemplo práctico</h4>
              <ol className={styles.fichaPasos}>
                {ficha.ejemplo.map((paso) => (
                  <li key={paso}>
                    <Negritas texto={paso} />
                  </li>
                ))}
              </ol>
            </div>
            <div className={styles.fichaColumna}>
              <div className={styles.fichaCaja}>
                <h4>Preguntas para orientar la conversación</h4>
                <ul className={styles.fichaPreguntas}>
                  {ficha.preguntas.map((pregunta) => (
                    <li key={pregunta}>{pregunta}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.fichaCaja}>
                <h4>Dos consejos prácticos</h4>
                <ul className={styles.fichaConsejos}>
                  {ficha.consejos.map((consejo) => (
                    <li key={consejo}>
                      <Negritas texto={consejo} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <a id="descarga" className={styles.descarga} href={RECURSOS_PDF} target="_blank" rel="noopener noreferrer" download>
            Descubre y descarga nuestros recursos recomendados
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
    </>
  );
}
