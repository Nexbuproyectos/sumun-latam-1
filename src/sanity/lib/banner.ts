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
    id: "lideramos",
    title: [
      block("title", [
        { key: "a", text: "Lideramos " },
        {
          key: "b",
          text: "la (r)evolución del aprendizaje ",
          marks: ["strong"],
        },
        { key: "c", text: "para alcanzar la mejor versión" },
      ]),
    ],
    text: [
      block("text", [
        { key: "a", text: "Sumun ", marks: ["strong"] },
        { key: "b", text: "es el ecosistema educativo con " },
        { key: "c", text: "piel de papel y corazón digital ", marks: ["strong"] },
        { key: "d", text: "que impulsa la evolución del aprendizaje con conciencia. Integramos inteligencia curricular, menos pantallas, más tecnología y una cultura de la evolución para potenciar los logros de cada estudiante y acercarlo cada día a su " },
        { key: "e", text: "mejor versión.", marks: ["strong"] },
      ]),
    ],
    compact: true,
    buttonLabel: "Conoce la marca",
    buttonHref: "/identidad",
    imageUrl: fallbackImage,
    imageAlt: "",
    backgroundUrl: fallbackBackground,
  },
  // Slides del banner de sumunlatam.com.
  {
    id: "conversaciones-luri",
    eyebrow: "Conversaciones Sumun",
    title: [block("title", [{ key: "a", text: "¿La innovación educativa nos está alejando de lo esencial?" }])],
    text: [block("text", [{ key: "a", text: "En este primer episodio de Conversaciones SUMUN, Ernesto Núñez conversa con Gregorio Luri, filósofo, pedagogo y escritor, sobre los grandes desafíos que enfrentan hoy las escuelas." }])],
    buttonLabel: "Ver artículo",
    buttonHref: "https://sumunlatam.com/ideas-que-impulsan-la-evolucion-educativa/",
    imageUrl: "",
    imageAlt: "",
    fullImage: { desktop: "/images/banner/slide-luri.webp", mobile: "/images/banner/slide-luri-m.webp", alt: "Gregorio Luri en Conversaciones Sumun" },
  },
  {
    id: "diagnostico",
    eyebrow: "Conozca el nivel de madurez de su institución en IA",
    title: [block("title", [{ key: "a", text: "Diagnóstico educativo de madurez en el uso de IA" }])],
    text: [block("text", [{ key: "a", text: "Un diagnóstico institucional que evalúa la mirada de directivos, docentes, estudiantes y familias, y entrega un reporte con fortalezas, brechas y próximos pasos para su colegio." }])],
    buttonLabel: "Iniciar diagnóstico",
    buttonHref: "/diagnostico",
    imageUrl: "",
    imageAlt: "",
    fullImage: { desktop: "/images/banner/slide-diagnostico.webp", mobile: "/images/banner/slide-diagnostico-m.webp", alt: "Tablet con el reporte del diagnóstico de madurez en IA" },
  },
  {
    id: "app-directivos",
    eyebrow: "Comunidad directiva Sumun",
    title: [block("title", [{ key: "a", text: "Una App donde los líderes educativos se conectan" }])],
    text: [block("text", [{ key: "a", text: "Conoce la red que permite a los directores evitar el aislamiento, intercambiar prácticas colaborativas y generar capacidades compartidas, mejorando resultados en aprendizaje." }])],
    buttonLabel: "¡Descúbrela!",
    buttonHref: "https://sumunlatam.com/app-para-directivos/",
    imageUrl: "",
    imageAlt: "",
    fullImage: { desktop: "/images/banner/slide-app-directivos.webp", mobile: "/images/banner/slide-app-directivos-m.webp", alt: "Directora usando la app de Sumun en su celular" },
  },
  {
    id: "alberto-polanco",
    eyebrow: "Alberto Polanco",
    title: [block("title", [{ key: "a", text: "La IA es una aliada del estudiante si se gobierna con ética y sensatez" }])],
    text: [block("text", [{ key: "a", text: "El consejero delegado de Santillana explica su visión de la transformación digital del sistema educativo y sus nuevas iniciativas." }])],
    buttonLabel: "Ver artículo",
    buttonHref: "https://sumunlatam.com/alberto-polanco-la-ia-es-una-aliada-del-estudiante-si-se-gobierna-con-etica-y-sensatez/",
    imageUrl: "",
    imageAlt: "",
    fullImage: { desktop: "/images/banner/slide-alberto-polanco.webp", mobile: "/images/banner/slide-alberto-polanco-m.webp", alt: "Alberto Polanco, consejero delegado de Santillana" },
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
