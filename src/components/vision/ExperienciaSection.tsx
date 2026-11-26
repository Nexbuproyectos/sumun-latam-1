"use client";

import Image from "next/image";
import { useState } from "react";

import styles from "./experiencia.module.css";

const E = "/images/vision/experiencia";

type Paso = {
  titulo: string;
  texto: string;
  img: { src: string; w: number; h: number };
  /** En Figma la imagen del paso 3 ocupa el 93% del ancho y se recorta a la derecha. */
  recorte?: boolean;
};

// Línea de tiempo de la "Experiencia Sumun Santillana" (brochure, págs. 22–23).
// Los pasos 1 a 3 vienen del Figma (Sumun – ext, 2096:7114); del 4 al 8, textos e ilustraciones del brochure.
const pasos: Paso[] = [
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
    recorte: true,
  },
  {
    titulo: "Microtest en sala de clases",
    texto:
      "El profesor proyecta el microtest en Campus, los estudiantes completan la hoja de respuestas y la aplicación Office la escanea y envía los datos al Data Center.",
    img: { src: `${E}/paso-4.webp`, w: 619, h: 840 },
  },
  {
    titulo: "Análisis de resultados",
    texto:
      "Con los datos e informes del Data Center, el profesor ve el avance en cada microhabilidad, orienta refuerzos y ajusta su planificación.",
    img: { src: `${E}/paso-5.webp`, w: 382, h: 355 },
  },
  {
    titulo: "Evaluaciones",
    texto:
      "Evaluaciones periódicas en Track, alineadas a las microhabilidades de las Estaciones, que suman una visión amplia del desempeño de cada estudiante.",
    img: { src: `${E}/paso-6.webp`, w: 672, h: 534 },
  },
  {
    titulo: "Visión ampliada",
    texto:
      "Resultados consolidados en el Data Center para que directivos, coordinadores y profesores transformen datos en acciones.",
    img: { src: `${E}/paso-7.webp`, w: 602, h: 570 },
  },
  {
    titulo: "Las familias acompañan el proceso",
    texto:
      "La aplicación Home es el canal con las familias: notificaciones, calendario, autorizaciones, inasistencias y mensajes con la escuela.",
    img: { src: `${E}/paso-8.webp`, w: 644, h: 466 },
  },
];

// Se ven tres pasos a la vez: el activo (grande, en naranja) y los dos siguientes al 40%.
const VISIBLES = 3;

export function ExperienciaSection() {
  const [activo, setActivo] = useState(0);
  const ir = (d: number) => setActivo((a) => (a + d + pasos.length) % pasos.length);
  // El carrusel avanza hasta que los últimos tres quedan a la vista.
  const desplazamiento = Math.min(activo, pasos.length - VISIBLES);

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
          <div className={styles.controles}>
            <p className={styles.contador} aria-live="polite">
              <span>{activo + 1}</span> / {pasos.length}
            </p>
            <div className={styles.flechas}>
              <button type="button" className={styles.flecha} onClick={() => ir(-1)} aria-label="Momento anterior">
                <img loading="lazy" decoding="async" className={styles.flechaPrev} src="/images/inteligencia/ruta/flecha.svg" alt="" width={24} height={24} />
              </button>
              <button type="button" className={styles.flecha} onClick={() => ir(1)} aria-label="Momento siguiente">
                <img loading="lazy" decoding="async" className={styles.flechaNext} src="/images/inteligencia/ruta/flecha.svg" alt="" width={24} height={24} />
              </button>
            </div>
          </div>
        </div>

        <div className={styles.viewport}>
          <ol className={styles.pasos} style={{ "--desplazamiento": desplazamiento } as React.CSSProperties}>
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

        {/* Cierre de la línea de tiempo (brochure, pág. 23). */}
        <div className={styles.jornada}>
          <span className={styles.jornadaIcono} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 12a8 8 0 1 1-2.34-5.66" />
              <path d="M20 4v5h-5" />
            </svg>
          </span>
          <p>
            <strong>Jornada continua.</strong> La jornada se reinicia de forma natural, haciendo que la
            experiencia sea evolutiva e integrando siempre lo impreso y lo digital con evidencias que
            orientan las decisiones de aprendizaje.
          </p>
        </div>
      </div>
    </section>
  );
}
