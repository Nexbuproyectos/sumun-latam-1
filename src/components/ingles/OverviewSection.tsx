import Image from "next/image";

import { radialSvg } from "@/components/shared/radialSvg";

import { PillarCard } from "./PillarCard";
import styles from "./overview.module.css";

const I = "/images/ingles";

const resultados = [
  { num: "01", color: "#2aa876", title: "Una experiencia global", text: "Una comunidad conectada con el mundo." },
  { num: "02", color: "#f15a2e", title: "Una mirada global del progreso", text: "El inglés se integra a la formación con visión global." },
  { num: "03", color: "#0088a8", title: "Decisiones con visión global", text: "Rutas según nivel, trayectoria y metas globales." },
];

// Velo radial de la foto (2096:6728): transparente al centro, blanco hacia los bordes.
const velo = radialSvg(
  500,
  621,
  "-9.9887e-15 44.634 -35.937 9.2181e-14 250 310.5",
  "<stop stop-color='rgba(217,217,217,0)' offset='0.4'/><stop stop-color='rgba(251,251,251,1)' offset='0.9'/>",
);

// "Ecosystem overview" (2096:6706): texto y tres resultados a la izquierda, tarjeta con foto a la derecha.
export function OverviewSection() {
  return (
    <section id="propuesta" className={styles.section} aria-labelledby="ingles-overview-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <div className={styles.text}>
            <h2 id="ingles-overview-title" className={styles.title}>
              No es una materia aislada. Es una herramienta que abre oportunidades globales.
            </h2>
            <div className={styles.body}>
              <p>
                Richmond Solution se incorpora a Sumun como una capa especializada que conecta
                objetivos lingüísticos, evidencias de desempeño y decisiones pedagógicas.
              </p>
              <p>
                La institución conserva una experiencia coherente mientras amplía su capacidad para
                preparar a cada estudiante para oportunidades académicas y profesionales
                internacionales.
              </p>
            </div>
          </div>

          <ul className={styles.resultados}>
            {resultados.map((r) => (
              <li key={r.num} className={styles.resultado}>
                <p className={styles.num} style={{ color: r.color }}>
                  {r.num}
                </p>
                <p className={styles.resultadoTitle}>{r.title}</p>
                <p className={styles.resultadoText}>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.card}>
          <div className={styles.foto} aria-hidden="true">
            <Image src={`${I}/familias.webp`} width={844} height={1264} sizes="626px" alt="" />
          </div>
          <div className={styles.velo} style={{ backgroundImage: velo }} aria-hidden="true" />
          <span className={styles.iconoGrande} aria-hidden="true">
            <img loading="lazy" decoding="async" src={`${I}/ic-user-love.svg`} alt="" />
          </span>
          <span className={styles.iconoChico} aria-hidden="true">
            <img loading="lazy" decoding="async" src={`${I}/ic-academic.svg`} alt="" />
          </span>
          <PillarCard
            className={styles.pilar}
            icon={`${I}/ic-route-2.svg`}
            title="Inteligencia curricular"
            text="Secuencias, objetivos y contenidos que se adaptan al contexto."
            boldText
          />
          <img loading="lazy" decoding="async" className={styles.puntos} src={`${I}/dots.svg`} alt="" width={65} height={13} aria-hidden="true" />
          <div className={styles.sombra} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
