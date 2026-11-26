import Image from "next/image";

import styles from "./corazonDigital.module.css";

const H = "/images/high-tech";

type Modulo = {
  name: string;
  text: string;
  icon: string;
  iconSize: number;
  x: number;
  y: number;
  width?: number;
  // El ícono va a la derecha del texto en los módulos del lado izquierdo del círculo.
  align: "left" | "right";
};

// Posiciones y textos del Figma "Sumun – ext" (2096:5706), contenedor de 1366 × 992.
const modulos: Modulo[] = [
  { name: "Sumun Track", text: "Plataforma para gestionar y analizar evaluaciones y adaptaciones curriculares inclusivas estandarizadas como diagnósticas o ensayos tipo Simce.", icon: "i-track.svg", iconSize: 32, x: 693, y: 76, width: 510, align: "left" },
  { name: "Sumun Campus", text: "Plataforma que amplía el trabajo ya visto en el texto impreso, garantizando coherencia, continuidad y claridad entre lo impreso, lo digital y la IA.", icon: "i-campus.svg", iconSize: 40, x: 101, y: 128, width: 441, align: "right" },
  { name: "Sumun Garden", text: "Pone el desarrollo socioemocional y la convivencia escolar en el centro de la formación integral.", icon: "i-garden.svg", iconSize: 32, x: 866, y: 259, width: 383, align: "left" },
  { name: "Tutor IA", text: "Chat que usa el método socrático para ayudar a identificar brechas y acompañar el aprendizaje. Apoya en la planificación y creación de ejercicios y comunicados.", icon: "i-tutor.svg", iconSize: 32, x: 866, y: 440, width: 422, align: "left" },
  { name: "Sumun Office", text: "Guarda todas las herramientas/​aplicaciones para ayudar a ser más productivo y eficiente los maestros", icon: "i-office.svg", iconSize: 40, x: 28, y: 367, width: 383, align: "right" },
  { name: "Sumun Datacenter", text: "Panel de datos de SUMUN, el espacio donde microtests y evaluaciones se encuentran para contar la trayectoria escolar de cada estudiante.", icon: "i-datacenter.svg", iconSize: 36, x: 77, y: 583, width: 490, align: "right" },
  { name: "Sumun Home", text: "Donde las familias tienen visibilidad del progreso curricular y recursos de apoyo", icon: "i-home.svg", iconSize: 36, x: 793, y: 639, width: 452, align: "left" },
  { name: "Sumun Lobby", text: "Funciona como un hub que centraliza y dirige a los usuarios hacia Campus, Track, Data Center y Garden, además de integrar agenda, mensajes y notificaciones.", icon: "i-lobby.svg", iconSize: 36, x: 389, y: 830, width: 586, align: "left" },
];

// Anillos concéntricos: tamaño y centro dentro del contenedor.
const anillos = [
  { src: "e16.svg", size: 876, cx: 678, cy: 494 },
  { src: "e14.svg", size: 652, cx: 683, cy: 493 },
  { src: "e15.svg", size: 508, cx: 683, cy: 493 },
  { src: "ext-a.svg", size: 831.9, cx: 683, cy: 496, rotate: true },
  { src: "ext-b.svg", size: 788, cx: 683, cy: 496, rotate: true },
  { src: "int-a.svg", size: 379, cx: 683.5, cy: 493.5 },
  { src: "int-b.svg", size: 359, cx: 683.5, cy: 493.5 },
  { src: "e21.svg", size: 359, cx: 683.5, cy: 493.5 },
];

// Íconos flotando sobre los anillos.
const flotantes = [
  { src: "i-health.svg", w: 21.54, x: 512.5, y: 326, size: 41 },
  { src: "i-head.svg", w: 29.42, x: 762.5, y: 612.5, size: 56 },
  { src: "i-genetics.svg", w: 40.98, x: 401, y: 533, size: 78, rotate: -59.15 },
  { src: "i-chat.svg", w: 40.98, x: 805, y: 251, size: 78 },
];

export function CorazonDigitalSection() {
  return (
    <section className={styles.section} aria-labelledby="corazon-title">
      <h2 id="corazon-title" className={styles.title}>
        Con un ecosistema con piel de papel y corazón digital
      </h2>

      <div className={styles.stage}>
        <div className={styles.orbita} aria-hidden="true">
          {anillos.map((a) => (
            <img loading="lazy" decoding="async"
              key={a.src}
              className={a.rotate ? `${styles.anillo} ${styles.anilloGira}` : styles.anillo}
              src={`${H}/${a.src}`}
              alt=""
              width={a.size}
              height={a.size}
              style={{ left: a.cx - a.size / 2, top: a.cy - a.size / 2 }}
            />
          ))}

          {flotantes.map((f) => (
            <span
              key={f.src}
              className={styles.flotante}
              style={{ left: f.x, top: f.y, width: f.size, height: f.size }}
            >
              <img loading="lazy" decoding="async" src={`${H}/${f.src}`} alt="" width={f.w} height={f.w} style={f.rotate ? { rotate: `${f.rotate}deg` } : undefined} />
            </span>
          ))}

          <div className={styles.vidrio} data-parallax="slow">
            {/* Corazón de vidrio (corazon_1), espejado como en Figma. */}
            <Image src={`${H}/corazon.webp`} width={658} height={582} sizes="288px" alt="" />
          </div>
        </div>

        <ul className={styles.modulos}>
          {modulos.map((m) => (
            <li
              key={m.name}
              className={m.align === "right" ? `${styles.modulo} ${styles.moduloDerecha}` : styles.modulo}
              style={{ left: m.x, top: m.y, width: m.width }}
            >
              <span className={styles.icono} aria-hidden="true">
                <img loading="lazy" decoding="async" src={`${H}/${m.icon}`} alt="" width={m.iconSize} height={m.iconSize} />
              </span>
              <div className={styles.moduloTexto}>
                <h3 className={styles.moduloTitle}>{m.name}</h3>
                <p className={styles.moduloText}>{m.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
