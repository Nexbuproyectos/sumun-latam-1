import Image from "next/image";

import styles from "./visionHero.module.css";

// Iconos en círculos de vidrio (tamaño del círculo y del SVG según Figma).
const iconos = [
  { id: "chart", className: styles.iconChart, src: "/images/vision/chart.svg", width: 45.8217, height: 45.8169 },
  { id: "atom", className: styles.iconAtom, src: "/images/vision/atom.svg", width: 35.7275, height: 35.7295 },
  { id: "book", className: styles.iconBook, src: "/images/vision/book.svg", width: 23.6364, height: 23.6364 },
];

export function VisionHero() {
  return (
    <section className={styles.section} aria-labelledby="vision-hero-title">
      <div className={styles.stage}>
        <div className={styles.ola} aria-hidden="true">
          <Image
            src="/images/propuesta/ola.png"
            width={4096}
            height={2215}
            sizes="170vw"
            alt=""
            preload
          />
        </div>

        <div className={styles.copy}>
          <h1 id="vision-hero-title" className={styles.title}>
            El ecosistema educativo para evolucionar el aprendizaje
          </h1>
          <p className={styles.lead}>
            Reconfiguramos la manera en que el acto educativo sucede. La
            combinación de piel de papel y corazón digital da vida a tres pilares
            fundamentales: inteligencia curricular, menos pantallas, más
            tecnología y una cultura de la evolución. Juntos conectan a toda la
            comunidad educativa alrededor de un mismo propósito: potenciar los
            logros de aprendizaje y ayudar a cada estudiante a alcanzar su mejor
            versión.
          </p>
        </div>

        {/* Foto + iconos: lienzo de 749 × 700 en (0, 170) del frame de Figma. */}
        <div className={styles.visual}>
          {/* El icono grande va detrás de la foto (así está en el diseño). */}
          <span className={`${styles.glass} ${styles.iconHandshake}`} aria-hidden="true">
            <img loading="lazy" decoding="async" src="/images/vision/handshake.svg" alt="" width={77.2927} height={77.2927} />
          </span>

          <div className={styles.photo}>
            <Image
              src="/images/vision/estudiantes.png"
              width={2731}
              height={4096}
              sizes="1320px"
              alt="Dos estudiantes sonriendo"
              preload
            />
          </div>

          {iconos.map((icono) => (
            <span
              key={icono.id}
              className={`${styles.glass} ${icono.className}`}
              aria-hidden="true"
            >
              <img loading="lazy" decoding="async" src={icono.src} alt="" width={icono.width} height={icono.height} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
