// Páginas por público ("Sumun para directivos / maestros / estudiantes / familias").
// Contenido replicado de sumun.co (Sumun Colombia), con el estilo de este sitio.

export type Boton = { label: string; href: string; externo?: boolean };

export type Imagen = { src: string; alt: string };

/** Tarjeta ancha con foto o video de fondo (pestañas de estudiantes). */
export type Tarjeta = {
  eyebrow: string;
  titulo: string;
  texto: string;
  img?: string;
  video?: string;
  /** Fondo de color cuando no hay foto ni video. */
  fondo?: "naranja" | "celeste";
};

export type Pestana = {
  id: "high-tech" | "cultura" | "inteligencia";
  label: string;
  titulo: string;
  /** Lista con check (si el ítem tiene "Algo: texto", "Algo:" va en negrita). */
  items?: string[];
  img?: Imagen;
  tarjetas?: Tarjeta[];
};

export type Conversacion = {
  titulo: string;
  extracto: string;
  img: string;
  href: string;
  autor?: string;
  duracion?: string;
};

export type Publico = {
  slug: string;
  metaTitulo: string;
  metaDescripcion: string;
  eyebrow: string;
  titulo: string;
  texto?: string;
  hero: Imagen;
  botones: Boton[];
  intro: {
    antetitulo?: string;
    titulo?: string;
    subtitulo?: string;
    parrafos?: string[];
    /** Foto a la izquierda (directivos) o tarjetas apiladas a la derecha (resto). */
    foto?: Imagen;
    tarjetas?: Imagen[];
  };
  aporta?: { titulo: string; items: { fuerte: string; resto: string; img: string; claro?: boolean }[] };
  posible?: { antetitulo: string; titulo: string };
  acompanamos: { titulo?: string; id?: string; pestanas: Pestana[] };
  testimonio?: { titulo: string; bajada: string; texto: string; nombre: string; cargo: string; foto: Imagen };
  buscando?: { titulo: string; items: { titulo: string; img: string }[] };
  conversaciones: { categoria: string; items: Conversacion[] };
  conocer?: boolean;
};

const D = "/images/publicos/directivos";
const M = "/images/publicos/maestros";
const E = "/images/publicos/estudiantes";
const F = "/images/publicos/familias";
const C = "/images/publicos/comun";
const CO = "https://sumun.co";

const tabsLabels = {
  "high-tech": "High Tech",
  cultura: "Cultura de Alto Desempeño",
  inteligencia: "Inteligencia Curricular",
} as const;

