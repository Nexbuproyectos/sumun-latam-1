import Image from "next/image";

import { PillarCard } from "./PillarCard";
import styles from "./inglesHero.module.css";

const I = "/images/ingles";

// Hero de Inglés (2096:6516): texto a la izquierda; estudiante sobre un círculo oscuro,
// ondas rojas y tres tarjetas de pilares flotando.
export function InglesHero() {
  return (
    <section className={styles.section} aria-labelledby="ingles-hero-title">
      <div className={styles.stage}>
        <div className={styles.decor} aria-hidden="true">
          <div className={styles.decorInner}>
            <img loading="lazy" decoding="async" src="/images/banner/decorativo-3d.webp" alt="" />
          </div>
        </div>

        <div className={styles.copy}>
          <div className={styles.text}>
            <h1 id="ingles-hero-title" className={styles.title}>
              El inglés como puente para oportunidades académicas y profesionales globales
            </h1>
            <p className={styles.lead}>
              <strong>Sumun</strong> conecta a estudiantes, docentes y familias con oportunidades
              globales, <strong>desde el aula</strong> hasta la vida profesional internacional.
            </p>
          </div>
          <a href="#propuesta" className={`btn ${styles.button}`}>
            Conoce la propuesta
          </a>
        </div>

        {/* Escena con las coordenadas del frame de Figma (1439 × 889); en mobile se recorta y se escala. */}
        <div className={styles.visual}>
          <div className={styles.scene}>
            <div className={styles.decorativos} aria-hidden="true">
              <img loading="lazy" decoding="async" className={styles.circulo} src={`${I}/ellipse-118.svg`} alt="" width={842} height={842} />
              <img loading="lazy" decoding="async" className={`${styles.punto} ${styles.p1}`} src={`${I}/ellipse-62.svg`} alt="" width={6} height={6} />
              <img loading="lazy" decoding="async" className={`${styles.punto} ${styles.p2}`} src={`${I}/ellipse-62.svg`} alt="" width={6} height={6} />
              <img loading="lazy" decoding="async" className={`${styles.punto} ${styles.p3}`} src={`${I}/ellipse-62.svg`} alt="" width={6} height={6} />

              <div className={styles.ondaBaja}>
                <div className={styles.ondaBajaInner}>
                  <Image src={`${I}/onda-2.webp`} width={2000} height={706} sizes="1547px" alt="" preload />
                </div>
              </div>

              <div className={styles.foto}>
                <Image src={`${I}/hero-foto.webp`} width={1263} height={755} sizes="1725px" alt="" preload />
              </div>

              <div className={styles.ondaAlta}>
                <div className={styles.ondaAltaInner}>
                  <Image src={`${I}/onda-2.webp`} width={2000} height={706} sizes="1547px" alt="" preload />
                </div>
              </div>
            </div>

            <PillarCard
              className={styles.cardCurricular}
              icon={`${I}/ic-route.svg`}
              title="Inteligencia curricular"
              text="Secuencias, objetivos y contenidos que se adaptan al contexto."
              boldText
            />
            <PillarCard
              className={styles.cardIa}
              icon={`${I}/ic-sparkles.svg`}
              title="IA aplicada a ELT"
              text="Tecnología que amplifica la práctica docente y la autonomía."
            />
            <PillarCard
              className={styles.cardEvaluacion}
              icon={`${I}/ic-scan-search.svg`}
              title="Evaluación continua"
              text="Evidencias útiles para orientar el siguiente paso."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
