import type { Metadata } from "next";

import { Destacadas } from "@/components/actualidad/Destacadas";
import { noticias, noticiasDestacadas } from "@/components/actualidad/notas-data";
import { NoticiasGrid } from "@/components/actualidad/NoticiasGrid";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "Noticias | Sumun Latam",
  description: "Las últimas novedades, proyectos y avances de Sumun en educación y tecnología.",
};

// Réplica de sumunlatam.com/noticias con la estética del sitio nuevo.
export default function Noticias() {
  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip bg-fondo">
        <Destacadas notas={noticiasDestacadas} titulo="Noticias" />
        <NoticiasGrid notas={noticias} destacadas={noticiasDestacadas} />
      </main>
    </PageTransition>
  );
}
