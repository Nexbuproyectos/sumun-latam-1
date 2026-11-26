import styles from "./valor.module.css";

const I = "/images/ingles";

const tarjetas = [
  {
    icon: "ic-message.svg",
    title: "Comunicar con confianza",
    text: "Expresar ideas con claridad y colaborar con confianza en equipos, proyectos y comunidades internacionales.",
  },
  {
    icon: "ic-globe.svg",
    title: "Acceder a más conocimiento",
    text: "Acceder a programas, investigaciones, redes y oportunidades educativas y profesionales de alcance global.",
  },
  {
    icon: "ic-brain.svg",
    title: "Aprender a aprender",
    text: "Desarrollar autonomía, criterio y estrategias que facilitan el aprendizaje continuo en entornos internacionales.",
  },
];

// Bloque oscuro (2096:6584): el inglés como herramienta y sus tres beneficios.
export function ValorSection() {
  return (
    <section className={styles.section} aria-labelledby="ingles-valor-title">
      <div className={styles.inner}>
        <div className={styles.statement}>
          <h2 id="ingles-valor-title" className={styles.title}>
            El inglés: una herramienta para avanzar en el mundo.
          </h2>
          <p className={styles.context}>
            En un entorno educativo más conectado, el inglés abre puertas a oportunidades académicas
            y profesionales globales. Por eso, la propuesta no se limita a medir conocimientos: crea
            experiencias que preparan para colaborar, aprender y crecer en contextos internacionales.
          </p>
        </div>

        <ul className={styles.cards}>
          {tarjetas.map((t) => (
            <li key={t.title} className={styles.card}>
              <span className={styles.badge} aria-hidden="true">
                <img loading="lazy" decoding="async" src={`${I}/${t.icon}`} alt="" width={23.92} height={23.92} />
              </span>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{t.title}</h3>
                <p className={styles.cardText}>{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
