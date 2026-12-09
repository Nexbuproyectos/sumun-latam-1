// Tarjetas de los carruseles de sumunlatam.com/conversaciones-sumun (sección "Novedades" con filtros y "Ideas").

const SITIO = "https://sumunlatam.com";
const IMG = "/images/conversaciones-sumun";

export type Tarjeta = {
  id: string;
  image: string;
  title: string;
  autor: string;
  etiqueta: string;
  // Antetítulo naranja y píldora "Episodio completo" (episodios de Gregorio Luri).
  episodio?: string;
  // Con youtube la tarjeta abre el video en un modal; si no, lleva a la nota del sitio publicado.
  youtube?: string;
  href?: string;
};

const MENOS = "Menos Pantallas, Más Tecnología";
const CURRICULAR = "Inteligencia curricular";
const CULTURA = "Cultura de Evolución";
const TALKS = "SUMUN Talks";
const IDEAS = "Ideas que impulsan la evolución educativa";

const episodio1: Tarjeta = {
  id: "episodio-1",
  image: `${IMG}/novedades/episodio-1-ia-aprendizaje.webp`,
  title: "Episodio 1: ¿Puede la Inteligencia Artificial mejorar el aprendizaje?",
  autor: "Cristóbal Cobo",
  etiqueta: MENOS,
  href: `${SITIO}/episodio-1-puede-la-inteligencia-artificial-mejorar-el-aprendizaje/`,
};
const episodio2: Tarjeta = {
  id: "episodio-2",
  image: `${IMG}/novedades/episodio-2-ia-tutor.webp`,
  title: "Episodio 2: La IA como Tutor, ¿apoyo o riesgo?",
  autor: "Cristóbal Cobo",
  etiqueta: MENOS,
  href: `${SITIO}/episodio-2-la-ia-como-tutor-apoyo-o-riesgo/`,
};
const episodio3: Tarjeta = {
  id: "episodio-3",
  image: `${IMG}/novedades/episodio-3-pensamiento-critico.webp`,
  title: "Episodio 3: Pensamiento crítico en la era de la IA",
  autor: "Cristóbal Cobo",
  etiqueta: MENOS,
  href: `${SITIO}/episodio-3-pensamiento-critico-en-la-era-de-la-ia/`,
};
const tecnologia: Tarjeta = {
  id: "tecnologia-procesos",
  image: `${IMG}/novedades/tecnologia-procesos-escuela.webp`,
  title: "¿Cómo la tecnología impulsa los procesos en la escuela?",
  autor: "Richard Culatta",
  etiqueta: MENOS,
  href: `${SITIO}/como-la-tecnologia-impulsa-los-procesos-en-la-escuela/`,
};
const escuelaCasa: Tarjeta = {
  id: "escuela-casa-y-mundo",
  image: `${IMG}/novedades/escuela-casa-y-mundo.webp`,
  title: "La escuela como casa y mundo: resignificando el sentido",
  autor: "Renato Opertti",
  etiqueta: CURRICULAR,
  href: `${SITIO}/la-escuela-como-casa-y-mundo-resignificando-el-sentido/`,
};
const conectar: Tarjeta = {
  id: "conectar-pensar-educar",
  image: `${IMG}/novedades/conectar-pensar-educar.webp`,
  title: "Conectar, pensar y educar en tiempos complejos",
  autor: "Renato Opertti",
  etiqueta: CURRICULAR,
  href: `${SITIO}/conectar-pensar-y-educar-en-tiempos-complejos/`,
};
const glocal: Tarjeta = {
  id: "educacion-glocal",
  image: `${IMG}/novedades/educacion-glocal.webp`,
  title: "Educación Global: Entre lo local y lo global",
  autor: "Renato Opertti",
  etiqueta: CURRICULAR,
  href: `${SITIO}/educacion-global-entre-lo-local-y-lo-global/`,
};

