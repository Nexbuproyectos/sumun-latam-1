"use client";

import { useRef } from "react";

import styles from "./preguntas.module.css";
import { useAlLlegar } from "./useAlLlegar";

const items = [
  {
    title: "Aprendizaje impulsado por preguntas",
    paragraphs: [
      "Técnica pedagógica que fomenta el aprendizaje activo y el pensamiento crítico mediante el uso de preguntas guiadas y reflexivas, en lugar de proporcionar respuestas directas.",
      "Se enfoca en descomponer temas complejos en pasos accesibles y comprensibles. Se adapta a los distintos niveles de desarrollo, estilos de aprendizaje y ritmos individuales.",
    ],
  },
  // Textos de sumunlatam.com/demo-ia.
  {
    title: "Uso exclusivo pedagógico: la verdadera IA educativa",
    paragraphs: [
      "Tutor IA con filtro académico y capa editorial diseñados para entregar respuestas y contenido rigurosamente educativos, que asegura precisión conceptual y alineación curricular.",
      "Garantizamos que el Tutor IA sea una herramienta confiable y segura, enfocada en la calidad educativa. Se prioriza la profundidad del aprendizaje, el pensamiento crítico y la comprensión significativa.",
    ],
  },
  {
    title: "Seguridad y trazabilidad: Confianza y control",
    paragraphs: [
      "Los maestros pueden revisar la analítica agrupada y particular sobre las interacciones de la IA con los estudiantes. Además, las familias pueden revisar las conversaciones y métricas de su niño.",
      "La herramienta protege la integridad del proceso educativo, evitando desinformación o usos inapropiados.",
    ],
  },
  {
    title: "Disponible en todas las áreas: Apoyo integral",
    paragraphs: [
      "Los estudiantes acceden a apoyo en Matemáticas, Lengua, Ciencias Naturales y Sociales.",
      "Ejercicios y evaluaciones adaptados a la mejor forma de aprender por área.",
    ],
  },
  {
    title: "Personalización y adaptación a necesidades especiales",
    paragraphs: [
      "Cada conversación se personaliza a las necesidades de los estudiantes, pudiendo adaptar a niños con ADHD, Autismo y otras neurodiversidades.",
      "Brinda herramientas a padres y maestros cuando necesitan apoyar a los estudiantes.",
    ],
  },
];

export function PreguntasSection() {
  const sectionRef = useRef<HTMLElement>(null);

  // El primer ítem se abre (animado) cuando la sección entra en pantalla.
  useAlLlegar(sectionRef, (section) => {
    const primero = section.querySelector("details");
    if (primero) {
      primero.open = true;
    }
  });

  return (
    <section ref={sectionRef} className={styles.section}>
      {/* Acordeón nativo: `name` compartido hace que solo quede uno abierto. */}
      <div className={styles.list}>
        {items.map((item) => (
          <details
            key={item.title}
            name="tutor-ia-caracteristicas"
            className={styles.item}
          >
            <summary className={styles.summary}>
              <img loading="lazy" decoding="async"
                className={styles.arrow}
                src="/images/tutor-ia/flecha.svg"
                alt=""
                width={36}
                height={36}
              />
              {item.title}
            </summary>
            {item.paragraphs.map((text) => (
              <p key={text} className={styles.text}>
                {text}
              </p>
            ))}
          </details>
        ))}
      </div>

      <div className={styles.video}>
        <video
          src="/videos/tutor-ia.mp4"
          poster="/images/tutor-ia/video-poster.jpg"
          width={640}
          height={1056}
          autoPlay
          muted
          loop
          playsInline
          aria-label="Demostración del Tutor IA"
        />
      </div>
    </section>
  );
}
