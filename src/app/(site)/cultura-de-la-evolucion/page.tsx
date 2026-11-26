import type { Metadata } from "next";

import { CulturaCardsSection } from "@/components/cultura/CulturaCardsSection";
import { CulturaHero } from "@/components/cultura/CulturaHero";
import { CulturasSection } from "@/components/cultura/CulturasSection";
import { FranjaSection } from "@/components/cultura/FranjaSection";
import { GardenSection } from "@/components/cultura/GardenSection";
import { PasoAPasoSection } from "@/components/cultura/PasoAPasoSection";
import { HabilidadesSection } from "@/components/inteligencia/HabilidadesSection";
import { PageTransition } from "@/components/motion/PageTransition";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Cultura de la evolución | Sumun Latam",
  description:
    "La cultura Sumun reconoce que la escuela es un tejido de relaciones vivas entre maestros, estudiantes, familias y directivos.",
};

export default function CulturaPage() {
  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip">
        <CulturaHero />
        {/* Pedido del cliente: las 4 culturas van justo después del hero, porque son la base. */}
        <CulturasSection />
        <HabilidadesSection
          className={styles.habilidades}
          title="La evolución ocurre cuando toda la comunidad crece en la misma dirección."
          boxTitle="Cómo entendemos la evolución"
          items={[
            { text: "Piensa", detail: "Procesos cognitivos." },
            { text: "Aprende y progresa", detail: "Logros de aprendizaje." },
            { text: "Siente y se regula", detail: "Bienestar y desarrollo socioemocional." },
            { text: "Actúa con propósito", detail: "Autonomía, liderazgo y proyecto de vida." },
          ]}
          sinSumun={null}
        />
        {/* En Figma va acá; un comentario del cliente sugiere que podría ser de Menos pantallas (validar con Milan). */}
        <GardenSection />
        <FranjaSection />
        <CulturaCardsSection />
        <PasoAPasoSection />
      </main>
    </PageTransition>
  );
}
