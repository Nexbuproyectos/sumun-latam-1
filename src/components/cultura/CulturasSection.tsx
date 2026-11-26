import Image from "next/image";

import styles from "./culturas.module.css";

const C = "/images/cultura";

const culturas = [
  { icon: "i-trophy.svg", w: 36, h: 36, title: ["Cultura del Esfuerzo por el Logro", "y la Excelencia"], text: "Promovemos el esfuerzo, la perseverancia y la mejora continua para que cada estudiante descubra hasta dónde puede llegar." },
  { icon: "i-people.svg", w: 33.7533, h: 36, title: ["Cultura del Impulso Colectivo"], text: "Fortalecemos la colaboración entre estudiantes, docentes, familias y directivos para construir una comunidad que evoluciona unida." },
  { icon: "i-heart.svg", w: 36, h: 36, title: ["Cultura del Balance Emocional", "y Resiliencia"], text: "Priorizamos el bienestar, ayudando a los estudiantes a gestionar emociones y superar retos con confianza." },
  { icon: "i-idea.svg", w: 36, h: 36, title: ["Cultura de la Inspiración"], text: "Encendemos la chispa de la creatividad y la motivación para que todos se atrevan a soñar en grande y actuar con propósito." },
];

export function CulturasSection() {
  return (
    <section className={styles.section} aria-labelledby="culturas-title">
      <div className={styles.decor} aria-hidden="true" data-parallax="fast">
        <img loading="lazy" decoding="async" src="/images/banner/decorativo-3d.webp" alt="" />
      </div>

      <div className={styles.stage}>
        <div className={styles.card}>
          <span className={styles.brillo} aria-hidden="true" />
          <div className={styles.intro}>
            <h2 id="culturas-title" className={styles.title}>
              4 culturas de la evolución
            </h2>
            <p className={styles.lead}>
              La evolución no ocurre por casualidad. Se construye todos los días a
              través del esfuerzo, la colaboración, el bienestar y el propósito. Por
              eso, la Cultura de Evolución Sumun se fundamenta en cuatro culturas que
              movilizan a toda la comunidad educativa hacia una mejora continua y
              consciente.
            </p>
          </div>

          <ul className={styles.lista}>
            {culturas.map((c) => (
              <li key={c.icon} className={styles.item}>
                <span className={styles.itemIcono} aria-hidden="true">
                  <img loading="lazy" decoding="async" src={`${C}/${c.icon}`} alt="" width={c.w} height={c.h} />
                </span>
                <div className={styles.itemTexto}>
                  <h3 className={styles.itemTitle}>
                    {c.title[0]}
                    {c.title[1] ? (
                      <>
                        <br />
                        {c.title[1]}
                      </>
                    ) : null}
                  </h3>
                  <p className={styles.itemText}>{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Mockup del IA Tutor (captura exportada de Figma) */}
        <div className={styles.mockup}>
          <Image
            src={`${C}/tutor-mockup.jpg`}
            width={1412}
            height={1110}
            sizes="(min-width: 1100px) 709px, 100vw"
            alt="Vista del IA Tutor de Sumun: explora por materias"
          />
        </div>
        <img loading="lazy" decoding="async" className={styles.cursor} src={`${C}/cursor.svg`} alt="" width={93.143} height={95.0594} aria-hidden="true" />
      </div>
    </section>
  );
}
