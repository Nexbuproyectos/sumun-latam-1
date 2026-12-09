import type { Metadata } from "next";

import { PageTransition } from "@/components/motion/PageTransition";
import { directivos } from "@/components/publicos/datos";
import { PublicoPagina } from "@/components/publicos/PublicoPagina";

export const metadata: Metadata = {
  title: directivos.metaTitulo,
  description: directivos.metaDescripcion,
};

export default function ParaDirectivos() {
  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip bg-fondo">
        <PublicoPagina datos={directivos} />
      </main>
    </PageTransition>
  );
}
