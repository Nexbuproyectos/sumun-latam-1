import type { Metadata } from "next";

import { Destacadas } from "@/components/actualidad/Destacadas";
import { prensa, prensaDestacadas } from "@/components/actualidad/notas-data";
import { PrensaGrid } from "@/components/actualidad/PrensaGrid";
import { PageTransition } from "@/components/motion/PageTransition";

export const metadata: Metadata = {
  title: "Prensa | Sumun Latam",
  description: "Novedades, participaciones y menciones de Sumun en medios y eventos.",
};

// Réplica de sumunlatam.com/prensa con la estética del sitio nuevo.
export default function Prensa() {
  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip bg-fondo">
        <Destacadas notas={prensaDestacadas} titulo="Prensa" />
        <PrensaGrid notas={prensa} destacadas={prensaDestacadas} />
      </main>
    </PageTransition>
  );
}
