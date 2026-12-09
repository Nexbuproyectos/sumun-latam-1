import { ActoresSection } from "@/components/home/ActoresSection";
import { AliadosSection } from "@/components/home/AliadosSection";
import { BannerSlider } from "@/components/home/BannerSlider";
import { CompromisoSection } from "@/components/home/CompromisoSection";
import { EquipoSection } from "@/components/home/EquipoSection";
import { EstudiantesSection } from "@/components/home/EstudiantesSection";
import { NovedadesSection } from "@/components/home/NovedadesSection";
import { PropuestaSection } from "@/components/home/PropuestaSection";
import { SerieSection } from "@/components/home/SerieSection";
import { TutorExtras } from "@/components/home/TutorExtras";
import { TutorSection } from "@/components/home/TutorSection";
import { PageTransition } from "@/components/motion/PageTransition";
import { defaultBannerSlides } from "@/sanity/lib/banner";

const TUTOR_LEAD =
  "Nuestro Tutor IA ofrece un acompañamiento personalizado 24/7, transformando la educación con inteligencia artificial que va más allá de respuestas simples. Fomenta el pensamiento crítico, la reflexión profunda y el autoaprendizaje, fortaleciendo el potencial de los estudiantes.";

// Home "Diciembre" (Figma TF1TyCWio2gR5pxy2lLAXO, 1190:2596).
// Maquetación con contenido local; la conexión a Sanity (getBannerSlides) se incorpora después.
export default function Home() {
  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip">
        <BannerSlider slides={defaultBannerSlides} />
        <PropuestaSection />
        <ActoresSection />
        <EstudiantesSection />
        <TutorSection lead={TUTOR_LEAD}>
          <TutorExtras />
        </TutorSection>
        <EquipoSection />
        <SerieSection />
        <NovedadesSection />
        <CompromisoSection />
        <AliadosSection />
      </main>
    </PageTransition>
  );
}
