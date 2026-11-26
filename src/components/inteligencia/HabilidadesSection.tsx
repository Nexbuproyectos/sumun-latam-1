import styles from "./habilidades.module.css";

// detail: bajada chica debajo del texto (p. ej. "Piensa" → "Procesos cognitivos.").
type Item = { text: string; bold?: boolean; detail?: string };

// Textos de Inteligencia Curricular (comentarios del cliente en Figma, octubre 2026).
const conIc: Item[] = [
  { text: "El aprendizaje se organiza en habilidades." },
  { text: "La evidencia se genera continuamente.", bold: true },
  { text: "Las brechas se identifican temprano." },
  { text: "Las decisiones se respaldan con datos.", bold: true },
  { text: "Cada estudiante avanza con mayor claridad." },
];

const sinIc = [
  "El currículo se centra en contenidos.",
  "La evaluación ocurre al final.",
  "Las dificultades aparecen demasiado tarde.",
  "Las decisiones se basan en percepciones.",
];

type Props = {
  title?: string;
  boxTitle?: string;
  items?: Item[];
  sinTitle?: string;
  /** null: sin la tarjeta de vidrio (en Cultura su contenido pasó a la tarjeta principal). */
  sinSumun?: string[] | null;
  className?: string;
  // En Menos pantallas la tarjeta "Sin Sumun" es más ancha (784px) porque sus textos son largos.
  wideSinSumun?: boolean;
};

// Bloque compartido por Inteligencia Curricular, Cultura de la evolución y Menos pantallas
// (cambian los textos).
export function HabilidadesSection({
  title = "De los contenidos a la evolución",
  boxTitle = "Con Inteligencia Curricular",
  items = conIc,
  sinTitle = "Sin Inteligencia Curricular",
  sinSumun = sinIc,
  className,
  wideSinSumun = false,
}: Props) {
  const denso = items.length > 3;
  const sinClass = [styles.sinSumun, wideSinSumun ? styles.sinSumunWide : "", sinSumun && sinSumun.length > 3 ? styles.sinSumunLarga : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={className ? `${styles.section} ${className}` : styles.section}
      aria-labelledby="habilidades-title"
    >
      <div className={sinSumun ? styles.stage : `${styles.stage} ${styles.stageSinVidrio}`}>
        <h2 id="habilidades-title" className={styles.title}>
          {title}
        </h2>

        <img loading="lazy" decoding="async"
          className={styles.corazon}
          data-parallax="slow"
          src="/images/inteligencia/corazon.webp"
          alt=""
          width={376}
          height={333}
          aria-hidden="true"
        />

        <div className={styles.cultura}>
          <h3 className={styles.culturaTitle}>{boxTitle}</h3>
          <ul className={denso ? `${styles.culturaList} ${styles.culturaListDensa}` : styles.culturaList}>
            {items.map((item) => (
              <li
                key={item.text}
                className={item.bold ? styles.culturaItemBold : styles.culturaItem}
              >
                {item.detail ? (
                  <span className={styles.culturaItemStack}>
                    <span className={styles.culturaItemTitulo}>{item.text}</span>
                    <span className={styles.culturaItemDetalle}>{item.detail}</span>
                  </span>
                ) : (
                  item.text
                )}
              </li>
            ))}
          </ul>
        </div>

        {sinSumun ? (
          <div className={sinClass}>
            <h3 className={styles.sinTitle}>{sinTitle}</h3>
            <ul className={styles.sinList}>
              {sinSumun.map((item) => (
                <li key={item}>
                  <img loading="lazy" decoding="async" src="/images/inteligencia/icon-x.svg" alt="" width={24} height={24} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
