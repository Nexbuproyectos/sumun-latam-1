"use client";

import Link from "next/link";
import { useState } from "react";

import { CulturaMockup, CurricularMockup, HighTechMockup } from "./PilaresMockups";
import styles from "./pilares.module.css";

type Pilar = {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
  text: string;
  link: { label: string; href: string };
  mockup: "high-tech" | "curricular" | "cultura";
};

// Orden y textos según los comentarios del cliente en Figma (Sumun – ext, octubre 2026):
// 1) Inteligencia curricular, 2) Menos pantallas, más tecnología, 3) Cultura de la evolución.
const pilares: Pilar[] = [
  {
    id: "curricular",
    label: "Inteligencia curricular",
    title: "Una arquitectura del aprendizaje donde nada es aleatorio.",
    text: "En Sumun abordamos el currículo como un sistema vivo, guiado por datos y orientado a resultados reales. Diseñamos trayectorias de aprendizaje basadas en microhabilidades que permiten comprender dónde está cada estudiante, cuál es su siguiente paso y cómo acompañar su evolución con evidencias. Con evaluación continua y entornos seguros, ayudamos a que cada estudiante avance con claridad, esfuerzo y dirección.",
    link: { label: "Conocer más sobre Inteligencia curricular", href: "/inteligencia-curricular" },
    mockup: "curricular",
  },
  {
    id: "high-tech",
    label: "Menos pantallas, más tecnología",
    title: "Convertimos los datos del aprendizaje en decisiones que generan mejores resultados.",
    text: "Utilizamos datos e inteligencia artificial para identificar avances, anticipar desafíos y acompañar mejores decisiones pedagógicas. Una tecnología al servicio del aprendizaje activo, el pensamiento crítico y la resolución de problemas, que trabaja para generar impactos reales en los logros de cada estudiante, sin aumentar el tiempo frente a las pantallas.",
    link: { label: "Conocer más sobre Menos pantallas, más tecnología", href: "/menos-pantallas-mas-tecnologia" },
    mockup: "high-tech",
  },
  {
    // En Figma este pilar no tiene diseño propio: visual armado con fotos e íconos de /cultura-de-la-evolucion.
    id: "cultura",
    label: "Cultura de la evolución",
    title: "Convertimos cada experiencia de aprendizaje en una oportunidad para avanzar.",
    text: "Nuestro enfoque se apoya en cuatro pilares que movilizan a toda la comunidad educativa: el esfuerzo como hábito, el impulso colectivo como motor, el balance emocional como base y la inspiración como horizonte. Así se generan entornos donde el aprendizaje cobra sentido y el crecimiento se vuelve una experiencia común.",
    link: { label: "Conocer más sobre Cultura de la evolución", href: "/cultura-de-la-evolucion" },
    mockup: "cultura",
  },
];

// La pestaña activa al cargar es "Inteligencia curricular", como en el diseño.
const DEFAULT_ACTIVE = 0;

export function PilaresSection() {
  const [active, setActive] = useState(DEFAULT_ACTIVE);
  const pilar = pilares[active];

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }
    event.preventDefault();
    const delta = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
    const next = (active + delta + pilares.length) % pilares.length;
    setActive(next);
    document.getElementById(`pilar-tab-${pilares[next].id}`)?.focus();
  }

  return (
    <section className={styles.section} aria-labelledby="pilares-title">
      <h2 id="pilares-title" className={styles.title}>
        Los pilares fundamentales para hackear la educación
      </h2>

      <div className={styles.card}>
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Pilares"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
        >
          {pilares.map((item, index) => {
            const isActive = index === active;
            return (
              <button
                key={item.id}
                id={`pilar-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="pilar-panel"
                tabIndex={isActive ? 0 : -1}
                className={isActive ? styles.tabActive : styles.tab}
                onClick={() => setActive(index)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          key={pilar.id}
          id="pilar-panel"
          role="tabpanel"
          aria-labelledby={`pilar-tab-${pilar.id}`}
          className={pilar.subtitle ? styles.panelConSubtitulo : styles.panel}
        >
          <div className={styles.copy}>
            <div className={styles.heading}>
              <h3 className={styles.panelTitle}>{pilar.title}</h3>
              {pilar.subtitle ? (
                <p className={styles.panelSubtitle}>{pilar.subtitle}</p>
              ) : null}
            </div>
            <p className={styles.panelText}>{pilar.text}</p>
          </div>
          <Link className={styles.link} href={pilar.link.href}>
            {pilar.link.label}
          </Link>
        </div>

        <div
          key={`${pilar.id}-mockup`}
          className={pilar.mockup === "high-tech" ? styles.visualHighTech : styles.visualCurricular}
        >
          {pilar.mockup === "high-tech" ? (
            <HighTechMockup />
          ) : pilar.mockup === "curricular" ? (
            <CurricularMockup />
          ) : (
            <CulturaMockup />
          )}
        </div>
      </div>
    </section>
  );
}
