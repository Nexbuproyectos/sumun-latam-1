"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import styles from "./videoCarrusel.module.css";
import type { Tarjeta } from "./videos";

type Props = {
  tarjetas: Tarjeta[];
  className?: string;
};

// Carrusel de tarjetas con flechas: los videos de YouTube se abren en un modal y las notas en su página.
export function VideoCarrusel({ tarjetas, className }: Props) {
  const pista = useRef<HTMLUListElement>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const [abierto, setAbierto] = useState<Tarjeta | null>(null);
  const [bordes, setBordes] = useState({ inicio: true, fin: false });

  // Las flechas se apagan en los extremos del carrusel.
  const medir = () => {
    const el = pista.current;
    if (!el) {
      return;
    }
    setBordes({
      inicio: el.scrollLeft <= 4,
      fin: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);

  const mover = (direccion: 1 | -1) => {
    const el = pista.current;
    const tarjeta = el?.querySelector("li");
    if (!el || !tarjeta) {
      return;
    }
    const paso = tarjeta.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollBy({ left: direccion * paso, behavior: "smooth" });
  };

  const abrir = (tarjeta: Tarjeta) => {
    setAbierto(tarjeta);
    dialogo.current?.showModal();
  };

  const cerrar = () => {
    dialogo.current?.close();
  };

  return (
    <div className={className ? `${styles.carrusel} ${className}` : styles.carrusel}>
      <button
        type="button"
        className={`${styles.flecha} ${styles.flechaPrev}`}
        aria-label="Anteriores"
        disabled={bordes.inicio}
        onClick={() => mover(-1)}
      >
        <span aria-hidden="true">‹</span>
      </button>

      <ul ref={pista} className={bordes.fin ? styles.pista : `${styles.pista} ${styles.pistaConMas}`} onScroll={medir}>
        {tarjetas.map((tarjeta) => {
          const contenido = (
            <>
              <img src={tarjeta.image} alt="" width={960} height={540} loading="lazy" decoding="async" />
              {tarjeta.proximamente ? (
                <span className={styles.pildora}>Próximamente</span>
              ) : tarjeta.episodio ? (
                <span className={styles.pildora}>Episodio completo</span>
              ) : null}
              {tarjeta.proximamente ? null : (
                <span className={tarjeta.youtube ? styles.play : `${styles.play} ${styles.playVidrio}`} aria-hidden="true" />
              )}
            </>
          );
          return (
            <li key={tarjeta.id} className={styles.card}>
              {tarjeta.proximamente ? (
                <div className={styles.miniatura}>{contenido}</div>
              ) : tarjeta.youtube ? (
                <button
                  type="button"
                  className={styles.miniatura}
                  aria-label={`Ver video: ${tarjeta.title}`}
                  onClick={() => abrir(tarjeta)}
                >
                  {contenido}
                </button>
              ) : (
                <Link className={styles.miniatura} href={tarjeta.href ?? "/conversaciones-sumun"} aria-label={`Ver: ${tarjeta.title}`}>
                  {contenido}
                </Link>
              )}
              {tarjeta.episodio ? <p className={styles.episodio}>{tarjeta.episodio}</p> : null}
              <h3 className={styles.cardTitle}>{tarjeta.title}</h3>
              <p className={styles.meta}>
                <span className={styles.autor}>{tarjeta.autor}</span>
                <span aria-hidden="true"> · </span>
                {tarjeta.etiqueta}
              </p>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        className={`${styles.flecha} ${styles.flechaNext}`}
        aria-label="Siguientes"
        disabled={bordes.fin}
        onClick={() => mover(1)}
      >
        <span aria-hidden="true">›</span>
      </button>

      {/* Modal con el video; el iframe se monta solo mientras está abierto, así se corta el audio al cerrar. */}
      <dialog
        ref={dialogo}
        className={styles.modal}
        aria-label={abierto?.title ?? "Video"}
        onClose={() => setAbierto(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            cerrar();
          }
        }}
      >
        <div className={styles.modalCuerpo}>
          <button type="button" className={styles.cerrar} aria-label="Cerrar video" onClick={cerrar}>
            ×
          </button>
          {abierto?.youtube ? (
            <iframe
              className={styles.iframe}
              src={`https://www.youtube-nocookie.com/embed/${abierto.youtube}?autoplay=1&rel=0`}
              title={abierto.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : null}
        </div>
      </dialog>
    </div>
  );
}
