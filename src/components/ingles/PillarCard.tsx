import styles from "./pillarCard.module.css";

type Props = {
  icon: string;
  title: string;
  text: string;
  /** Texto de la descripción en negrita (así está en "Inteligencia curricular"). */
  boldText?: boolean;
  className?: string;
};

// Tarjeta "Ecosystem pillar" de Figma: ícono en insignia celeste, título y descripción.
export function PillarCard({ icon, title, text, boldText = false, className = "" }: Props) {
  return (
    <div className={`${styles.card} ${className}`}>
      <span className={styles.badge} aria-hidden="true">
        <img loading="lazy" decoding="async" src={icon} alt="" width={17.52} height={17.52} />
      </span>
      <div className={styles.content}>
        <p className={styles.title}>{title}</p>
        <p className={`${styles.text} ${boldText ? styles.bold : ""}`}>{text}</p>
      </div>
    </div>
  );
}
