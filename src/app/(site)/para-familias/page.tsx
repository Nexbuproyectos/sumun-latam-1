import type { Metadata } from "next";

import { PageTransition } from "@/components/motion/PageTransition";
import { familias } from "@/components/publicos/datos";
import { PublicoPagina } from "@/components/publicos/PublicoPagina";

export const metadata: Metadata = {
  title: familias.metaTitulo,
  description: familias.metaDescripcion,
};

export default function ParaFamilias() {
  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip bg-fondo">
        <PublicoPagina datos={familias} />
      </main>
    </PageTransition>
  );
}
