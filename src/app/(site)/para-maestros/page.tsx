import type { Metadata } from "next";

import { PageTransition } from "@/components/motion/PageTransition";
import { maestros } from "@/components/publicos/datos";
import { PublicoPagina } from "@/components/publicos/PublicoPagina";

export const metadata: Metadata = {
  title: maestros.metaTitulo,
  description: maestros.metaDescripcion,
};

export default function ParaMaestros() {
  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip bg-fondo">
        <PublicoPagina datos={maestros} />
      </main>
    </PageTransition>
  );
}
