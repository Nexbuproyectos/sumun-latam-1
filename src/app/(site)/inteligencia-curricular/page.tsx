import type { Metadata } from "next";

import { AsiSeVeSection } from "@/components/inteligencia/AsiSeVeSection";
import { HabilidadesSection } from "@/components/inteligencia/HabilidadesSection";
import { IcHero } from "@/components/inteligencia/IcHero";
import { MicroMacroSection } from "@/components/inteligencia/MicroMacroSection";
import { PasosSection } from "@/components/inteligencia/PasosSection";
import { PageTransition } from "@/components/motion/PageTransition";
import { RutaSection } from "@/components/inteligencia/RutaSection";

export const metadata: Metadata = {
  title: "Inteligencia curricular | Sumun Latam",
  description:
    "Convertimos el currículo en decisiones que impulsan el aprendizaje: competencias y habilidades traducidas en evidencias medibles.",
};

export default function InteligenciaCurricularPage() {
  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip">
        <IcHero />
        <HabilidadesSection />
        <PasosSection />
        <MicroMacroSection />
        <RutaSection />
        {/* El cliente pidió dejar "Así se ve" al final, como cierre de la página. */}
        <AsiSeVeSection />
      </main>
    </PageTransition>
  );
}
