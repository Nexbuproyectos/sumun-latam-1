import type { Metadata } from "next";

import { RecursosLibreria } from "@/components/actualidad/RecursosLibreria";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "Recursos | Sumun Latam",
  description:
    "Recursos gratuitos educativos: videos, guías, infografías e informes que acompañan a estudiantes, maestros y familias a ser su mejor versión.",
};

// Réplica de sumunlatam.com/recursos con la estética del sitio nuevo.
export default function Recursos() {
  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip bg-fondo">
        <RecursosLibreria />
      </main>
    </PageTransition>
  );
}
