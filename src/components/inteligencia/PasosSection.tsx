import styles from "./pasos.module.css";

// Bloque propuesto por el cliente en Figma (oct. 2026) para mostrar el producto tangible.
// No tiene diseño propio: sigue el estilo de tarjetas del resto del sitio.
const pasos = [
  { title: "Decodificamos el currículo", text: "Transformamos competencias y estándares en microhabilidades observables y medibles." },
  { title: "Identificamos la evolución", text: "Comprendemos qué sabe, qué puede hacer y cuál es el siguiente paso de cada estudiante." },
  { title: "Generamos evidencias", text: "Microtests, actividades y evaluaciones aportan información constante del proceso." },
  { title: "Activamos inteligencia", text: "Los datos se transforman en alertas, recomendaciones y oportunidades de mejora." },
  { title: "Tomamos mejores decisiones", text: "Docentes y líderes educativos cuentan con información para actuar a tiempo." },
  { title: "Impulsamos resultados", text: "Cada intervención contribuye a mejores logros de aprendizaje y a la evolución continua del estudiante." },
];

export function PasosSection() {
  return (
    <section className={styles.section} aria-labelledby="ic-pasos-title">
      <div className={styles.inner}>
        <h2 id="ic-pasos-title" className={styles.title}>
          Cómo funciona la Inteligencia Curricular
        </h2>
        <ol className={styles.grid}>
          {pasos.map((paso, i) => (
            <li key={paso.title} className={styles.card}>
              <span className={styles.num} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.cardTitle}>{paso.title}</h3>
              <p className={styles.cardText}>{paso.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
