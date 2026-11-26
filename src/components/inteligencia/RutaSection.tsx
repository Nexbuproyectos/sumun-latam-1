"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./ruta.module.css";

const R = "/images/inteligencia/ruta";
const I = "/images/inteligencia";

// Lienzo de la ilustración en Figma (2096:4578): 1420 × 877.9. Las posiciones de abajo están en ese sistema.
const W = 1420;
const H = 877.9144;

type Paso = {
  id: string;
  /** Estación 1 (camino azul), 2 (camino naranja) o null para el punto de partida / llegada. */
  estacion: 1 | 2 | null;
  numero?: number;
  etiqueta: string;
  titulo: string;
  cuerpo: React.ReactNode;
  recursos: string[];
  /** Centro del marcador en el lienzo. */
  x: number;
  y: number;
};

// Los cinco momentos de cada estación (brochure Sumun, págs. 12–15).
const momentos = [
  {
    titulo: "Lectura Crítica",
    cuerpo: (
      <>
        <p>
          <strong>Lenguaje y cosmovisión</strong> para descifrar y cuestionar el mundo,
          indispensables para la vida.
        </p>
        <p>
          <strong>Lectores competentes, críticos y reflexivos</strong> sobre sus procesos de lectura.
        </p>
        <p>Aplicada transversalmente a todas las asignaturas, no solo a Lengua y Literatura.</p>
      </>
    ),
    recursos: [],
  },
  {
    titulo: "Adquisición",
    cuerpo: (
      <>
        <p>
          <strong>Toma de conciencia.</strong> Orienta al estudiante sobre las microhabilidades de la
          Estación, reforzando que aprender es desarrollar habilidades, no memorizar contenidos.
        </p>
        <p>
          <strong>Vocabulario académico.</strong> Garantiza que el estudiante domine el lenguaje propio
          de cada asignatura para comprender conceptos, resolver actividades y participar en
          discusiones con precisión.
        </p>
      </>
    ),
    recursos: ["Aprendizaje consciente", "Técnicas de estudio", "Vocabulario académico"],
  },
  {
    titulo: "Apropiación",
    cuerpo: (
      <p>
        <strong>Recordar, comprender, aplicar, analizar, evaluar y crear</strong> mediante actividades
        de ejercitación variada.
      </p>
    ),
    recursos: ["Procesos cognitivos", "Tutor IA", "Vocabulario académico", "Técnicas de estudio"],
  },
  {
    titulo: "Microtest",
    cuerpo: (
      <>
        <p>
          Se evalúa el progreso del estudiante en cada microhabilidad y se sugiere un{" "}
          <strong>plan personalizado de mejora.</strong>
        </p>
        <p>
          Más que un momento de evaluación, es un momento de mejora:{" "}
          <strong>evaluación continua, eficaz y personalizada.</strong>
        </p>
      </>
    ),
    recursos: ["Tutor IA"],
  },
  {
    titulo: "Valoración",
    cuerpo: (
      <p>
        Evidencia la <strong>percepción de logro</strong> del estudiante en el trabajo con las
        microhabilidades, tomando conciencia de su proceso de aprendizaje.
      </p>
    ),
    recursos: ["Aprendizaje consciente", "Procesos cognitivos"],
  },
];

// Centros de los marcadores (Figma 2096:4949–4972, relativos al lienzo de la ruta).
const posiciones: Record<1 | 2, [number, number][]> = {
  1: [
    [266, 481],
    [332, 409],
    [427, 395],
    [525, 424],
    [640, 480],
  ],
  2: [
    [702, 258],
    [791, 138],
    [955, 169],
    [1096, 230],
    [1213, 216],
  ],
};

const pasos: Paso[] = [
  {
    id: "partida",
    estacion: null,
    etiqueta: "Primera etapa",
    titulo: "Punto de partida",
    cuerpo: (
      <p>
        Prepara al estudiante para desarrollar la macrohabilidad, promoviendo la{" "}
        <strong>conciencia metacognitiva y la autorregulación</strong> sobre las microhabilidades que
        abordará.
      </p>
    ),
    recursos: ["Procesos cognitivos", "Estudio de caso", "Aprendizaje consciente"],
    x: 277,
    y: 784,
  },
  ...([1, 2] as const).flatMap((estacion) =>
    momentos.map((m, i) => ({
      id: `e${estacion}-m${i + 1}`,
      estacion,
      numero: i + 1,
      etiqueta: `Estación ${estacion}`,
      titulo: m.titulo,
      cuerpo: m.cuerpo,
      recursos: m.recursos,
      x: posiciones[estacion][i][0],
      y: posiciones[estacion][i][1],
    })),
  ),
  {
    id: "llegada",
    estacion: null,
    etiqueta: "Última etapa",
    titulo: "Punto de llegada",
    cuerpo: (
      <>
        <p>Evalúa el logro de la macrohabilidad, incluyendo:</p>
        <p>
          <strong>Preparación para la evaluación:</strong> técnicas de estudio para prepararse a
          exámenes.
        </p>
        <p>
          <strong>Autoevaluación:</strong> percepción del estudiante sobre su desarrollo y compromisos
          adquiridos.
        </p>
      </>
    ),
    recursos: ["Estudio de caso", "Técnicas de estudio", "Aprendizaje consciente", "The Best You"],
    // Sobre el techo del edificio, para no tapar el momento 5 de la estación 2.
    x: 1282,
    y: 112,
  },
];

