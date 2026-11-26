import styles from "./recorrido.module.css";

const I = "/images/ingles";

const etapas = [
  { num: "01", icon: "ic-search.svg", title: "Comprender", text: "Definimos metas internacionales." },
  { num: "02", icon: "ic-pen.svg", title: "Diseñar", text: "Diseñamos rutas de inglés con visión global." },
  { num: "03", icon: "ic-rocket.svg", title: "Activar", text: "Acompañamos tu proyección global." },
  { num: "04", icon: "ic-trending.svg", title: "Evolucionar", text: "Medimos avances hacia las metas internacionales." },
];

// "Implementation journey" (2096:6657): cuatro etapas sobre una línea de tiempo.
export function RecorridoSection() {
  return (
    <section className={styles.section} aria-labelledby="ingles-recorrido-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="ingles-recorrido-title" className={styles.title}>
            De la integración técnica al impacto global
          </h2>
          <p className={styles.lead}>
            La implementación se construye con la institución. Un equipo especializado acompaña la
            lectura del contexto, la configuración y la mejora continua para que la solución prepare
            a estudiantes y equipos para oportunidades internacionales desde el primer día.
          </p>
        </div>

        <div className={styles.timeline}>
          <span className={styles.track} aria-hidden="true" />
          <ol className={styles.etapas}>
          {etapas.map((e, i) => {
            const ultima = i === etapas.length - 1;
            return (
              <li key={e.num} className={`${styles.etapa} ${ultima ? styles.ultima : ""}`}>
                <div className={styles.markerRow} aria-hidden="true">
                  <span className={styles.marker}>
                    <img loading="lazy" decoding="async" src={`${I}/${e.icon}`} alt="" width={28} height={28} />
                  </span>
                  {!ultima && <span className={`${styles.connector} ${i === 0 ? styles.activo : ""}`} />}
                </div>
                <div className={styles.content}>
                  <p className={styles.num}>{e.num}</p>
                  <h3 className={styles.etapaTitle}>{e.title}</h3>
                  <p className={styles.etapaText}>{e.text}</p>
                </div>
              </li>
            );
          })}
          </ol>
        </div>
      </div>
    </section>
  );
}
