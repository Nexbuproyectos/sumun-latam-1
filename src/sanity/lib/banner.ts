import type { PortableTextBlock } from "@portabletext/react";
import type { SanityImageSource } from "@sanity/image-url";

import { client } from "./client";
import { urlFor } from "./image";

export type BannerSlide = {
  id: string;
  title: PortableTextBlock[];
  text: PortableTextBlock[];
  buttonLabel: string;
  buttonHref: string;
  imageUrl: string;
  imageAlt: string;
  backgroundUrl?: string;
  // Texto chico arriba del título (p. ej. "Comunidad directiva Sumun").
  eyebrow?: string;
  // Slides con una foto que ocupa todo el banner (los del sitio actual), en vez de la composición niño + anillo.
  fullImage?: { desktop: string; mobile: string; alt: string };
  // Título y bajada largos: en escritorio el texto arranca más arriba y el título es más chico.
  compact?: boolean;
  // Portada del home (Figma "Home Diciembre"): título de 50px, bajada en negrita y botón principal oscuro.
  hero?: boolean;
  // Segundo botón, con el estilo claro (p. ej. "Cómo funciona").
  secondaryButton?: { label: string; href: string };
};

const fallbackImage = "/images/banner/nino.webp";
const fallbackBackground = "/images/banner/anillo.webp";

function block(
  key: string,
  children: { key: string; text: string; marks?: string[] }[],
): PortableTextBlock {
  return {
    _type: "block",
    _key: key,
    style: "normal",
    markDefs: [],
    children: children.map((child) => ({
      _type: "span",
      _key: child.key,
      text: child.text,
      marks: child.marks ?? [],
    })),
  };
}

export const defaultBannerSlides: BannerSlide[] = [
  {
    id: "ecosistema",
    title: [block("title", [{ key: "a", text: "El ecosistema educativo que une libros, datos e IA para que cada estudiante aprenda más." }])],
    text: [
      block("text", [
        {
          key: "a",
          text: "Para instituciones que buscan mejores resultados: claridad para directivos, tiempo para docentes, autonomía para estudiantes y confianza para las familias.",
        },
      ]),
    ],
    hero: true,
    // TODO: el diseño no indica a dónde lleva "Agenda una demo"; por ahora, al diagnóstico de IA.
    buttonLabel: "Agenda una demo",
    buttonHref: "/diagnostico",
    secondaryButton: { label: "Cómo funciona", href: "/vision-general" },
    imageUrl: fallbackImage,
    imageAlt: "",
    backgroundUrl: fallbackBackground,
  },
];

type SanitySlide = {
  _key: string;
  buttonLabel?: string;
  buttonHref?: string;
  title?: PortableTextBlock[];
  text?: PortableTextBlock[];
  image?: SanityImageSource & { alt?: string; asset?: { _ref?: string } };
};

type HomeBanner = {
  banner?: SanitySlide[];
};

const bannerQuery = `*[_id == "home"][0]{
  banner[]{
    _key,
    buttonLabel,
    buttonHref,
    title,
    text,
    image
  }
}`;

export async function getBannerSlides(): Promise<BannerSlide[]> {
  try {
    const home = await client.fetch<HomeBanner | null>(bannerQuery);
    const slides = home?.banner?.filter((slide) => slide.title && slide.text) ?? [];

    if (slides.length === 0) {
      return defaultBannerSlides;
    }

    return slides.map((slide) => ({
      id: slide._key,
      title: slide.title ?? [],
      text: slide.text ?? [],
      buttonLabel: slide.buttonLabel || "Conoce la marca",
      buttonHref: slide.buttonHref || "#",
      imageUrl: slide.image?.asset
        ? urlFor(slide.image).width(1608).auto("format").url()
        : fallbackImage,
      imageAlt: slide.image?.alt || "",
    }));
  } catch {
    return defaultBannerSlides;
  }
}
