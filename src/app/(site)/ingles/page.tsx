import type { Metadata } from "next";

import { InglesHero } from "@/components/ingles/InglesHero";
import { InvitacionSection } from "@/components/ingles/InvitacionSection";
import { OverviewSection } from "@/components/ingles/OverviewSection";
import { RecorridoSection } from "@/components/ingles/RecorridoSection";
import { RichmondSection } from "@/components/ingles/RichmondSection";
import { ValorSection } from "@/components/ingles/ValorSection";
import { montserrat } from "@/components/masterclass/fonts";
import { PageTransition } from "@/components/motion/PageTransition";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Inglés | Sumun + Richmond Solution",
  description:
    "El inglés como puente para oportunidades académicas y profesionales globales: Sumun y Richmond Solution, desde el aula hasta la vida profesional internacional.",
};

export default function Ingles() {
  return (
    <PageTransition>
      <main className={`relative flex-1 overflow-x-clip ${styles.main} ${montserrat.variable}`}>
        {/* Elementos 3D de vidrio que cruzan del bloque oscuro al de Richmond (coordenadas de página). */}
        <div className={styles.decor} aria-hidden="true">
          <div className={styles.decorStage}>
            <div className={styles.vidrioDerecho}>
              <div className={styles.vidrioInner}>
                <img loading="lazy" decoding="async" src="/images/banner/decorativo-3d.webp" alt="" />
              </div>
            </div>
            <div className={styles.vidrioIzquierdo}>
              <div className={styles.vidrioInner}>
                <img loading="lazy" decoding="async" src="/images/banner/decorativo-3d.webp" alt="" />
              </div>
            </div>
          </div>
        </div>

        <InglesHero />
        <OverviewSection />
        <ValorSection />
        <RichmondSection />
        <RecorridoSection />
        <InvitacionSection />
      </main>
    </PageTransition>
  );
}