export const directivos: Publico = {
  slug: "para-directivos",
  metaTitulo: "Sumun para directivos | Sumun Latam",
  metaDescripcion:
    "Un sistema educativo que hackea la educación para que tu colegio crezca hacia su mejor versión.",
  eyebrow: "Sumun para directivos",
  titulo:
    "Un sistema educativo que hackea la educación para que tu colegio crezca hacia su mejor versión.",
  hero: { src: `${D}/hero.webp`, alt: "Directiva sonriendo junto a indicadores de seguimiento escolar" },
  // TODO: definir el destino de contacto (en sumun.co es un ancla a un formulario).
  botones: [{ label: "Contáctate con un experto", href: "/diagnostico" }],
  intro: {
    foto: { src: `${D}/representa.webp`, alt: "Docente y estudiantes sonriendo en una selfie grupal" },
    parrafos: [
      "Sumun representa el espíritu de excelencia llevado al ámbito colectivo de toda la comunidad educativa. Es la aspiración a alcanzar la mejor versión de cada colegio desde sus protagonistas: estudiantes, maestros y familias, para construir comunidades de aprendizaje más humanas y felices que crecen con propósito.",
      "Sumun es más que una plataforma, Sumun es una innovación educativa de vanguardia diseñada para transformar la manera en que enseñamos y aprendemos, que te acompaña a impulsar la mejor versión de tu institución, con un enfoque en resultados y personalización.",
      "A diferencia de las soluciones tradicionales, Sumun se centra en el corazón del proceso pedagógico, permitiendo diseñar currículos con un nivel de detalle y flexibilidad que antes era imposible. Esto ayuda a potenciar las competencias críticas de los estudiantes, mejorar los resultados académicos y fortalecer a toda la comunidad educativa, promoviendo cambios reales y duraderos en tu colegio. Desplegamos herramientas de alto valor pedagógico y de gestión que te permiten tomar decisiones basadas en datos para avanzar con visión estratégica.",
    ],
  },
  aporta: {
    titulo: "¿Qué aporta Sumun a los directivos?",
    items: [
      { fuerte: "Mejores resultados académicos", resto: " sostenibles y medibles.", img: `${D}/aporta-mejores-resultados.webp`, claro: true },
      { fuerte: "Transformación cultural", resto: " enfocada en alto desempeño, colaboración y propósito.", img: `${D}/aporta-transformacion-cultural.webp` },
      { fuerte: "Toma de decisiones informada,", resto: " con analítica pedagógica en tiempo real.", img: `${D}/aporta-desiciones-informadas.webp` },
      { fuerte: "Alineación efectiva", resto: " entre docentes, familias y líderes escolares.", img: `${D}/aporta-alineacion-efectiva.webp`, claro: true },
      { fuerte: "Innovación en las prácticas pedagógicas", resto: " y motivación en el aprendizaje de los estudiantes a través de la IA con propósito, más allá del acceso a dispositivos.", img: `${D}/aporta-inovacion-practica.webp` },
      { fuerte: "Satisfacción y fidelización de familias,", resto: " gracias a una experiencia educativa coherente.", img: `${D}/aporta-satisfaccion-fidelizacion-familias.webp` },
    ],
  },
  posible: {
    antetitulo: "No necesitas más plataformas, necesitas una visión única y poderosa",
    titulo: "Sumun lo hace posible.",
  },
  acompanamos: {
    titulo: "¿Cómo acompañamos a los directivos?",
    pestanas: [
      {
        // En sumun.co la pestaña High Tech repite el texto de Cultura; se conserva tal cual.
        id: "high-tech",
        label: tabsLabels["high-tech"],
        titulo: "Sumun fortalece tu liderazgo con una cultura viva que cohesiona a tu comunidad.",
        img: { src: `${D}/tab-hightech.webp`, alt: "Panel de mentores con reportes y resumen generado por IA" },
        items: [
          "Fomenta una cultura de superación constante con altas expectativas, define metas claras y monitorea el progreso.",
          "Asigna mentores y embajadores para liderar cambios, revisa reportes de resultados y ajusta estrategias con datos culturales.",
          "Comprende el estado emocional de los estudiantes y su impacto en los resultados.",
          "Diferencia tu colegio al cultivar estudiantes comprometidos con propósito.",
        ],
      },
      {
        id: "cultura",
        label: tabsLabels.cultura,
        titulo: "Sumun fortalece tu liderazgo con una cultura viva que cohesiona a tu comunidad.",
        img: { src: `${D}/tab-cultura.webp`, alt: "Indicadores de asistencia y desempeño por asignatura" },
        items: [
          "Fomenta una cultura de superación constante con altas expectativas, define metas claras y monitorea el progreso.",
          "Asigna mentores y embajadores para liderar cambios, revisa reportes de resultados y ajusta estrategias con datos culturales.",
          "Comprende el estado emocional de los estudiantes y su impacto en los resultados.",
          "Diferencia tu colegio al cultivar estudiantes comprometidos con propósito y una comunidad feliz.",
          "Conviértete en el líder que inspira a toda la comunidad educativa a ser su mejor versión.",
        ],
      },
      {
        id: "inteligencia",
        label: tabsLabels.inteligencia,
        titulo:
          "Te apoyamos como directivo para que el currículo sea una palanca que mejora los aprendizajes a partir de resultados medibles.",
        img: { src: `${D}/tab-inteligencia.webp`, alt: "Resultado de un estudiante en el perfil de Sumun" },
        items: [
          "De lo micro a lo macro: evalúa todo el proceso de aprendizaje, no solo el resultado final, con una gestión estratégica.",
          "Diferencia tu colegio con estudiantes críticos y autónomos, que piensan antes de actuar.",
          "Capacita a maestros, involucra a las familias y conecta con los estudiantes.",
          "Fomenta el compromiso de maestros, estudiantes y familias con currículos alineados a sus necesidades, reteniendo talento y elevando la reputación.",
          "Optimiza el tiempo de los maestros para que puedan enfocarse en lo que importa, inspirar a los estudiantes.",
        ],
      },
    ],
  },
  testimonio: {
    titulo: "Una comunidad que es su mejor versión",
    bajada: "¡Conócela y sé parte!",
    texto:
      "Himalaya proyecta una visión moderna, enfocada en la innovación permanente, el trabajo en equipo y el desarrollo de las habilidades del siglo XXI. Con SUMUN como aliado, el colegio está llamado a romper esquemas y avanzar hacia la inspiración educativa que todos buscamos.",
    nombre: "Aura Ofelia Álvarez Villamarín",
    cargo: "Rectora, Colegio Himalaya",
    foto: { src: `${D}/rectora.webp`, alt: "Aura Ofelia Álvarez Villamarín, rectora del Colegio Himalaya" },
  },
  buscando: {
    titulo: "¿Estás buscando…?",
    items: [
      { titulo: "Cómo mejorar la calidad educativa de tu institución", img: `${D}/buscando-1.webp` },
      { titulo: "Cómo mejorar resultados en pruebas estandarizadas", img: `${D}/buscando-2.webp` },
      { titulo: "Cómo adoptar tecnología para potenciar procesos", img: `${D}/buscando-3.webp` },
      { titulo: "Cómo evaluar mejor el desempeño de los estudiantes", img: `${D}/buscando-4.webp` },
      { titulo: "Cómo responder a las necesidades de personalización del aprendizaje de tus estudiantes", img: `${D}/buscando-5.webp` },
      { titulo: "Cómo tomar decisiones basadas en datos reales y no en percepciones", img: `${D}/buscando-6.webp` },
      { titulo: "Cómo atraer y fidelizar familias con un proyecto educativo sólido", img: `${D}/buscando-7.webp` },
    ],
  },
  // sumun.co no muestra artículos en esta página; se usan los de maestros.
  conversaciones: { categoria: "Directivos", items: [] },
  conocer: true,
};

