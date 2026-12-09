// Contenidos de "Actualidad" (Recursos, Prensa y Noticias), replicados de sumunlatam.com.

export type Recurso = {
  id: string;
  title: string;
  image: string;
  // Taxonomías del sitio publicado: "Recursos para", "Tipo de recurso", "Pilares" y "Tema".
  para: string[];
  tipo: string[];
  pilares: string[];
  temas: string[];
  autor?: string;
  extracto?: string;
  // Archivo o enlace externo; los videos se abren en un modal.
  href?: string;
  cta?: string;
  video?: string;
  // Imagen con texto y márgenes blancos: se muestra entera en vez de recortada.
  entera?: boolean;
};

export type Nota = {
  title: string;
  excerpt?: string;
  href?: string;
  image?: string;
  imageMovil?: string;
  // Píldora de las destacadas ("Noticias", "Cultura de Evolución").
  etiqueta?: string;
  // Píldoras de las tarjetas de prensa ("Prensa escrita", "Prensa").
  etiquetas?: string[];
  // Filtro de "Novedades y Tendencias".
  categoria?: string;
};
