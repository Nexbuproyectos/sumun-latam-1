import type { Metadata } from "next";

import { FiltrosSection } from "@/components/conversaciones-sumun/FiltrosSection";
import { HeroSection } from "@/components/conversaciones-sumun/HeroSection";
import { IdeasSection } from "@/components/conversaciones-sumun/IdeasSection";
import { NovedadesSection } from "@/components/conversaciones-sumun/NovedadesSection";
import { ProtagonistasSection } from "@/components/conversaciones-sumun/ProtagonistasSection";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "Conversaciones Sumun | Sumun Latam",
  description: "Ideas, experiencias y nuevas miradas para conversar sobre el presente y futuro de la educación.",
};

export default function ConversacionesSumun() {
  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip">
        <HeroSection />
        <ProtagonistasSection />
        <NovedadesSection />
        <FiltrosSection />
        <IdeasSection />
      </main>
    </PageTransition>
  );
}