export const ideas: Tarjeta[] = [
  {
    id: "luri-1",
    youtube: "DFJGNWSJTZI",
    image: `${IMG}/ideas/episodio-1.webp`,
    episodio: "Episodio 1",
    title: "¿La innovación educativa nos está alejando de lo esencial?",
    autor: "Gregorio Luri",
    etiqueta: "Episodio completo",
  },
  {
    id: "luri-2",
    youtube: "g3Bu2-QOkTU",
    image: `${IMG}/ideas/episodio-2.webp`,
    episodio: "Episodio 2",
    title: "¿Estamos evaluando para calificar o para aprender?",
    autor: "Gregorio Luri",
    etiqueta: "Episodio completo",
  },
  {
    id: "luri-novolatria",
    youtube: "r-nUmMyGZh4",
    image: `${IMG}/ideas/novolatria.webp`,
    title: "El gran error de la educación es confundir lo nuevo con lo bueno",
    autor: "Gregorio Luri",
    etiqueta: IDEAS,
  },
  {
    id: "luri-escuelas",
    youtube: "uAWp92-6RmI",
    image: `${IMG}/ideas/escuelas-que-funcionan.webp`,
    title: "¿Qué tienen en común las escuelas que realmente funcionan?",
    autor: "Gregorio Luri",
    etiqueta: IDEAS,
  },
  {
    id: "luri-frase",
    youtube: "w1Wum3CeI3k",
    image: `${IMG}/ideas/frase-de-mi-madre.webp`,
    title: "La frase que mi madre analfabeta me enseñó sobre educación",
    autor: "Gregorio Luri",
    etiqueta: IDEAS,
  },
  {
    id: "luri-familias",
    youtube: "UpY-7SF2l_g",
    image: `${IMG}/ideas/familias-y-escuela.webp`,
    title: "¿Por qué las familias necesitan más que nunca a la escuela?",
    autor: "Gregorio Luri",
    etiqueta: IDEAS,
  },
];

// Filtros de "Novedades | Conversaciones Sumun", con el mismo contenido y orden que el sitio publicado.
export const filtros: { label: string; tarjetas: Tarjeta[] }[] = [
  { label: "Ver todo", tarjetas: [episodio1, episodio2, episodio3, escuelaCasa, tecnologia, conectar, glocal] },
  {
    label: TALKS,
    tarjetas: [
      {
        id: "talks-padres-hijos",
        image: `${IMG}/novedades/talks-padres-hijos-ia.webp`,
        title: "Sumun Talks: Padres, hijos e Inteligencia Artificial ¿Cómo encontrar el equilibrio?",
        autor: "Cristóbal Cobo",
        etiqueta: TALKS,
        href: `${SITIO}/sumun-talks-padres-hijos-e-inteligencia-artificial-como-encontrar-el-equilibrio/`,
      },
      {
        id: "talks-rol-maestro",
        image: `${IMG}/novedades/talks-rol-del-maestro.webp`,
        title: "Sumun Talks: El rol del maestro en la personalización del aprendizaje | Cristobal Cobo",
        autor: "Cristóbal Cobo",
        etiqueta: TALKS,
        href: `${SITIO}/sumun-talks-el-rol-del-maestro-en-la-personalizacion-del-aprendizaje-cristobal-cobo/`,
      },
    ],
  },
  { label: CURRICULAR, tarjetas: [escuelaCasa, conectar, glocal] },
  { label: MENOS, tarjetas: [episodio1, episodio2, episodio3, tecnologia] },
  {
    label: CULTURA,
    tarjetas: [
      {
        id: "cultura-suelo",
        image: `${IMG}/novedades/cultura-suelo-aprendizaje.webp`,
        title: "La cultura como suelo del aprendizaje",
        autor: "Gregorio Luri | Ernesto Núñez",
        etiqueta: CULTURA,
        href: `${SITIO}/la-cultura-como-suelo-del-aprendizaje/`,
      },
      {
        id: "cultura",
        image: `${IMG}/novedades/cultura.webp`,
        title: "Cultura",
        autor: "Jorge Llaguno",
        etiqueta: CULTURA,
        href: `${SITIO}/cultura/`,
      },
      {
        id: "cultura-alto-rendimiento",
        image: `${IMG}/novedades/cultura-alto-rendimiento.webp`,
        title: "Cultura de alto rendimiento",
        autor: "Jorge Llaguno",
        etiqueta: CULTURA,
        href: `${SITIO}/cultura-de-alto-rendimiento/`,
      },
      {
        id: "cultura-mentalidad-abierta",
        image: `${IMG}/novedades/cultura-mentalidad-abierta.webp`,
        title: "Cultura de Mentalidad abierta",
        autor: "Jorge Llaguno",
        etiqueta: CULTURA,
        href: `${SITIO}/cultura-de-mentalidad-abierta/`,
      },
    ],
  },
  { label: IDEAS, tarjetas: ideas },
];
