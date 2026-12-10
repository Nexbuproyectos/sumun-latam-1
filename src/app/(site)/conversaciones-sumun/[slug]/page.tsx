import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NotaPagina } from "@/components/conversaciones-sumun/NotaPagina";
import { notaPorSlug, notas } from "@/components/conversaciones-sumun/notas";
import { PageTransition } from "@/components/motion/PageTransition";

type Props = { params: Promise<{ slug: string }> };

// Notas de Conversaciones Sumun (antes enlazaban a sumunlatam.com). Todas se generan en el build.
export const dynamicParams = false;

export function generateStaticParams() {
  return notas.map((nota) => ({ slug: nota.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const nota = notaPorSlug(slug);
  if (!nota) {
    return {};
  }
  return {
    title: `${nota.titulo} | Conversaciones Sumun`,
    description: nota.resumen,
  };
}

export default async function NotaConversaciones({ params }: Props) {
  const { slug } = await params;
  const nota = notaPorSlug(slug);
  if (!nota) {
    notFound();
  }

  return (
    <PageTransition>
      <main className="relative flex-1 overflow-x-clip bg-fondo">
        <NotaPagina nota={nota} />
      </main>
    </PageTransition>
  );
}
