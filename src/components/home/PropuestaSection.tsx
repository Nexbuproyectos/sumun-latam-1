"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import styles from "./propuesta.module.css";

type Pilar = {
  id: string;
  eyebrow: string;
  title: string;
  text: React.ReactNode;
  cta: { label: string; href: string };
  // Alto de la línea vertical cuando el pilar está inactivo (valores del diseño).
  lineHeight: number;
};

// Figma "Home Diciembre" (1190:2631): textos y botones según las notas del diseño.
const pilares: Pilar[] = [
  {
    id: "habitos",
    eyebrow: "Cultura",
    title: "Hábitos",
    text: "Rituales y herramientas para un compromiso de crecimiento. Hábitos positivos que el estudiante asume como una cultura propia y no como respuesta a un impulso autoritario. Hábitos que llevan a resultados.",
    cta: { label: "Conoce Cultura de la evolución", href: "/cultura-de-la-evolucion" },
    lineHeight: 267,
  },
  {
    id: "data",
    eyebrow: "Menos pantallas, más tecnología",
    title: "Data",
    text: "Monitoreo sin dependencia del dispositivo. Directores y docentes tienen como aliado un sistema de seguimiento de intereses y habilidades que usa la tecnología desde un lado más humano.",
    cta: { label: "Conoce Menos pantallas, más tecnología", href: "/menos-pantallas-mas-tecnologia" },
    lineHeight: 267,
  },
  {
    id: "resultados",
    eyebrow: "Inteligencia curricular",
    title: "Resultados",
    text: "Arquitectura del aprendizaje donde nada es aleatorio. No es solo cuestión de un aprendizaje por competencias: apostamos por empoderar al estudiante a través de la metacognición, la autoconciencia y la autonomía.",
    cta: { label: "Conoce Inteligencia curricular", href: "/inteligencia-curricular" },
    lineHeight: 285,
  },
];

export function PropuestaSection() {
  const [active, setActive] = useState(0);

  return (
    <section className={styles.section} aria-labelledby="propuesta-title">
      <div className={styles.stage}>
        <div className={styles.intro}>
          <h2 id="propuesta-title" className={styles.title}>
            Piel de papel y corazón digital.
          </h2>
          <p className={styles.lead}>
            Sumun es el ecosistema educativo que impulsa la evolución del
            aprendizaje con conciencia. Por fuera, el texto impreso que
            estudiantes y docentes conocen. Por dentro, datos e inteligencia
            artificial que personalizan la trayectoria de cada estudiante.
          </p>
        </div>

        <div className={styles.pilares} role="tablist" aria-label="Pilares">
          {pilares.map((pilar, index) => {
            const isActive = index === active;

            return (
              <div
                key={pilar.id}
                className={isActive ? styles.pilarActive : styles.pilar}
              >
                <span
                  className={styles.line}
                  style={{ height: isActive ? 307 : pilar.lineHeight }}
                  aria-hidden="true"
                />
                <div className={styles.pilarBody}>
                  <button
                    type="button"
                    role="tab"
                    id={`pilar-${pilar.id}`}
                    aria-selected={isActive}
                    aria-controls={`pilar-${pilar.id}-panel`}
                    className={styles.pilarHead}
                    onClick={() => setActive(index)}
                  >
                    <span className={styles.eyebrow}>{pilar.eyebrow}</span>
                    <span className={styles.pilarTitle}>{pilar.title}</span>
                  </button>
                  <div
                    id={`pilar-${pilar.id}-panel`}
                    role="tabpanel"
                    aria-labelledby={`pilar-${pilar.id}`}
                    hidden={!isActive}
                    className={styles.pilarPanel}
                  >
                    <p className={styles.pilarText}>{pilar.text}</p>
                    <Link href={pilar.cta.href} className={styles.pilarCta}>
                      {pilar.cta.label}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.ola} aria-hidden="true" data-parallax="slow">
          <Image
            src="/images/propuesta/ola.png"
            alt=""
            width={4096}
            height={2215}
            sizes="(min-width: 1100px) 173vw, 230vw"
          />
        </div>
      </div>
    </section>
  );
}
