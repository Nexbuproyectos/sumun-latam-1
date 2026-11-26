"use client";

import Image from "next/image";
import { useState } from "react";

import styles from "./recursos.module.css";

type Recurso = { autor: string; titulo: string; imagen: string; archivo: string };

// Presentaciones del congreso (sumunlatam.com/gracias-congreso-hackeando-la-ciudad).
// Los PDF siguen alojados en el WordPress actual: hay que migrarlos antes de darlo de baja.
// Los nombres van codificados con los acentos descompuestos (NFD), como están guardados en ese servidor.
const PDF = "https://sumunlatam.com/wp-content/uploads/2026/10";

const recursos: Recurso[] = [
  {
    autor: "Gregorio Luri y Ernesto Núñez",
    titulo: "La escuela, entre lo bueno y lo nuevo",
    imagen: "/images/congreso/recurso-escuela.webp",
    archivo: `${PDF}/La-escuela-entre-lo-bueno-y-lo-nuevo.pdf`,
  },
  {
    autor: "Juan Carlos Arias, Sandra Prieto y Ronald García",
    titulo: "Diagnóstico Madurez Escolar en el uso de la IA",
    imagen: "/images/congreso/recurso-diagnostico.webp",
    archivo: `${PDF}/Diagno%CC%81stico-Madurez-Escolar-en-el-uso-de-la-IA.pdf`,
  },
  {
    autor: "Nuno Crato",
    titulo: "Educar para el Futuro: las decisiones curriculares que transforman países",
    imagen: "/images/congreso/recurso-educar-futuro.webp",
    archivo: `${PDF}/Educar-para-el-Futuro-las-decisiones-curriculares-que-transforman-pai%CC%81ses.pdf`,
  },
  {
    autor: "Sumun",
    titulo: "Diversidad, género y evidencia para educar",
    imagen: "/images/congreso/recurso-2.jpg",
    archivo: `${PDF}/Diversidad-ge%CC%81nero-y-evidencia-para-educar.pdf`,
  },
  {
    autor: "Héctor Ruiz",
    titulo: "El esfuerzo inteligente detrás del aprendizaje eficaz",
    imagen: "/images/congreso/recurso-5.jpg",
    archivo: `${PDF}/El-esfuerzo-inteligente-detra%CC%81s-del-aprendizaje-eficaz.pdf`,
  },
  {
    autor: "Natalia Ramos",
    titulo: "Cultura SUMUN: cómo el esfuerzo colectivo construye lo imposible",
    imagen: "/images/congreso/recurso-cultura.webp",
    archivo: `${PDF}/Cultura-SUMUN-co%CC%81mo-el-esfuerzo-colectivo-construye-lo-imposible.pdf`,
  },
  {
    autor: "Eddie Tapiero",
    titulo: "Cuando un sueño se convierte en estrategia",
    imagen: "/images/congreso/recurso-1.jpg",
    archivo: `${PDF}/SUMUN-Cuado-un-suen%CC%83o-se-convierte-en-estrategia.pdf`,
  },
  {
    autor: "Terpel – Gustavo Adolfo Rodríguez",
    titulo: "Experiencia Learning Vila",
    imagen: "/images/congreso/recurso-3.jpg",
    archivo: `${PDF}/Terpel-Panama%CC%81.pdf`,
  },
  {
    autor: "Ernesto Núñez",
    titulo: "23 manos una duda",
    imagen: "/images/congreso/recurso-4.jpg",
    archivo: `${PDF}/23-manos-una-duda.pdf`,
  },
];

// La grilla muestra 6 recursos (2 filas de 3); las flechas pasan de página cuando haya más.
const POR_PAGINA = 6;

// "Revive y profundiza lo que compartimos" (1100:8179).
export function RecursosSection() {
  const [pagina, setPagina] = useState(0);
  const paginas = Math.ceil(recursos.length / POR_PAGINA);
  const visibles = recursos.slice(pagina * POR_PAGINA, (pagina + 1) * POR_PAGINA);

  return (
    <section id="recursos" className={styles.section} aria-labelledby="recursos-title">
      <div className={styles.stage}>
        <div className={styles.header}>
          <div className={styles.intro}>
            <h2 id="recursos-title" className={styles.title}>
              Revive y profundiza lo que compartimos
            </h2>
            <p className={styles.lead}>
              Accede a los contenidos y recursos del Congreso para continuar las conversaciones y
              llevar nuevas ideas de transformación a tu comunidad educativa.
            </p>
          </div>
          <div className={styles.arrows}>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Recursos anteriores"
              disabled={pagina === 0}
              onClick={() => setPagina((p) => p - 1)}
            >
              <img loading="lazy" decoding="async" className={styles.arrowPrev} src="/images/diagnostico/flecha-carrusel.svg" alt="" width={24} height={24} />
            </button>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Más recursos"
              disabled={pagina >= paginas - 1}
              onClick={() => setPagina((p) => p + 1)}
            >
              <img loading="lazy" decoding="async" className={styles.arrowNext} src="/images/diagnostico/flecha-carrusel.svg" alt="" width={24} height={24} />
            </button>
          </div>
        </div>

        <ul key={pagina} className={styles.grid} aria-live="polite">
          {visibles.map((recurso) => (
            <li key={recurso.titulo} className={styles.card}>
              <div className={styles.media}>
                <Image src={recurso.imagen} width={760} height={626} sizes="380px" alt="" />
              </div>
              <div className={styles.body}>
                <div className={styles.meta}>
                  <p className={styles.autor}>{recurso.autor}</p>
                  <h3 className={styles.titulo}>{recurso.titulo}</h3>
                </div>
                <a className={styles.descargar} href={recurso.archivo} target="_blank" rel="noopener noreferrer">
                  <img loading="lazy" decoding="async" src="/images/congreso/descargar.svg" alt="" width={22} height={22} />
                  Descargar
                  <span className="sr-only">: {recurso.titulo}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