export const maestros: Publico = {
  slug: "para-maestros",
  metaTitulo: "Sumun para maestros | Sumun Latam",
  metaDescripcion:
    "Hackeamos el proceso de aprendizaje, optimizando el tiempo de los maestros para que te enfoques en lo que realmente importa.",
  eyebrow: "Sumun para maestros",
  titulo:
    "Hackeamos el proceso de aprendizaje, optimizando el tiempo de los maestros para que te enfoques en lo que realmente importa.",
  texto:
    "Sumun es un ecosistema educativo que te acompaña en tu labor diaria, combinando componentes tecnológicos, datos y pedagogía para ayudarte a planificar, enseñar y acompañar a tus estudiantes de forma clara, efectiva y con propósito para que encuentre su mejor versión.",
  hero: { src: `${M}/hero.webp`, alt: "Maestra saludando, rodeada de accesos a observaciones, rendimiento y evaluación" },
  botones: [],
  intro: {
    antetitulo: "Herramientas para tu día a día:",
    titulo: "Todo lo que necesitas, en un solo lugar.",
    tarjetas: [
      { src: `${M}/slide-1.webp`, alt: "Optimización del tiempo: automatizando tareas de evaluación, seguimiento y organización de contenidos" },
      { src: `${M}/slide-2.webp`, alt: "Visibilidad del progreso de tus estudiantes: reportes claros y visuales" },
      { src: `${M}/slide-3.webp`, alt: "Recursos listos para usar: ahorrando tiempo en la búsqueda y preparación de clases" },
      { src: `${M}/slide-4.webp`, alt: "Acompañamiento pedagógico: sugerencias, estrategias y apoyo continuo" },
      { src: `${M}/slide-5.webp`, alt: "Tecnología al servicio de la pedagogía: ecosistema que combina datos e IA" },
    ],
  },
  acompanamos: {
    titulo: "¿Cómo acompañamos a los maestros?",
    pestanas: [
      {
        id: "high-tech",
        label: tabsLabels["high-tech"],
        titulo: "Tu rol, potenciado con tecnología e inteligencia",
        img: { src: `${M}/tab-hightech.webp`, alt: "Escáner de evaluaciones con resultados" },
        items: [
          "Sumun Track: Prepara evaluaciones y organiza tus clases con planeadores inteligentes. Personaliza el aprendizaje y ahorra tiempo.",
          "Sumun Datacenter: Visualiza el progreso de tus estudiantes y las dudas clave para intervenir a tiempo. Comparte avances con las familias y fortalece el proceso de aprendizaje.",
          "Sumun Campus: Accede a recursos listos para usar, y contenidos pedagógicos que responden a la diversidad del aula.",
        ],
      },
      {
        id: "cultura",
        label: tabsLabels.cultura,
        titulo: "Sumun potencia una cultura de alto rendimiento y comunidad educativa sólida",
        img: { src: `${M}/tab-cultura.webp`, alt: "Creación de ejercicios para una estudiante" },
        items: [
          "Impulsa a tus estudiantes con metas claras y seguimiento. Fomenta la colaboración con proyectos grupales guiados por mentores y expertos.",
          "Ayuda a tus estudiantes a manejar sus emociones y superar retos, construyendo resiliencia en el aula.",
          "Implementa talleres de equilibrio emocional, reduciendo el estrés e impulsando el bienestar de los estudiantes.",
          "Inspira el liderazgo emocional guiando a tus estudiantes a convertirse en su mejor versión.",
        ],
      },
      {
        id: "inteligencia",
        label: tabsLabels.inteligencia,
        titulo: "Sumun ofrece un currículo por habilidades que impulsa el aprendizaje consciente.",
        img: { src: `${M}/tab-inteligencia.webp`, alt: "Nota de voz con resumen del desempeño de un estudiante" },
        items: [
          "Evalúa procesos, no solo resultados, con momentos fijos de reflexión, autoconocimiento y análisis desde lo micro a lo macro.",
          "Personaliza el aprendizaje, comprendiendo las situaciones individuales para diseñar planes ajustados a cada estudiante.",
          "Aplica estrategias didácticas eficaces, como organizadores gráficos, preguntas reflexivas y trabajo cooperativo.",
          "Actúa con datos y foco en habilidades clave, brindando retroalimentación oportuna, reduciendo rezagos y fortaleciendo la lectura crítica.",
        ],
      },
    ],
  },
  conversaciones: {
    categoria: "Docentes",
    items: [
      {
        titulo: "La escuela como casa y mundo: Resignificando el sentido",
        extracto: "Más que un lugar de instrucción, la escuela puede ser hogar, comunidad y punto de partida para el cambio...",
        img: `${C}/la-escuela-como-casa-y-mundo-resignificando-el-sentido.webp`,
        href: `${CO}/la-escuela-como-casa-y-mundo-resignificando-el-sentido/`,
      },
      {
        titulo: "Conectar, pensar y educar en tiempos complejos",
        extracto: "En un entorno global marcado por la incertidumbre y el cambio acelerado, la educación...",
        img: `${C}/conectar-pensar-y-educar-en-tiempos-complejos-01.webp`,
        href: `${CO}/conectar-pensar-y-educar-en-tiempos-complejos/`,
      },
      {
        titulo: "Educación Global: Entre lo local y lo global",
        autor: "Renato Opertti",
        duracion: "22:11",
        extracto: "Frente a un mundo hiperconectado, surge el desafío de educar personas con...",
        img: `${C}/bg-educacion-globalentre-lo-local-y-lo-global-01.webp`,
        href: `${CO}/educacion-global-entre-lo-local-y-lo-global/`,
      },
    ],
  },
};

