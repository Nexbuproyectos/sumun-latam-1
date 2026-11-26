import Image from "next/image";

import { AGENDA_URL, CONTACTO_URL } from "./links";
import styles from "./invitacion.module.css";

const I = "/images/ingles";

// "Final invitation" (2096:6753) con la onda que la cruza por arriba a la derecha (2096:6767).
export function InvitacionSection() {
  return (
    <section id="contacto" className={styles.section} aria-labelledby="ingles-invitacion-title">
      <div className={styles.stage}>
        <img loading="lazy" decoding="async" className={styles.orbita} src={`${I}/orbit.svg`} alt="" width={410} height={410} aria-hidden="true" />

        <div className={styles.copy}>
          <h2 id="ingles-invitacion-title" className={styles.title}>
            Hagamos del inglés una herramienta que abra oportunidades globales para todo el
            ecosistema.
          </h2>
          <p className={styles.lead}>
            Conversemos sobre los objetivos de tu institución y descubre cómo Sumun + Richmond
            Solution puede impulsar oportunidades académicas y profesionales globales en su
            estrategia educativa.
          </p>
          <div className={styles.actions}>
            <a href={CONTACTO_URL} className={`btn ${styles.primary}`}>
              Explorar oportunidades
              <img loading="lazy" decoding="async" src={`${I}/ic-arrow.svg`} alt="" width={18} height={18} />
            </a>
            <a href={AGENDA_URL} className={styles.agenda}>
              <img loading="lazy" decoding="async" src={`${I}/ic-calendar.svg`} alt="" width={17} height={17} />
              Agenda una conversación de 30 minutos
            </a>
          </div>
        </div>

        <div className={styles.onda} aria-hidden="true">
          <Image src={`${I}/onda-1.webp`} width={1954} height={1404} sizes="887px" alt="" />
        </div>
      </div>
    </section>
  );
}
