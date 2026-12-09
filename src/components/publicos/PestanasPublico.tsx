"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import type { Pestana } from "./datos";
import styles from "./publicos.module.css";

/** "Sumun Track: texto" → <strong>Sumun Track:</strong> texto */
function Item({ texto }: { texto: string }) {
  const i = texto.indexOf(":");
  if (i > 0 && i < 40) {
    return (
      <>
        <strong>{texto.slice(0, i + 1)}</strong>
        {texto.slice(i + 1)}
      </>
    );
  }
  return <>{texto}</>;
}

export function PestanasPublico({ pestanas }: { pestanas: Pestana[] }) {
  const [activa, setActiva] = useState(0);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const sig = (activa + delta + pestanas.length) % pestanas.length;
    setActiva(sig);
    refs.current[sig]?.focus();
  };

  return (
    <div className={styles.pestanas}>
      <div className={styles.pestanasLista} role="tablist" onKeyDown={onKeyDown}>
        {pestanas.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${p.id}`}
            aria-selected={i === activa}
            aria-controls={`${base}-panel-${p.id}`}
            tabIndex={i === activa ? 0 : -1}
            className={i === activa ? `${styles.pestana} ${styles.pestanaActiva}` : styles.pestana}
            onClick={() => setActiva(i)}
          >
            {p.label}
          </button>
        ))}
      </div>

      {pestanas.map((p, i) => (
        <div
          key={p.id}
          role="tabpanel"
          id={`${base}-panel-${p.id}`}
          aria-labelledby={`${base}-tab-${p.id}`}
          hidden={i !== activa}
          className={p.tarjetas ? styles.panelTarjetas : styles.panel}
        >
          {p.tarjetas ? (
            <>
              <h3 className={styles.panelTituloCentrado}>{p.titulo}</h3>
              <ul className={styles.tarjetas}>
                {p.tarjetas.map((t) => (
                  <li
                    key={t.titulo}
                    className={`${styles.tarjeta} ${t.fondo === "naranja" ? styles.tarjetaNaranja : ""} ${t.fondo === "celeste" ? styles.tarjetaCeleste : ""}`}
                  >
                    {t.img && <Image className={styles.tarjetaFondo} src={t.img} alt="" fill sizes="(min-width: 1100px) 1100px, 100vw" />}
                    {t.video && (
                      <video
                        className={styles.tarjetaFondo}
                        src={t.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-hidden="true"
                      />
                    )}
                    <div className={styles.tarjetaCopy}>
                      <span className={styles.tarjetaEyebrow}>{t.eyebrow}</span>
                      <h4 className={styles.tarjetaTitulo}>{t.titulo}</h4>
                      <p className={styles.tarjetaTexto}>{t.texto}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              {p.img && (
                <div className={styles.panelImagen}>
                  <Image src={p.img.src} alt={p.img.alt} width={713} height={788} sizes="(min-width: 900px) 420px, 80vw" />
                </div>
              )}
              <div className={styles.panelCopy}>
                <h3 className={styles.panelTitulo}>{p.titulo}</h3>
                <ul className={styles.checks}>
                  {p.items?.map((item) => (
                    <li key={item}>
                      <Item texto={item} />
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