directivos.conversaciones = { categoria: "Directivos", items: maestros.conversaciones.items };

export const estudiantes: Publico = {
  slug: "para-estudiantes",
  metaTitulo: "Sumun para estudiantes | Sumun Latam",
  metaDescripcion:
    "Combinamos tecnología, pedagogía y cultura de alto desempeño para impulsar el crecimiento real de cada estudiante.",
  eyebrow: "Sumun para estudiantes",
  titulo: "Sumun para estudiantes",
  texto:
    "Combinamos tecnología, pedagogía y cultura de alto desempeño para impulsar el crecimiento real de cada estudiante.",
  hero: { src: `${E}/hero.webp`, alt: "Estudiante sonriendo con una tablet, junto a accesos del Tutor IA" },
  botones: [
    { label: "Conoce los beneficios", href: "#beneficios" },
    { label: "Recursos para estudiantes", href: "/recursos" },
  ],
  intro: {
    titulo: "No se trata de ser los mejores del mundo, si no los mejores para el mundo.",
    subtitulo:
      "Sumun ofrece una experiencia de aprendizaje a niños, niñas y jóvenes que les permite encontrar su mejor versión",
    tarjetas: [
      { src: `${E}/slide-1.webp`, alt: "Motivación para enfrentar retos" },
      { src: `${E}/slide-2.webp`, alt: "Acompañamiento socioemocional" },
      { src: `${E}/slide-3.webp`, alt: "Mejora de resultados académicos" },
      { src: `${E}/slide-4.webp`, alt: "Organización eficiente de plan de estudio" },
    ],
  },
  acompanamos: {
    id: "beneficios",
    pestanas: [
      {
        id: "high-tech",
        label: tabsLabels["high-tech"],
        titulo: "Hackeamos la tecnología y la reconocemos como una aliada estratégica para pensar mejor y aprender más.",
        tarjetas: [
          {
            eyebrow: "High Tech",
            titulo: "Tecnología que guía a su ritmo con dirección.",
            texto: "Acompañamiento personalizado con un Tutor IA que responde dudas en cualquier momento, incluso fuera de clase.",
            video: `${E}/tecnologia-que-guia.mp4`,
          },
          {
            eyebrow: "High Tech",
            titulo: "Prepararse mejor y superar retos académicos.",
            texto: "Prácticas de pruebas estandarizadas que los prepara para enfrentarlas con éxito.",
            fondo: "naranja",
          },
        ],
      },
      {
        id: "cultura",
        label: tabsLabels.cultura,
        titulo: "Sumun ayuda a los estudiantes a superarse y unirse a una comunidad que crece en conjunto.",
        tarjetas: [
          {
            eyebrow: "Cultura de alto desempeño",
            titulo: "Cultura del esfuerzo por el logro y la excelencia: Superarse cada día.",
            texto: "Desarrolla una mentalidad de crecimiento en los estudiantes con metas claras y seguimiento constante.",
            img: `${E}/cultura-1.webp`,
          },
          {
            eyebrow: "Cultura de alto desempeño",
            titulo: "Cultura del impulso colectivo: Aprende junto a otros.",
            texto: "Fomentamos el aprendizaje en conjunto con proyectos grupales y trabajo colaborativo.",
            img: `${E}/cultura-2.webp`,
          },
          {
            eyebrow: "Cultura de alto desempeño",
            titulo: "Cultura del balance emocional y resiliencia: Cuida el bienestar.",
            texto: "Aprenden a manejar sus emociones y superar retos, convirtiendo errores en oportunidades de aprendizaje.",
            img: `${E}/cultura-3.webp`,
          },
          {
            eyebrow: "Cultura de alto desempeño",
            titulo: "Cultura de la inspiración.",
            texto: "Presentamos ejemplos de quienes han alcanzado su mejor versión para inspirarse y seguir sus pasos.",
            img: `${E}/cultura-4.webp`,
          },
        ],
      },
      {
        id: "inteligencia",
        label: tabsLabels.inteligencia,
        titulo: "Sumun transforma la educación con un currículo que lleva a los estudiantes de lo básico a lo extraordinario.",
        tarjetas: [
          {
            eyebrow: "Inteligencia curricular",
            titulo: "De lo Micro a lo Macro: Construye habilidades",
            texto: "Desplegamos el currículo en pequeñas habilidades que preparan a los estudiantes para retos grandes.",
            fondo: "celeste",
          },
          {
            eyebrow: "Inteligencia curricular",
            titulo: "Corazón Digital y Piel de Papel: Aprendizaje tangible",
            texto: "Contamos con Sumun Campus para practicar y fortalecer el conocimiento, apoyando el aprendizaje autónomo y fuera del aula.",
            img: `${E}/inteligencia-2.webp`,
          },
        ],
      },
    ],
  },
  conversaciones: {
    categoria: "Estudiantes",
    items: [
      {
        titulo: "Episodio 4: Docentes frente a la IA, reflexionar antes de implementar",
        autor: "Cristóbal Cobo",
        duracion: "01:02",
        extracto: "Cristóbal Cobo cierra esta serie con una invitación clara: antes de adoptar tecnologías como la inteligencia artificial...",
        img: `${C}/episodio-4-docentes-frente-a-la-ia-reflexionar-antes-de-implementar.webp`,
        href: `${CO}/episodio-4-docentes-frente-a-la-ia-reflexionar-antes-de-implementar/`,
      },
      {
        titulo: "Generaciones Z y Alfa: Radiografía educativa desde la mirada Sumun",
        extracto: "Este informe analiza a más de 28 mil estudiantes de escuelas...",
        img: `${C}/generaciones-z-y-alfa-radiografia-educativa-desde-la-mirada-sumun.webp`,
        href: `${CO}/generaciones-z-y-alfa-radiografia-educativa-desde-la-mirada-sumun/`,
      },
    ],
  },
};

