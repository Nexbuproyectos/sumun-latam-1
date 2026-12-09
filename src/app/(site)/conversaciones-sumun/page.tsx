import { ArticulosSection } from "@/components/conversaciones-sumun/ArticulosSection";
import { FiltrosSection } from "@/components/conversaciones-sumun/FiltrosSection";
import { HeroSection } from "@/components/conversaciones-sumun/HeroSection";
import { IdeasSection } from "@/components/conversaciones-sumun/IdeasSection";
import { NovedadesSection } from "@/components/conversaciones-sumun/NovedadesSection";
import { ProtagonistasSection } from "@/components/conversaciones-sumun/ProtagonistasSection";
import { PageTransition } from "@/components/motion/PageTransition";

export default function ConversacionesSumun() {
  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip">
        <HeroSection />
        <ProtagonistasSection />
        <NovedadesSection />
        <FiltrosSection />
        <IdeasSection />
        <ArticulosSection />
      </main>
    </PageTransition>
  );
}
