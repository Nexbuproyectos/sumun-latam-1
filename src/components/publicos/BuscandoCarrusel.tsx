"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import styles from "./publicos.module.css";

type Item = { titulo: string; img: string };

export function BuscandoCarrusel({ items }: { items: Item[] }) {
  const pista = useRef<HTMLUListElement>(null);
  const [actual, setActual] = useState(0);

  const ir = (i: number) => {
    const el = pista.current;
    if (!el) return;
    const n = (i + items.length) % items.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className={styles.buscando}>
      <ul
        ref={pista}
        className={styles.buscandoPista}
        onScroll={(e) => {
          const el = e.currentTarget;
          setActual(Math.round(el.scrollLeft / el.clientWidth));
        }}
      >
        {items.map((item, i) => (
          <li key={item.img} className={styles.buscandoSlide} aria-hidden={i !== actual}>
            <Image src={item.img} alt="" fill sizes="(min-width: 1200px) 1100px, 100vw" />
            <h3 className={styles.buscandoTitulo}>{item.titulo}</h3>
          </li>
        ))}
      </ul>
      <button type="button" className={`${styles.flecha} ${styles.flechaIzq}`} aria-label="Anterior" onClick={() => ir(actual - 1)}>
        ←
      </button>
      <button type="button" className={`${styles.flecha} ${styles.flechaDer}`} aria-label="Siguiente" onClick={() => ir(actual + 1)}>
        →
      </button>
      <div className={styles.puntos}>
        {items.map((item, i) => (
          <button
            key={item.img}
            type="button"
            className={i === actual ? `${styles.punto} ${styles.puntoActivo}` : styles.punto}
            aria-label={`Ir a: ${item.titulo}`}
            aria-current={i === actual}
            onClick={() => ir(i)}
          />
        ))}
      </div>
    </div>
  );
}