export const familias: Publico = {
  slug: "para-familias",
  metaTitulo: "Sumun para familias | Sumun Latam",
  metaDescripcion:
    "Combinamos tecnología, pedagogía y cultura de alto desempeño para que las familias participen activamente en el crecimiento real de sus hijos.",
  eyebrow: "Sumun para familias",
  titulo: "Descubre el futuro de la educación con propósito",
  texto:
    "En Sumun sabemos que las familias son el corazón del proceso educativo. Por eso combinamos tecnología, pedagogía y cultura de alto desempeño, para que puedas participar activamente en el crecimiento real de tu hijo o hija, entender lo que vive cada día y asegurar su mejor versión.",
  hero: { src: `${F}/hero.webp`, alt: "Familia sonriendo junto a avisos de tareas, eventos y evaluaciones" },
  botones: [],
  intro: {
    titulo: "Sumun acompaña a las familias para que participen activamente en el proceso de aprendizaje",
    subtitulo:
      "Descubre como Sumun puede transformar la educación y la vida familiar, combinando innovación y cercanía, para que tus hijos crezcan seguros, capaces y felices",
    tarjetas: [
      { src: `${F}/slide-1.webp`, alt: "Tranquilidad en el presente: una experiencia educativa que te mantiene conectado" },
      { src: `${F}/slide-2.webp`, alt: "Un tutor con IA que guía, no que responde" },
      { src: `${F}/slide-3.webp`, alt: "Confianza en el futuro: seguridad sabiendo que tus hijos están preparados" },
      { src: `${F}/slide-4.webp`, alt: "Acompañamiento cálido y tecnológico" },
    ],
  },
  acompanamos: {
    titulo: "¿Cómo acompañamos a las familias?",
    pestanas: [
      {
        id: "high-tech",
        label: tabsLabels["high-tech"],
        titulo: "Tecnología al servicio del aprendizaje humano.",
        img: { src: `${F}/tab-hightech.webp`, alt: "Calendario con el progreso de un estudiante" },
        items: [
          "Sumun Track: Hazle preguntas sobre cómo apoyar a tu hijo en casa, con ideas simples y materiales que ya tienes. Además, apoya a tu hijo con un Tutor IA que responde dudas en cualquier momento, incluso fuera de clase.",
          "Sumun Datacenter: Seguimiento en tiempo real y reportes claros para acompañar mejor el aprendizaje de tu hijo.",
          "Sumun Campus: Tu hijo aprende motivado, con apoyo adaptado y sin distracciones en un entorno seguro.",
        ],
      },
      {
        id: "cultura",
        label: tabsLabels.cultura,
        titulo: "En Sumun, las familias se involucran activamente en el proceso educativo de sus hijos.",
        img: { src: `${F}/tab-cultura.webp`, alt: "Apoyo socioemocional en el progreso de un estudiante" },
        items: [
          "Refuerza habilidades emocionales con actividades guiadas, elevando su seguridad, empatía y preparación para la vida.",
          "Fomenta una mentalidad de superación en tu hijo, celebrando avances como familia.",
          "Mejora la comunicación y conexión con tu hijo, comprendiendo mejor sus emociones y las relaciones.",
        ],
      },
      {
        id: "inteligencia",
        label: tabsLabels.inteligencia,
        titulo:
          "Herramientas claras para ayudar a tus hijos a desarrollar habilidades clave, impulsando cada paso en casa en un gran avance para su futuro.",
        img: { src: `${F}/tab-inteligencia.webp`, alt: "Historial de progreso por secuencia" },
        items: [
          "Acompaña a tu hijo a implementar hábitos de estudio saludables con estrategias efectivas, para que tu hijo entienda sus metas y tenga aprendizaje consciente.",
          "Fomenta la investigación, argumentación y experimentación de tu hijo, a partir del desarrollo de su imaginación y pensamiento autónomo con materiales exclusivos.",
          "Convierte el hogar en un espacio educativo con guías para ayudarlo a crear síntesis visuales y resolución de problemas.",
          "Monitorea el progreso de tu hijo con evaluaciones claras y planes para reforzar habilidades.",
        ],
      },
    ],
  },
  conversaciones: {
    categoria: "Familias",
    items: [
      {
        titulo: "Episodio 3: Plenitud familiar, vivir en coherencia con la identidad",
        extracto: "En esta poderosa intervención, William Sánchez cierra su ponencia destacando que la plenitud...",
        img: `${C}/episodio-3-plenitud-familiar-vivir-en-coherencia-con-la-identidad.webp`,
        href: `${CO}/episodio-3-plenitud-familiar-vivir-en-coherencia-con-la-identidad/`,
      },
      {
        titulo: "Episodio 2: Hábitos atómicos en familia, el valor del proceso",
        extracto: "En esta segunda cápsula, William Sánchez profundiza en cómo las familias pueden cultivar rituales y sistemas que sostengan...",
        img: `${C}/episodio-2-habitos-atomicos-en-familia-el-valor-del-proceso.webp`,
        href: `${CO}/episodio-2-habitos-atomicos-en-familia-el-valor-del-proceso/`,
      },
      {
        titulo: "Episodio 1: Hábitos familiares para crear significación",
        autor: "William Sánchez",
        duracion: "01:33",
        extracto: "En esta inspiradora reflexión, William Sánchez retoma las...",
        img: `${C}/bg-episodio-1-habitos-familiares-para-crear-significacion-01.webp`,
        href: `${CO}/episodio-1habitos-familiares-para-crear-significacion/`,
      },
    ],
  },
};
