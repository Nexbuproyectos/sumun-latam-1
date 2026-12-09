import Link from "next/link";

import styles from "./tutorExtras.module.css";
import { TUTOR_IA_DEMO_URL } from "@/components/tutor-ia/links";

const P = "/images/home/acompanamos";
const T = "/images/home/tutor-personal";

const materias = [
  { pct: "90%", nombre: "Ciencias Naturales", top: 227.65, texto: 85.08, tile: "tileCeleste", icono: "ic-libro.svg", w: 36.2707, h: 36.2707, icLeft: 25.07, icTop: 29.19 },
  { pct: "80%", nombre: "Ciencias sociales", top: 328.82, texto: 88.53, tile: "tileVerde", icono: "ic-atomo.svg", w: 30.0259, h: 30.0273, icLeft: 28.77, icTop: 32.66 },
  { pct: "78%", nombre: "Matemáticas", top: 430, texto: 95.43, tile: "tileNaranja", icono: "ic-mate.svg", w: 33.9957, h: 33.9957, icLeft: 26.62, icTop: 28.7 },
] as const;

/* Perfil del estudiante (Figma 1190:4179, 529 × 645). */
function TutorMockup() {
  return (
    <div className={styles.perfil} aria-hidden="true">
      <span className={styles.telefono} />
      <span className={styles.notch} />
      <p className={styles.nombre}>Jazmín González</p>
      <p className={styles.id}>ID 531-345</p>

      <span className={styles.foto}>
        <span className={styles.fotoInterna}>
          <img loading="lazy" decoding="async" src={`${T}/estudiante.webp`} alt="" />
        </span>
      </span>

      <span className={styles.pestanas}>
        <span style={{ left: 0 }}>Progresos</span>
        <span style={{ left: 84.68 }}>Resumen</span>
        <span style={{ left: 164.02 }}>Notas</span>
      </span>

      <span className={styles.anillo}>
        <img loading="lazy" decoding="async" src={`${T}/anillo.webp`} alt="" width={380.834} height={360.67} />
      </span>
      <span className={styles.brilloAnillo} />
      <span className={styles.asistencia}>
        <span className={styles.asistenciaNum}>35/45</span>
        <span className={styles.asistenciaLabel}>Asistencia</span>
      </span>

      {materias.map((m) => (
        <span key={m.nombre} className={styles.materia} style={{ top: m.top }}>
          <span className={`${styles.tile} ${styles[m.tile]}`} />
          <img
            src={`${T}/${m.icono}`}
            alt=""
            width={m.w}
            height={m.h}
            className={styles.materiaIcono}
            style={{ left: m.icLeft, top: m.icTop }}
          />
          <span className={styles.materiaPct} style={{ left: m.texto }}>{m.pct}</span>
          <span className={styles.materiaNombre} style={{ left: m.texto }}>{m.nombre}</span>
        </span>
      ))}
    </div>
  );
}

/**
 * Bloques que continúan la sección del Tutor IA en el home (Figma "Home Diciembre", 1190:2823):
 * "Un tutor personal para cada estudiante" y "No implementas Sumun solo".
 */
export function TutorExtras() {
  return (
    <>
      <div className={styles.personal}>
        <div className={styles.mockup}>
          <TutorMockup />
        </div>

        <div className={styles.copy}>
          <h3 className={styles.title}>Un tutor personal para cada estudiante.</h3>
          <p className={styles.text}>
            La tutoría uno a uno funciona, pero no escala. Nuestro Tutor IA
            ofrece un acompañamiento personalizado 24/7, con inteligencia
            artificial pedagógica que va más allá de respuestas simples: fomenta
            el pensamiento crítico, la reflexión profunda y el autoaprendizaje.
          </p>
          <div className={styles.botones}>
            <Link href="/tutor-ia" className={`${styles.boton} ${styles.botonOscuro}`}>
              Conoce el Tutor IA
            </Link>
            <a
              href={TUTOR_IA_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.boton} ${styles.botonClaro}`}
            >
              Ver demo IA
            </a>
          </div>
        </div>
      </div>

      <div className={styles.acompanamos}>
        <div className={styles.copyAcompanamos}>
          <h3 className={styles.title}>No implementas Sumun solo.</h3>
          <p className={styles.text}>
            Un consultor de éxito en tu institución, especialistas por nivel, un
            embajador de tu equipo y soporte 24/7 para directivos y docentes.
          </p>
          <div className={styles.botones}>
            {/* TODO: enlazar a una página de acompañamiento cuando exista; por ahora, el equipo. */}
            <Link href="/identidad#equipo" className={`${styles.boton} ${styles.botonOscuro}`}>
              Conoce cómo acompañamos
            </Link>
          </div>
        </div>

        {/* Composición 1190:4147 (618 × 696). */}
        <div className={styles.composicion} aria-hidden="true">
          <span className={styles.sombra} />
          <img className={styles.aro} src={`${P}/aro.svg`} alt="" width={351.981} height={351.981} />

          <span className={`${styles.avatar} ${styles.avatarGrande}`}>
            <span className={styles.avatarFoto}>
              <img
                loading="lazy"
                decoding="async"
                src={`${P}/consultor-1.webp`}
                alt=""
                className={styles.fotoRecorte}
              />
            </span>
          </span>
          <span className={`${styles.avatar} ${styles.avatarChico}`}>
            <span className={styles.avatarFoto}>
              <img
                loading="lazy"
                decoding="async"
                src={`${P}/consultor-2.webp`}
                alt=""
                className={styles.fotoCubre}
              />
            </span>
          </span>

          <span className={`${styles.chip} ${styles.chipPreparar}`}>
            <img src={`${P}/ic-dibujar.svg`} alt="" width={22.473} height={22.473} />
            Preparar ejercicio para Pablo
          </span>
          <span className={`${styles.chip} ${styles.chipAyuda}`}>
            <span className={styles.icMano}>
              <img src={`${P}/ic-mano.svg`} alt="" width={21.4298} height={25.9724} />
            </span>
            Ayúdame
          </span>
          <span className={`${styles.chip} ${styles.chipPregunta}`}>
            <img src={`${P}/ic-ia.svg`} alt="" width={25.3918} height={25.3918} />
            ¿En qué te puedo ayudar?
          </span>
        </div>
      </div>

      <span className={styles.fundido} aria-hidden="true" />
    </>
  );
}
