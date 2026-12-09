import type { Metadata } from "next";

import { PageTransition } from "@/components/motion/PageTransition";
import { estudiantes } from "@/components/publicos/datos";
import { PublicoPagina } from "@/components/publicos/PublicoPagina";

export const metadata: Metadata = {
  title: estudiantes.metaTitulo,
  description: estudiantes.metaDescripcion,
};

export default function ParaEstudiantes() {
  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip bg-fondo">
        <PublicoPagina datos={estudiantes} />
      </main>
    </PageTransition>
  );
}
