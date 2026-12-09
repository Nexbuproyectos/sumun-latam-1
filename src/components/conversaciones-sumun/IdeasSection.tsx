import { VideoCarrusel } from "./VideoCarrusel";
import styles from "./videoCarrusel.module.css";
import { ideas } from "./videos";

// Carrusel "Ideas que impulsan la evolución educativa" de sumunlatam.com/conversaciones-sumun.
export function IdeasSection() {
  return (
    <section className={styles.section} aria-labelledby="ideas-title">
      <div className={styles.content}>
        <h2 id="ideas-title" className={styles.title}>
          Ideas que impulsan la evolución educativa
        </h2>
        <VideoCarrusel tarjetas={ideas} />
      </div>
    </section>
  );
}