// Como en el diseño: arranca en la Estación 1, momento 1.
const INICIAL = 1;

// Panel: insignia en (236, 78) de 54px. La línea punteada baja desde su borde inferior (como en el diseño)
// y, si el momento está a la derecha del panel, sale del costado del título para no cruzar el texto.
const LINEA_X = 263.5;
const LINEA_Y = 132;
const COSTADO_X = 650;
const COSTADO_Y = 105;
const RADIO_ACTIVO = 38;

function trazoLinea(p: Paso): string {
  const radio = p.estacion === null ? 70 : RADIO_ACTIVO;
  if (p.x > COSTADO_X - 40) {
    const dx = p.x - COSTADO_X;
    const dy = p.y - COSTADO_Y;
    const largo = Math.hypot(dx, dy);
    return `${COSTADO_X},${COSTADO_Y} ${p.x - (dx / largo) * radio},${p.y - (dy / largo) * radio}`;
  }
  // Debajo del panel: baja en vertical y dobla hacia el marcador.
  if (p.x - radio <= LINEA_X) return `${LINEA_X},${LINEA_Y} ${LINEA_X},${p.y - radio}`;
  return `${LINEA_X},${LINEA_Y} ${LINEA_X},${p.y} ${p.x - radio},${p.y}`;
}

const pct = (v: number, total: number) => `${(v / total) * 100}%`;

export function RutaSection() {
  const [activo, setActivo] = useState(INICIAL);
  const paso = pasos[activo];
  const scrollerRef = useRef<HTMLDivElement>(null);

  // En mobile la ruta se desliza en horizontal: se centra el marcador activo.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const x = (pasos[activo].x / W) * el.scrollWidth;
    el.scrollTo({ left: x - el.clientWidth / 2, behavior: "smooth" });
  }, [activo]);

  const ir = (delta: number) => setActivo((a) => (a + delta + pasos.length) % pasos.length);

  return (
    <section className={styles.section} aria-labelledby="ruta-title">
      <div className={styles.header}>
        <div className={styles.titles}>
          <h2 id="ruta-title" className={styles.title}>
            Una ruta pedagógica que recorre varios itinerarios. Cada itinerario puede tener dos o más
            estaciones
          </h2>
          <p className={styles.lead}>
            El método didáctico de Sumun organiza el aprendizaje en itinerarios organizados en tres
            etapas
          </p>
        </div>
        <div className={styles.flechas}>
          <button type="button" className={styles.flecha} onClick={() => ir(-1)} aria-label="Momento anterior">
            <img loading="lazy" decoding="async" className={styles.flechaPrev} src={`${R}/flecha.svg`} alt="" width={24} height={24} />
          </button>
          <button type="button" className={styles.flecha} onClick={() => ir(1)} aria-label="Momento siguiente">
            <img loading="lazy" decoding="async" className={styles.flechaNext} src={`${R}/flecha.svg`} alt="" width={24} height={24} />
          </button>
        </div>
      </div>

      <div className={styles.stage}>
      <div ref={scrollerRef} className={styles.scroller}>
        <div className={styles.scene}>
          <img loading="lazy" decoding="async" className={styles.ruta} src={`${R}/ruta.svg`} alt="" width={W} height={H} aria-hidden="true" />

          <svg className={styles.linea} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            <polyline points={trazoLinea(paso)} />
          </svg>

          <ul className={styles.marcadores} aria-label="Momentos de la ruta">
            {pasos.map((p, i) => {
              const esActivo = i === activo;
              const clase = [
                styles.marcador,
                p.estacion === 2 ? styles.naranja : "",
                p.estacion === null ? styles.etapa : "",
                esActivo ? styles.activo : "",
              ]
                .filter(Boolean)
                .join(" ");
              return (
                <li key={p.id} className={styles.item} style={{ left: pct(p.x, W), top: pct(p.y, H) }}>
                  <button
                    type="button"
                    className={clase}
                    onClick={() => setActivo(i)}
                    aria-pressed={esActivo}
                    aria-label={p.numero ? `${p.etiqueta}, momento ${p.numero}: ${p.titulo}` : p.titulo}
                  >
                    <span className={styles.glow} aria-hidden="true" />
                    <span className={styles.halo} aria-hidden="true" />
                    <span className={styles.nucleo}>{p.numero ?? p.titulo}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

        {/* Panel con el detalle del momento activo (en mobile va debajo de la ruta). */}
        <div className={styles.panel} aria-live="polite">
          <span className={styles.badge} aria-hidden="true">
            {paso.numero ? (
              paso.numero
            ) : (
              // Íconos blancos de la sección anterior, teñidos con máscara para el fondo celeste.
              <span
                className={styles.badgeIcon}
                style={{ maskImage: `url(${I}/${paso.id === "partida" ? "ruta-home.svg" : "ruta-medal.svg"})` }}
              />
            )}
          </span>
          <div key={paso.id} className={styles.panelBody}>
            <p className={styles.etiqueta}>{paso.etiqueta}</p>
            <h3 className={styles.panelTitle}>{paso.titulo}</h3>
            <div className={styles.panelText}>{paso.cuerpo}</div>
            {paso.recursos.length ? (
              <ul className={styles.recursos} aria-label="Recursos de este momento">
                {paso.recursos.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

      </div>
    </section>
  );
}
