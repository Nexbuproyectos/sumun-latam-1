import styles from "./richmond.module.css";
import { CONTACTO_URL } from "./links";

const I = "/images/ingles";

// "Sumun Richmond integration" (2096:6613): dos círculos que se cruzan, Sumun a la izquierda
// sobre blanco y Richmond Solution a la derecha sobre el círculo oscuro.
export function RichmondSection() {
  return (
    <section className={styles.section} aria-labelledby="ingles-richmond-title">
      <div className={styles.fondo} aria-hidden="true">
        <div className={styles.fondoStage}>
          <img loading="lazy" decoding="async" className={styles.aroSumun} src={`${I}/ellipse-121.svg`} alt="" width={1178} height={1177} />
          <img loading="lazy" decoding="async" className={styles.circuloRichmond} src={`${I}/ellipse-119.svg`} alt="" width={1197} height={1197} />
          <img loading="lazy" decoding="async" className={styles.luzSumun} src={`${I}/ellipse-120.svg`} alt="" width={1178} height={1177} />
          <div className={styles.veloAlto} />
          <div className={styles.veloBajo} />
        </div>
      </div>

      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="ingles-richmond-title" className={styles.title}>
            Sumun organiza el ecosistema.
            <br /> Richmond Solution abre oportunidades globales.
          </h2>
          <p className={styles.lead}>
            La convivencia es simple para el usuario y potente para la institución: identidad,
            navegación y datos permanecen conectados, mientras Richmond aporta la especialización
            editorial, evaluativa y tecnológica de ELT para impulsar oportunidades académicas y
            profesionales globales.
          </p>
        </div>

        <div className={styles.capas}>
          <div className={`${styles.capa} ${styles.sumun}`}>
            <img loading="lazy" decoding="async" className={styles.logoSumun} src="/images/header/logo@3x.png" alt="Sumun" width={160.08} height={49.24} />
            <div className={styles.capaContent}>
              <h3 className={styles.capaTitle}>La visión global</h3>
              <p className={styles.capaText}>
                Articula personas, experiencias, seguimiento y decisiones para preparar a la
                comunidad para oportunidades internacionales.
              </p>
              <ul className={styles.chips}>
                <li className={styles.chipSumun}>Identidad</li>
                <li className={styles.chipSumun}>Analítica</li>
                <li className={styles.chipSumun}>Experiencia</li>
              </ul>
            </div>
          </div>

          <div className={`${styles.capa} ${styles.richmond}`}>
            <img loading="lazy" decoding="async" className={styles.logoRichmond} src={`${I}/logo-richmond.webp`} alt="Richmond Solution" width={219} height={77} />
            <div className={styles.capaContent}>
              <h3 className={styles.capaTitle}>La especialización para el inglés global</h3>
              <p className={styles.capaText}>
                Aporta secuencias curriculares, contenidos, evaluación y tecnología pensados para
                aprender inglés con un enfoque internacional.
              </p>
            </div>
            <ul className={styles.chips}>
              <li className={styles.chipRichmond}>Currículo</li>
              <li className={styles.chipRichmond}>Evaluación</li>
              <li className={styles.chipRichmond}>IA en ELT</li>
            </ul>
          </div>

          <div className={styles.cta}>
            <span className={styles.brillo} aria-hidden="true" />
            <a href={CONTACTO_URL} className={styles.ctaLink}>
              Explorar oportunidades globales
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
