"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import styles from "./heroCarrusel.module.css";

const SITIO = "https://sumunlatam.com";

type SlideVideo = {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  text: string;
  cta: string;
  href: string;
  video: string;
  videoMovil: string;
};

// Banners con video de sumunlatam.com/conversaciones-sumun, en el mismo orden.
const slides: SlideVideo[] = [
  {
    id: "ideas",
    title: "Ideas que impulsan la evolución educativa",
    text: "Conversaciones Sumun es un espacio de diálogo con quienes desafían las certezas, cuestionan las modas y aportan nuevas perspectivas para comprender la educación e impulsar su evolución.",
    cta: "Ver especial",
    href: `${SITIO}/ideas-que-impulsan-la-evolucion-educativa/`,
    video: "/videos/conversaciones/ideas.mp4",
    videoMovil: "/videos/conversaciones/ideas.mp4",
  },
  {
    id: "padres-hijos-ia",
    eyebrow: "SUMUN Talks",
    title: "Padres, hijos e Inteligencia Artificial",
    subtitle: "¿Cómo encontrar el equilibrio?",
    text: "En esta edición de Sumun Talks, vivimos una conversación única y transgeneracional entre Cristóbal Cobo, experto en tecnología educativa, Johana Hernandez, madre y representante de familias, y Josué Arias, un joven divulgador ambiental de 12 años que nos sorprende con su visión sobre valores, errores y aprendizaje.",
    cta: "Ver Sumun Talks",
    href: `${SITIO}/sumun-talks-padres-hijos-e-inteligencia-artificial-como-encontrar-el-equilibrio/`,
    video: "/videos/conversaciones/padres-hijos-ia.mp4",
    videoMovil: "/videos/conversaciones/padres-hijos-ia-movil.mp4",
  },
  {
    id: "rol-del-maestro",
    eyebrow: "SUMUN Talks",
    title: "El rol del maestro en la personalización del aprendizaje",
    text: "¿Cómo transformar la educación en la era de la inteligencia artificial? En esta edición de Sumun Talks, Cristóbal Cobo, experto en tecnología educativa, conversa sobre los retos y oportunidades que enfrentan las escuelas y los maestros frente a la innovación digital.",
    cta: "Ver Sumun Talks",
    href: `${SITIO}/sumun-talks-el-rol-del-maestro-en-la-personalizacion-del-aprendizaje-cristobal-cobo/`,
    video: "/videos/conversaciones/rol-del-maestro.mp4",
    videoMovil: "/videos/conversaciones/rol-del-maestro-movil.mp4",
  },
];

const TOTAL = slides.length + 1;
// La portada queda un poco menos que los videos, que necesitan tiempo para leerse.
const DURACION_PORTADA = 7000;
const DURACION_VIDEO = 10000;

type Props = {
  // Primer slide: el hero de Figma, sin cambios.
  portada: ReactNode;
};

export function HeroCarrusel({ portada }: Props) {
  const [activo, setActivo] = useState(0);
  const [pausado, setPausado] = useState(false);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  // Avance automático; se frena con el mouse encima, con foco adentro o con movimiento reducido.
  useEffect(() => {
    if (pausado || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setTimeout(
      () => setActivo((a) => (a + 1) % TOTAL),
      activo === 0 ? DURACION_PORTADA : DURACION_VIDEO,
    );
    return () => window.clearTimeout(id);
  }, [activo, pausado]);

  // Solo se reproduce el video visible; los demás quedan en pausa.
  useEffect(() => {
    videos.current.forEach((video, i) => {
      if (!video) {
        return;
      }
      if (i + 1 === activo) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activo]);

  const siguiente = (activo + 1) % TOTAL;

  return (
    <section
      className={styles.carrusel}
      aria-roledescription="carrusel"
      aria-label="Destacados de Conversaciones Sumun"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setPausado(false);
        }
      }}
    >
      <div
        className={activo === 0 ? `${styles.slide} ${styles.slideActivo}` : styles.slide}
        aria-hidden={activo !== 0}
        inert={activo !== 0}
      >
        {portada}
      </div>

      {slides.map((slide, i) => {
        const indice = i + 1;
        const visible = indice === activo;
        return (
          <div
            key={slide.id}
            className={visible ? `${styles.slide} ${styles.slideVideo} ${styles.slideActivo}` : `${styles.slide} ${styles.slideVideo}`}
            aria-hidden={!visible}
            inert={!visible}
          >
            <video
              ref={(el) => {
                videos.current[i] = el;
              }}
              className={styles.video}
              muted
              loop
              playsInline
              // Se descarga el visible y el que sigue; el resto espera su turno.
              preload={visible || indice === siguiente ? "auto" : "none"}
              aria-hidden="true"
            >
              <source src={slide.videoMovil} type="video/mp4" media="(max-width: 700px)" />
              <source src={slide.video} type="video/mp4" />
            </video>

            <div className={styles.texts}>
              <img
                className={styles.logo}
                src="/images/conversaciones-sumun/logo-conversaciones.webp"
                alt="Conversaciones | Sumun"
                width={500}
                height={41.69}
              />
              {slide.eyebrow ? <p className={styles.eyebrow}>{slide.eyebrow}</p> : null}
              <h2 className={styles.title}>{slide.title}</h2>
              {slide.subtitle ? <p className={styles.subtitle}>{slide.subtitle}</p> : null}
              <p className={styles.text}>{slide.text}</p>
              <a className={styles.cta} href={slide.href} target="_blank" rel="noopener noreferrer">
                {slide.cta}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        );
      })}

      <div className={styles.indicadores}>
        {Array.from({ length: TOTAL }, (_, i) => (
          <button
            key={i}
            type="button"
            className={i === activo ? `${styles.indicador} ${styles.indicadorActivo}` : styles.indicador}
            aria-label={`Ir a la diapositiva ${i + 1} de ${TOTAL}`}
            aria-current={i === activo}
            onClick={() => setActivo(i)}
          />
        ))}
      </div>
    </section>
  );
}
