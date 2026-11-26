// Noticias de "Lo último de Sumun" (home e Identidad). Contenido y links de sumunlatam.com.
export type Noticia = {
  id: string;
  title: string;
  text: string;
  href: string;
  image: { src: string; width: number; height: number };
};

const SITIO = "https://sumunlatam.com";

export const noticias: Noticia[] = [
  {
    id: "hackeando-la-ciudad",
    title: "Hackeando la Ciudad 2025",
    text: "Más de 200 líderes educativos se reunieron en Santiago de Chile para debatir sobre innovación, tecnología y currículo.",
    href: `${SITIO}/educacion-en-america-latina-directivos-colombianos-llevaron-sus-propuestas-a-santiago-de-chile/`,
    image: { src: "/images/novedades/hackeando-la-ciudad.webp", width: 586, height: 409 },
  },
  {
    id: "data-center",
    title: "SUMUN Data Center",
    text: "La toma de decisiones pedagógicas nunca había estado tan bien informada.",
    href: `${SITIO}/sumun-data-center/`,
    image: { src: "/images/novedades/data-center.jpg", width: 766, height: 700 },
  },
  {
    id: "home",
    title: "SUMUN Home",
    text: "Un espacio donde estudiantes, docentes y familias pueden conectarse con claridad y propósito.",
    href: `${SITIO}/sumun-home/`,
    image: { src: "/images/novedades/home.jpg", width: 766, height: 700 },
  },
  {
    id: "office",
    title: "SUMUN Office",
    text: "Lanzamiento de Sumun en Colombia en Mesa Nacional.",
    href: `${SITIO}/sumun-office/`,
    image: { src: "/images/novedades/office.jpg", width: 766, height: 700 },
  },
  {
    id: "alpha-school",
    title: "Lo que vi en Alpha School Austin",
    text: "¿Es este el futuro de la educación? Lo más valioso de la visita fue ver cómo una institución se atreve a cuestionar supuestos fundamentales.",
    href: `${SITIO}/lo-que-vi-en-alpha-school-austin-es-este-el-futuro-de-la-educacion/`,
    image: { src: "/images/novedades/alpha-school.webp", width: 1000, height: 667 },
  },
  {
    id: "club-lectura",
    title: "Club de Lectura en Medellín",
    text: "Segunda jornada del Club de Lectura: hábitos, enfoque y conciencia para construir la mejor versión.",
    href: `${SITIO}/club-de-lectura-2-jornada/`,
    image: { src: "/images/novedades/club-lectura.webp", width: 832, height: 624 },
  },
  {
    id: "alberto-polanco",
    title: "Alberto Polanco en El País",
    text: "“La IA es una aliada del estudiante si se gobierna con ética y sensatez.”",
    href: `${SITIO}/alberto-polanco-la-ia-es-una-aliada-del-estudiante-si-se-gobierna-con-etica-y-sensatez/`,
    image: { src: "/images/novedades/alberto-polanco.webp", width: 586, height: 409 },
  },
];
