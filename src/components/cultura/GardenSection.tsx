import styles from "./garden.module.css";

const G = "/images/cultura/garden";

type Instrumento = {
  id: string;
  nombre: string;
  icono: { w: number; h: number };
  texto: React.ReactNode;
};

const instrumentos: Instrumento[] = [
  {
    id: "sel",
    nombre: "SEL",
    icono: { w: 112.964, h: 95.521 },
    texto: (
      <>
        Principal instrumento de <strong>medición socio emocional</strong>, organizado a partir de
        preguntas de simple interpretación que generan resultados en una escala Likert, que mide el
        grado de acuerdo o la actitud del encuestado en relación con una afirmación dada.
      </>
    ),
  },
  {
    id: "skillset",
    nombre: "SKILLSET",
    icono: { w: 80.539, h: 80.881 },
    texto: (
      <>
        Instrumento centrado en medir el nivel de desarrollo de los estudiantes en 3 competencias
        generales de relevancia transversal al proceso de aprendizaje:{" "}
        <strong>razonamiento verbal, razonamiento matemático y comprensión lectora.</strong>
      </>
    ),
  },
  {
    // En Figma el texto repetía el de SKILLSET: la descripción correcta sale del brochure Sumun (pág. 25).
    id: "stylearn",
    nombre: "STYLEARN",
    icono: { w: 69.929, h: 85.873 },
    texto: (
      <>
        A partir de un cuestionario de corta duración, el instrumento indica las preferencias por
        determinadas <strong>“formas de aprendizaje”</strong> considerando 3 dimensiones: canal de
        procesamiento preferencial, actitud frente al aprendizaje y orientación motivacional.
      </>
    ),
  },
  {
    id: "socialink",
    nombre: "SOCIALINK",
    icono: { w: 80, h: 83.062 },
    texto: (
      <>
        El instrumento construye un sociograma que{" "}
        <strong>indica la dinámica social de un grupo de alumnos</strong>, destacando los vínculos
        principales, liderazgos y casos de aislamiento, para que los directivos promuevan interacciones
        sociales y mejoren la convivencia escolar.
      </>
    ),
  },
  {
    id: "familink",
    nombre: "FAMILINK",
    icono: { w: 81.949, h: 77.713 },
    texto: (
      <>
        Considerando la relevancia del{" "}
        <strong>rol de la familia en el desarrollo individual de los estudiantes</strong>, este
        instrumento ofrece, a partir de una medición simple, la oportunidad de trazar el estilo parental
        de los responsables, la dinámica familiar y la forma en que ellos perciben la alianza educativa
        con la escuela.
      </>
    ),
  },
  {
    id: "compass",
    nombre: "COMPASS",
    icono: { w: 76.967, h: 76.855 },
    texto: (
      <>
        Herramienta para estudiantes de <strong>Educación Media</strong> que ofrece una perspectiva
        vocacional. Mide <strong>intereses, aptitudes, ocupaciones e incentivos</strong>, y proporciona
        un perfil personal con alternativas de carreras que aseguran satisfacción y buen desempeño.
      </>
    ),
  },
];

// "Sumun Garden" (Figma Sumun – ext, Cultura, 2096:5492 + 2096:5499 + 2096:5548):
// seis instrumentos de medición socioemocional en dos filas de tres.
export function GardenSection() {
  return (
    <section className={styles.section} aria-labelledby="garden-title">
      <div className={styles.header}>
        <h2 id="garden-title" className={styles.title}>
          Sumun Garden
        </h2>
        <p className={styles.lead}>
          La educación va más allá de notas y desempeño; incluye el desarrollo socioemocional, tan
          importante como el académico.
        </p>
      </div>

      <ul className={styles.grid}>
        {instrumentos.map((it) => (
          <li key={it.id} className={styles.item}>
            <span className={styles.icono} aria-hidden="true">
              <img loading="lazy" decoding="async" src={`${G}/${it.id}.svg`} alt="" width={it.icono.w} height={it.icono.h} />
            </span>
            <h3 className={styles.nombre}>{it.nombre}</h3>
            <p className={styles.texto}>{it.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
