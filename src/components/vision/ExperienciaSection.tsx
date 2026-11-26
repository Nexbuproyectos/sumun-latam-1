"use client";

import Image from "next/image";
import { useState } from "react";

import styles from "./experiencia.module.css";

const E = "/images/vision/experiencia";

const pasos = [
  {
    titulo: "Planificación y toma de decisiones",
    texto:
      "Los docentes analizan información y planifican experiencias de aprendizaje personalizadas, apoyándose en IA, contenidos digitales, datos de desempeño y recursos de formación.",
    img: { src: `${E}/paso-1.webp`, w: 920, h: 1024 },
  },
  {
    titulo: "Sala de clase",
    texto:
      "Profesores y estudiantes integran textos impresos y contenidos digitales para profundizar el aprendizaje, mientras registran evidencias y observaciones del día a día.",
    img: { src: `${E}/paso-2.webp`, w: 237, h: 277 },
  },
  {
    titulo: "Estudio en casa",
    texto:
      "Los estudiantes continúan su aprendizaje combinando el texto impreso, actividades digitales y el acompañamiento personalizado del Tutor IA.",
    img: { src: `${E}/paso-3.webp`, w: 925, h: 1152 },
    // En Figma la imagen ocupa el 93% del ancho y se recorta a la derecha.
    recorte: true,
  },
];

// "Experiencia Sumun" (Figma Sumun – ext, Visión general, 2096:7114): tres momentos sobre una franja
// naranja. El activo se ve grande y en naranja; los otros, más chicos y al 40%.
export function ExperienciaSection() {
  const [activo, setActivo] = useState(0);
  const ir = (d: number) => setActivo((a) => (a + d + pasos.length) % pasos.length);

  return (
    <section className={styles.section} aria-labelledby="experiencia-title">
      <div className={styles.stage}>
        <img loading="lazy" decoding="async" className={styles.franja} src={`${E}/franja.svg`} alt="" width={1514} height={45} aria-hidden="true" />

        <div className={styles.header}>
          <div className={styles.titles}>
            <h2 id="experiencia-title" className={styles.title}>
              Experiencia Sumun
            </h2>
            <p className={styles.lead}>
              Cómo la integración de libros, microtests, datos, IA, plataformas y evaluaciones continuas
              hace que la trayectoria de estudiantes y profesores sea fluida y basada en evidencias
            </p>
          </div>
          <div className={styles.flechas}>
            <button type="button" className={styles.flecha} onClick={() => ir(-1)} aria-label="Momento anterior">
              <img loading="lazy" decoding="async" className={styles.flechaPrev} src="/images/inteligencia/ruta/flecha.svg" alt="" width={24} height={24} />
            </button>
            <button type="button" className={styles.flecha} onClick={() => ir(1)} aria-label="Momento siguiente">
              <img loading="lazy" decoding="async" className={styles.flechaNext} src="/images/inteligencia/ruta/flecha.svg" alt="" width={24} height={24} />
            </button>
          </div>
        </div>

        <ol className={styles.pasos}>
          {pasos.map((p, i) => {
            const esActivo = i === activo;
            return (
              <li key={p.titulo} className={esActivo ? `${styles.paso} ${styles.activo}` : styles.paso}>
                <button
                  type="button"
                  className={styles.pasoBoton}
                  onClick={() => setActivo(i)}
                  aria-pressed={esActivo}
                  aria-label={`Paso ${i + 1}: ${p.titulo}`}
                />
                <div className={p.recorte ? `${styles.imagen} ${styles.recorte}` : styles.imagen}>
                  <Image src={p.img.src} width={p.img.w} height={p.img.h} sizes="420px" alt="" />
                </div>
                <div className={styles.texto}>
                  <div className={styles.encabezado}>
                    <span className={styles.numero} aria-hidden="true">
                      {i + 1}
                    </span>
                    <h3 className={styles.pasoTitulo}>{p.titulo}</h3>
                  </div>
                  <p className={styles.pasoTexto}>{p.texto}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
