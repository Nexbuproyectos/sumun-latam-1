// Notas de Conversaciones Sumun replicadas desde sumunlatam.com (textos, videos y autores tal cual).
// "cuerpo" es el HTML de WordPress ya limpio: solo párrafos, listas, negritas y enlaces.
import { CULTURA, CURRICULAR, IDEAS, MENOS, TALKS } from "./videos";

export type Bio = { nombre: string; bio: string };

export type Nota = {
  slug: string;
  titulo: string;
  subtitulo?: string;
  etiqueta: string;
  autores: string[];
  fecha: string | null;
  duracion: string | null;
  /** Video principal; si no hay, se muestra la portada (artículos de Cultura). */
  youtube: string | null;
  portada: string | null;
  resumen: string;
  cuerpo: string;
  bios: Bio[];
  /** Página con la "Ruta familiar para la IA" (solo el Sumun Talks de padres e hijos). */
  rutaFamiliar?: boolean;
};

const LURI_BIO = [
  "Gregorio Luri (Azagra, Navarra, 1955) es filósofo, pedagogo, ensayista y docente español, reconocido como una de las voces más influyentes en el debate educativo contemporáneo. Es licenciado en Ciencias de la Educación y doctor en Filosofía por la Universidad de Barcelona, obteniendo en ambas titulaciones el Premio Extraordinario.",
  "A lo largo de su trayectoria ha ejercido como maestro de primaria, profesor de secundaria, docente universitario, formador de profesores y asesor educativo en diversos países de Iberoamérica. Entre los reconocimientos más destacados de su carrera figuran el Premio Magisterio a la Reflexión, Cambio e Innovación de la Educación (2023), la Cruz de Carlos III el Noble de Navarra y diversos galardones a su labor ensayística y de divulgación educativa.",
  "Autor de más de una veintena de libros sobre filosofía, pedagogía, cultura y educación, Luri ha contribuido de manera significativa a la reflexión sobre la escuela, el aprendizaje y la formación del carácter.",
  "Entre sus obras más influyentes en el ámbito educativo destacan La escuela contra el mundo, El valor del esfuerzo, Mejor educados. El arte de educar con sentido común, Por una educación republicana, Sobre el arte de leer y La escuela no es un parque de atracciones, textos que se han convertido en referencias para docentes, directivos y familias interesados en repensar el papel de la educación en la sociedad actual.",
].join("\n\n");

// Especial "Ideas que impulsan la evolución educativa": portada de la serie con Gregorio Luri (episodio 2 en el video).
const ideas: Nota = {
  slug: "ideas-que-impulsan-la-evolucion-educativa",
  titulo: "Ideas que impulsan la evolución educativa",
  subtitulo: "Episodio 2 | ¿Estamos evaluando para calificar o para aprender?",
  etiqueta: IDEAS,
  autores: ["Gregorio Luri"],
  fecha: null,
  duracion: null,
  youtube: "g3Bu2-QOkTU",
  portada: null,
  resumen: "Conversaciones Sumun es una serie de encuentros con algunas de las voces más influyentes de la educación en Iberoamérica y el mundo.",
  cuerpo:
    "<p>Conversaciones Sumun es una serie de encuentros con algunas de las voces más influyentes de la educación en Iberoamérica y el mundo. A través de conversaciones profundas y provocadoras, exploramos las Ideas que impulsan la evolución educativa, desafiamos certezas, cuestionamos las modas pedagógicas y descubrimos nuevas perspectivas para comprender la escuela, el aprendizaje y el liderazgo educativo.</p>" +
    "<p>Iniciamos este recorrido junto a Gregorio Luri, filósofo, educador y maestro de escuela, en una conversación sobre innovación, esfuerzo, cultura, familias y el valor moral del aprendizaje en el mundo contemporáneo.</p>",
  bios: [{ nombre: "Gregorio Luri", bio: LURI_BIO }],
};

const replicadas: Nota[] = [
  {
    slug: "sumun-talks-padres-hijos-e-inteligencia-artificial-como-encontrar-el-equilibrio",
    rutaFamiliar: true,
    titulo: "Sumun Talks: Padres, hijos e Inteligencia Artificial ¿Cómo encontrar el equilibrio?",
    etiqueta: TALKS,
    autores: [
      "Cristóbal Cobo"
    ],
    fecha: "20 nov 2025",
    duracion: "32:58 min",
    youtube: "aYYLacD7qBU",
    portada: null,
    resumen: "¿Cómo educar y acompañar a nuestros hijos en un mundo donde la inteligencia artificial y la tecnología son parte del día a día? En esta edición de Sumun…",
    cuerpo: "<p>¿Cómo educar y acompañar a nuestros hijos en un mundo donde la inteligencia artificial y la tecnología son parte del día a día? En esta edición de Sumun Talks, vivimos una conversación única y transgeneracional entre Cristóbal Cobo, experto en tecnología educativa, Johana Hernandez, madre y representante de familias, y Josué Arias, un joven divulgador ambiental de 12 años que nos sorprende con su visión sobre valores, errores y aprendizaje. <br><br>En esta Sumun Talks descubrirás: <br>✔️ Cómo equilibrar límites y confianza en el uso de IA. <br>✔️ Estrategias para que la tecnología potencie la creatividad sin reemplazarla. <br>✔️ Señales de alerta en el uso excesivo de herramientas digitales. <br>✔️ El papel de los padres y los colegios en la formación integral en tiempos de IA. <br>✔️ Por qué los valores y la presencia familiar son más importantes que cualquier avance tecnológico. Una conversación inspiradora que conecta generaciones y demuestra que educar en la era digital no es prohibir, sino acompañar con criterio, diálogo y confianza.</p>",
    bios: [
      {
        nombre: "Cristóbal Cobo",
        bio: "(PhD) Especialista Senior en Educación y Tecnología. Fundó y dirigió el Centro de Estudios – Fundación Ceibal (2014-2019). Investigador asociado del Instituto de Internet de la Universidad de Oxford (2009-2019). El trabajo de Cobo está en la intersección entre el futuro del aprendizaje, culturas de innovación y las tecnologías centradas en las personas."
      }
    ]
  },
  {
    slug: "sumun-talks-el-rol-del-maestro-en-la-personalizacion-del-aprendizaje-cristobal-cobo",
    titulo: "Sumun Talks: El rol del maestro en la personalización del aprendizaje | Cristobal Cobo",
    etiqueta: TALKS,
    autores: [
      "Cristóbal Cobo"
    ],
    fecha: "18 nov 2025",
    duracion: "21:41 min",
    youtube: "a5ca1XVxfGw",
    portada: null,
    resumen: "¿Cómo transformar la educación en la era de la inteligencia artificial? En esta edición de Sumun Talks, Cristóbal Cobo, experto en tecnología educativa,…",
    cuerpo: "<p>¿Cómo transformar la educación en la era de la inteligencia artificial? En esta edición de Sumun Talks, Cristóbal Cobo, experto en tecnología educativa, conversa sobre los retos y oportunidades que enfrentan las escuelas y los maestros frente a la innovación digital. <br><br><strong>En este Sumun Talk descubrirás: </strong></p><ul><li>¿Cómo integrar IA y análisis de datos para mejorar la toma de decisiones en educación? </li><li>¿Es posible personalizar el aprendizaje sin perder la conexión humana? </li><li>El rol del maestro como inspirador en tiempos de transformación tecnológica. </li><li>Por qué la alfabetización digital y el uso responsable de datos son claves para el futuro. </li><li>Cómo equilibrar tecnología, empatía y ciudadanía digital en las aulas. </li></ul><p>Una conversación que invita a reflexionar sobre cómo la tecnología puede liberar tiempo para lo más importante: inspirar y acompañar a los estudiantes.</p>",
    bios: [
      {
        nombre: "Cristóbal Cobo",
        bio: "(PhD) Especialista Senior en Educación y Tecnología. Fundó y dirigió el Centro de Estudios – Fundación Ceibal (2014-2019). Investigador asociado del Instituto de Internet de la Universidad de Oxford (2009-2019). El trabajo de Cobo está en la intersección entre el futuro del aprendizaje, culturas de innovación y las tecnologías centradas en las personas."
      }
    ]
  },
  {
    slug: "la-cultura-como-suelo-del-aprendizaje",
    titulo: "La cultura como suelo del aprendizaje",
    etiqueta: CULTURA,
    autores: [
      "Gregorio Luri",
      "Ernesto Núñez"
    ],
    fecha: "21 ene 2026",
    duracion: "27:49 min",
    youtube: "kDX1eZBby-Y",
    portada: null,
    resumen: "«Educar no es solo transmitir conocimientos, sino cultivar una tradición que haga la vida más comprensible, significativa y valiosa para las nuevas…",
    cuerpo: "<p>«Educar no es solo transmitir conocimientos, sino cultivar una tradición que haga la vida más comprensible, significativa y valiosa para las nuevas generaciones.</p><p>En esta Conversación SUMUN, el filósofo y pedagogo Gregorio Luri reflexiona sobre la cultura como el suelo donde arraiga la educación: un espacio donde los saberes no solo se adquieren, sino que se heredan y se reinterpretan.»</p>",
    bios: [
      {
        nombre: "Gregorio Luri",
        bio: "(PhD) Maestro, filósofo y pedagogo con doctorado en Filosofía por la Universidad de Barcelona y premio extraordinario de doctorado. Ha trabajado como docente en primaria, secundaria y universidad, y es autor de numerosos ensayos sobre educación, lectura, familia y cultura. Su trabajo se centra en la mejora del aprendizaje, la formación personal y los fundamentos de la educación desde un enfoque riguroso y humano."
      },
      {
        nombre: "Ernesto Núñez",
        bio: "Profesional en educación, innovación y gestión de producto con amplia experiencia en contenidos educativos y enfoques multiculturales en inglés y español. Ha liderado estrategias de producto y gestión de contenidos en organizaciones educativas, incluyendo UNOi y Santillana. Su trabajo está enfocado en la disrupción educativa, uso de datos y diseño de experiencias de aprendizaje significativas."
      }
    ]
  },
  {
    slug: "cultura",
    titulo: "Cultura",
    etiqueta: CULTURA,
    autores: [
      "Jorge Llaguno"
    ],
    fecha: "21 ene 2026",
    duracion: null,
    youtube: null,
    portada: "/images/conversaciones-sumun/notas/cultura.webp",
    resumen: "“La cultura es lo que te queda cuando todo lo demás se te olvida”, solía decir mi abuela. Se refería, quizá sin saberlo, a uno de los elementos clave de esa…",
    cuerpo: "<p>“La cultura es lo que te queda cuando todo lo demás se te olvida”, solía decir mi abuela. Se refería, quizá sin saberlo, a uno de los elementos clave de esa realidad a la que definimos como “cultura”: algo que nutre a un grupo de personas, aun cuando éstas no sean conscientes de ello.</p><p>Podríamos definirla como el conjunto de creencias, actividades y objetos compartidos que caracterizan a un grupo humano y su relación con la realidad. Cuando se trata de culturas ancestrales, nuestra única referencia suelen ser los objetos: vasijas, armas, templos, casas, pinturas, etc., que nos remiten a posibles actividades rituales —festividades, eventos— que al final nos permiten entender sus creencias.</p><p>Pero la cultura no es sólo algo del pasado. Nuestro mundo moderno es el resultado de un constante contacto entre distintas culturas. Hablamos de “los países del primer mundo” o “en desarrollo” y entendemos que, además de indicadores económicos, comparten comportamientos: su vocación laboral, el número de hijos que suelen tener por pareja, los índices de casamientos y divorcios, su relación con la religión, con la política, etc. Todo eso nos habla de una serie de creencias en común: el papel de los sexos en la sociedad, el rol de los hijos, la perspectiva de lo que es valioso y lo que no.</p><p>La cultura se gesta incluso dentro de grupos más pequeños, como las empresas o las familias. Cada empresa tiene su propia cultura; cada familia, también. Pueden compartir mucho o poco con la cultura del país o de la región en la que se encuentran, pero a la vez presentarán rasgos, actividades y objetos muy propios.</p><p>Algunas familias suelen dedicar tiempo, en las fiestas de fin de año, a que todos los adultos hagan un pequeño discurso sobre lo que quieren agradecer del ciclo. Otras prefieren realizar juegos y divertirse. Otras llevan a cabo ritos propios de su religión.</p><p>Algunas más organizan baile y una fiesta en grande. Se pueden mezclar varias de estas actividades. Y existen aún otras familias que prefieren una ceremonia muy privada e íntima.</p><p>Aunque en la región o en su país se acostumbre un platillo específico, o ciertas actividades, cada familia lo vive diferente. A nivel empresa, por ejemplo, se dice que en las oficinas originales de Hewlett Packard siempre había una fotografía en blanco y negro del cobertizo de madera en el que ambos inventores comenzaron. Como una forma de recordar el origen a los nuevos directivos.</p><p>Geert Hofstede sintetizaba la cultura en tres grandes dimensiones: leyendas, ritos y símbolos. Las leyendas serían narraciones que sintetizan algún valor cultural. Sus protagonistas son los héroes de esa cultura. Esos valores son las creencias subyacentes en la cultura. Los ritos son las tradiciones que repetimos año con año, recordando aquellas historias y aquellos héroes. Los símbolos son los objetos que nos recuerdan todo aquello.</p><p>El decorado árbol navideño es un símbolo que nos remite a una tradición: la celebración hacia fin de año de la Navidad, en familia, con cena, regalos y otras actividades. La tradición, a su vez, nos remite a una narración y a un héroe: la historia de la natividad de Jesús en Belén. Por supuesto, no había pinos ni nieve en las inmediaciones de Judea cuando el posible nacimiento de Jesús. Son símbolos que se fueron incorporando de distintas tradiciones y que fueron enriqueciendo la cultura contemporánea. Todas nuestras tradiciones son ahora la suma compleja de grandes culturas que han ido nutriendo a la nuestra.</p><p>Lo anterior nos demuestra lo más importante: la cultura es algo vivo. Si cada familia y cada empresa y cada grupo humano tiene la suya propia, quiere decir que cada persona es capaz de aportar, moldear y evolucionar elementos de las culturas en las cuales se desarrolló. En la medida en la que más gente adopta y sigue esos cambios, la cultura global se transforma. Y los cambios se adoptan pues se percibe valor en ello. Buscar evolucionar la cultura es buscar el cambio social y, con ello, el de todos nosotros. Es labor de los educadores y de todo el sector del conocimiento el trabajar para evolucionar la cultura siempre hacia el bien común.</p>",
    bios: [
      {
        nombre: "Jorge Llaguno",
        bio: "Profesor con amplia experiencia, con una trayectoria demostrada en el ámbito de la gestión educativa. Profesional de la educación con sólidas competencias en liderazgo, negociación, comportamiento humano y organizacional, planificación empresarial, habilidades analíticas y mentoría."
      }
    ]
  },
  {
    slug: "cultura-de-alto-rendimiento",
    titulo: "Cultura de alto rendimiento",
    etiqueta: CULTURA,
    autores: [
      "Jorge Llaguno"
    ],
    fecha: "21 ene 2026",
    duracion: null,
    youtube: null,
    portada: "/images/conversaciones-sumun/notas/cultura-alto-rendimiento.webp",
    resumen: "Si la cultura es el conjunto de creencias, actividades y objetos que definen a un grupo humano, una cultura de alto rendimiento se caracterizará por…",
    cuerpo: "<p>Si la cultura es el conjunto de creencias, actividades y objetos que definen a un grupo humano, una cultura de alto rendimiento se caracterizará por incorporar dicho calificativo en sus tres dimensiones. La parte clave es entender lo que significa ese “alto rendimiento”.</p><p>Si la cultura se entiende como un sistema que construye el futuro, tiene sentido hablar de un rendimiento. No todas las culturas se miran a sí mismas de esa forma. Pueden verse tan sólo como “guardianas de la tradición”, es decir, para proteger el pasado. Culturas así tienden a estancarse, pues lo importante no es “rendir”, sino “perpetuar”.</p><p>Históricamente, muchas culturas se han caracterizado por esa segunda noción y terminan por moverse en círculos, sin avance, sin evolución y estacionando a sus miembros. Dentro de sus creencias básicas está el pensar al ser humano como un ser ya completo, “terminado” y sin capacidad de evolucionar; por tanto, sólo se puede mantener o degradar. De ahí su afán estaticista.</p><p>En cambio, culturas como la griega o la romana, que luego permearon en Europa, partían del primer supuesto: que eran constructoras de futuro y, por tanto, se enfocaban en evolucionar hacia algo mejor de forma constante. Eso permitió una visión de expansión territorial, de avances científicos y de civilizaciones cada vez más complejas.</p><p>Por supuesto, esto tuvo también su parte negativa, pues dio lugar a la conquista, al colonialismo y a los avances en tecnología de guerra. Ambas visiones tienen sus áreas de oportunidad; sin embargo, la que ha dado más frutos al desarrollo humano es la percepción de construcción de futuro.</p><p>Una cultura de alto rendimiento se ve a sí misma de esa forma. Dentro de sus creencias básicas, se percibe al ser humano como perfectible, como un ser inacabado, capaz de seguir evolucionando en lo individual y en conjunto. Se ve a la realidad como una oportunidad de aprendizaje y de transformación.</p><p>Dichas creencias se traducen en actividades productivas: se realizan y se celebran los viajes, la consecución de grandes hitos constructivos y la culminación de niveles educativos. Lo más importante es que siempre se perciben como pasos hacia algo más grande.</p><p>No se logra el “gran viaje”, sino el hito que representa, de cara al siguiente. Lo importante no es el logro finito, sino lo que habla en términos de avance más allá.</p><p>Como los sellos en un pasaporte, que se convierten a la vez en experiencias logradas y en el reto de nuevos viajes, más experiencias similares. Los niveles educativos nos traen distintos distintivos, diplomas e investiduras que hablan de los estadios que hemos cursado, pero también de los niveles hacia los cuales ahora podemos avanzar.</p><p>Aquí entra un tema crucial: premiar demasiado el logro no es fomentar una cultura de rendimiento, sino una de medición. Con frecuencia, como sociedad, premiamos la mejor evaluación o el término del ciclo escolar, y no el esfuerzo, el intento constante y la amplitud de los avances. Esto puede rápidamente convertir una cultura de rendimiento en una cultura estática.</p><p>En el fondo, estamos hablando de esperanza. Una cultura de alto rendimiento tiene esperanza en el futuro y la confía a sus miembros a través de entrenamiento, medición, retos y celebrando cada nuevo triunfo como avance, no como premio último.</p><p>En la educación, una cultura de alto rendimiento se traduce en compartir con el educando sus avances personales y las posibilidades que va alcanzando. Evitar el sólo premiar avances estandarizados y, en cambio, acompañar al estudiante de forma puntual e individual en sus avances.</p><p>Celebrar los ciclos educativos tiene sus puntos buenos, pero puede pronto convertirse en algo cronológico y no esperanzador.</p><p>Es algo así como entregar reconocimientos en la empresa a quien ha cumplido 30 años trabajando ahí. Es un premio “inevitable”, pero que habla poco de lo que la persona ha contribuido. Una verdadera cultura de alto rendimiento personaliza el avance.</p><p>Da seguimiento al rendimiento individual, a sus logros y a sus potencialidades. Es aquí en donde las nuevas herramientas nos permitirán apoyar mejor a los educandos.</p>",
    bios: [
      {
        nombre: "Jorge Llaguno",
        bio: "Profesor con amplia experiencia, con una trayectoria demostrada en el ámbito de la gestión educativa. Profesional de la educación con sólidas competencias en liderazgo, negociación, comportamiento humano y organizacional, planificación empresarial, habilidades analíticas y mentoría."
      }
    ]
  },
  {
    slug: "cultura-de-mentalidad-abierta",
    titulo: "Cultura de Mentalidad abierta",
    etiqueta: CULTURA,
    autores: [
      "Jorge Llaguno"
    ],
    fecha: "21 ene 2026",
    duracion: null,
    youtube: null,
    portada: "/images/conversaciones-sumun/notas/cultura-mentalidad-abierta.webp",
    resumen: "La Dra. Carol Dweck publicó en 2006 su libro Mindset: The New Psychology of Success , en el cual hablaba de sus descubrimientos de más de 20 años en…",
    cuerpo: "<p>La Dra. Carol Dweck publicó en 2006 su libro <em>Mindset: The New Psychology of Success</em>, en el cual hablaba de sus descubrimientos de más de 20 años en pedagogía. Descubrió que desde etapas tempranas, las niñas y niños podían dividirse en dos grandes grupos: aquellos con una mentalidad que la Dra. Dweck describiría como “fija”, por oposición a otros que tenían la mentalidad “abierta”. Lo interesante de sus observaciones era el impacto que estas dos formas distintas de ver la vida tenían en la vida de los educandos.</p><p>La mentalidad fija se caracterizaba por pensar al sujeto como algo ya “definido”. Las capacidades son innatas y, o se tienen o no. Esta concepción limitaba las aspiraciones del educando, pues asumía que jamás podría remontar un cierto nivel en sus talentos: “nunca seré bueno en matemáticas”, “no tengo talento artístico”, eran expresiones comunes. Los niños con esta mentalidad tendían a evitar cosas nuevas y se apegaban a lo que les había funcionado en el pasado.</p><p>Si se enfrentaban a conocimientos nuevos y complejos, preferían regresar a aquellas materias y tópicos que manejaban mejor. Al ser cuestionados sobre sus posibles fallas en alguna materia, solían poner el problema fuera de ellos mismos o en su creencia de un límite a su capacidad.</p><p>La mentalidad abierta, por oposición, parte de la persona como un ente “en proceso”, cambiante, evolucionando, capaz de aprender siempre, de mejorar y de crecer gracias al estudio, al entrenamiento y la práctica. Cuando se enfrentaban a algún fracaso, lejos de renunciar, buscaban nuevas formas de enfrentar el reto hasta lograr avances. Buscaban nuevos caminos, pedían ayuda, imitaban, cambiaban y probaban.</p><p>Uno podría pensar en un optimismo exacerbado, pero la Dra. Dweck señalaba que los niños nunca perdían la objetividad sobre sus capacidades: sabían reconocer el talento en otros, pero eso no los limitaba en cuanto a sus propios avances. Es como si reconocieran que el no tener la disposición innata para alguna actividad no los excluía de aprenderla, practicarla y disfrutarla hasta donde les resultara posible. Las propuestas de la Dra. Dweck tuvieron un eco impresionante en el mundo empresarial y social.</p><p>Psicólogos y neurólogos se apresuraron a incorporar dicha distinción en sus observaciones y ayudaron a cimentar una visión también del adulto, de forma similar: aquellos que prefieren siempre defender el pasado, su forma de hacer las cosas y la tradición, frente a aquellos que se decantan por probar, experimentar, aprender nuevas cosas, desaprender creencias y reinventarse continuamente.</p><p>Los primeros terminaban siempre en posiciones estáticas, sin avance. Los segundos terminaban por liderar grupos o emprender.</p><p>Es interesante reconocer que la Mentalidad Abierta tiene mucho en común con la Cultura de Alto Rendimiento, en tanto ambas parten del supuesto de la posibilidad continua de mejora y evolución.</p><p>De la misma forma, las Culturas Estáticas que se autoperciben como defensoras del pasado tienden a emparentarse con la Mentalidad Fija.</p><p>Y aquí lo más fascinante fue el hallazgo final de la Dra. Dweck: que dichas mentalidades son dinámicas en las personas. Particularmente en los infantes, era posible que se movieran entre ambas a lo largo de las semanas, los días e, incluso, las horas.</p><p>Lo que más ayudaba era un reforzamiento constante a una visión de esperanza, en vez de una visión comparativa. Dar a la niña o niño nuevas oportunidades, felicitar por intentar las cosas y no tanto por lograrlas.</p><p>Al ver el logro como resultado del esfuerzo, los sistemas educativos ayudaban a los niños a valorar más el intentar que el alcanzar. Y en el fondo, sólo se alcanza cuando se intenta una y otra vez.</p><p>Parece entonces que el verdadero rol de los educadores no está en medir avances, sino en impulsar mentalidades abiertas, de intento y de experimentación, que llevan a la creación de culturas de alto rendimiento.</p>",
    bios: [
      {
        nombre: "Jorge Llaguno",
        bio: "Profesor con amplia experiencia, con una trayectoria demostrada en el ámbito de la gestión educativa. Profesional de la educación con sólidas competencias en liderazgo, negociación, comportamiento humano y organizacional, planificación empresarial, habilidades analíticas y mentoría."
      }
    ]
  },
  {
    slug: "la-escuela-como-casa-y-mundo-resignificando-el-sentido",
    titulo: "La escuela como casa y mundo: resignificando el sentido",
    etiqueta: CURRICULAR,
    autores: [
      "Renato Opertti"
    ],
    fecha: "07 ago 2025",
    duracion: "16:28 min",
    youtube: "6bJ-Z9c5YRU",
    portada: null,
    resumen: "Más que un lugar de instrucción, la escuela puede ser hogar, comunidad y punto de partida para el cambio. Esta visión invita a transformar la escuela en un…",
    cuerpo: "<p>Más que un lugar de instrucción, la escuela puede ser hogar, comunidad y punto de partida para el cambio. Esta visión invita a transformar la escuela en un espacio significativo, donde habitar, aprender y construir juntos nuevas formas de vivir y convivir.</p>",
    bios: [
      {
        nombre: "Renato Opertti",
        bio: "(Mag.) Sociólogo y Magíster en Investigación Educativa por la Universidad de la República (Uruguay). Profesor universitario, conferencista y consultor internacional con amplia experiencia en currículo, inclusión y transformación educativa. Ha asesorado a gobiernos y organismos en más de 80 países. Su trabajo se centra en políticas educativas y renovación del aprendizaje."
      }
    ]
  },
  {
    slug: "conectar-pensar-y-educar-en-tiempos-complejos",
    titulo: "Conectar, pensar y educar en tiempos complejos",
    etiqueta: CURRICULAR,
    autores: [
      "Renato Opertti"
    ],
    fecha: "06 ago 2025",
    duracion: "20:40 min",
    youtube: "6aC4YVHTlc4",
    portada: null,
    resumen: "En un entorno global marcado por la incertidumbre y el cambio acelerado, la educación debe preparar a estudiantes capaces de pensar críticamente, actuar con…",
    cuerpo: "<p>En un entorno global marcado por la incertidumbre y el cambio acelerado, la educación debe preparar a estudiantes capaces de pensar críticamente, actuar con autonomía y adaptarse con sentido. Esta propuesta invita a repensar el rol de la escuela como guía en medio de la complejidad contemporánea.</p>",
    bios: [
      {
        nombre: "Renato Opertti",
        bio: "(Mag.) Sociólogo y Magíster en Investigación Educativa por la Universidad de la República (Uruguay). Profesor universitario, conferencista y consultor internacional con amplia experiencia en currículo, inclusión y transformación educativa. Ha asesorado a gobiernos y organismos en más de 80 países. Su trabajo se centra en políticas educativas y renovación del aprendizaje."
      }
    ]
  },
  {
    slug: "educacion-global-entre-lo-local-y-lo-global",
    titulo: "Educación Global: Entre lo local y lo global",
    etiqueta: CURRICULAR,
    autores: [
      "Renato Opertti"
    ],
    fecha: "04 ago 2025",
    duracion: "21:49 min",
    youtube: "Ff-CB60s1NE",
    portada: null,
    resumen: "Frente a un mundo hiperconectado, surge el desafío de educar personas con mirada global pero firmemente ancladas en sus contextos. Este enfoque global…",
    cuerpo: "<p>Frente a un mundo hiperconectado, surge el desafío de educar personas con mirada global pero firmemente ancladas en sus contextos. Este enfoque global propone una educación que integra lo tecnológico con lo cultural, y que potencia identidades sólidas en diálogo con el mundo.</p>",
    bios: [
      {
        nombre: "Renato Opertti",
        bio: "(Mag.) Sociólogo y Magíster en Investigación Educativa por la Universidad de la República (Uruguay). Profesor universitario, conferencista y consultor internacional con amplia experiencia en currículo, inclusión y transformación educativa. Ha asesorado a gobiernos y organismos en más de 80 países. Su trabajo se centra en políticas educativas y renovación del aprendizaje."
      }
    ]
  },
  {
    slug: "episodio-1-puede-la-inteligencia-artificial-mejorar-el-aprendizaje",
    titulo: "Episodio 1: ¿Puede la Inteligencia Artificial mejorar el aprendizaje?",
    etiqueta: MENOS,
    autores: [
      "Cristóbal Cobo"
    ],
    fecha: "05 nov 2025",
    duracion: "02:03 min",
    youtube: "yiKlRu387Yw",
    portada: null,
    resumen: "En este primer episodio, Cristóbal Cobo —investigador en educación y tecnología— reflexiona sobre el potencial y las limitaciones de la inteligencia…",
    cuerpo: "<p>En este primer episodio, Cristóbal Cobo —investigador en educación y tecnología— reflexiona sobre el potencial y las limitaciones de la inteligencia artificial en contextos educativos. ¿Está realmente diseñada para enseñar? ¿Qué riesgos implica su uso con niños y jóvenes? Una mirada crítica y fundamentada que invita a cuestionar antes de implementar, y a poner la evidencia al centro del debate educativo.</p>",
    bios: [
      {
        nombre: "Cristóbal Cobo",
        bio: "(PhD) Especialista Senior en Educación y Tecnología. Fundó y dirigió el Centro de Estudios – Fundación Ceibal (2014-2019). Investigador asociado del Instituto de Internet de la Universidad de Oxford (2009-2019). El trabajo de Cobo está en la intersección entre el futuro del aprendizaje, culturas de innovación y las tecnologías centradas en las personas."
      }
    ]
  },
  {
    slug: "episodio-2-la-ia-como-tutor-apoyo-o-riesgo",
    titulo: "Episodio 2: La IA como Tutor, ¿apoyo o riesgo?",
    etiqueta: MENOS,
    autores: [
      "Cristóbal Cobo"
    ],
    fecha: "05 nov 2025",
    duracion: "02:17 min",
    youtube: "YZjt0VSQtCI",
    portada: null,
    resumen: "Cristóbal Cobo explora cómo la inteligencia artificial podría funcionar como una herramienta de tutoría, sin reemplazar nunca la interacción humana que…",
    cuerpo: "<p>Cristóbal Cobo explora cómo la inteligencia artificial podría funcionar como una herramienta de tutoría, sin reemplazar nunca la interacción humana que define la educación de calidad. A partir de investigaciones emergentes, plantea los usos adecuados de la IA para retroalimentación y práctica académica, destacando la necesidad de supervisión adulta y el rol irremplazable de los docentes. Un llamado a no buscar respuestas automáticas, sino procesos que fortalezcan el pensamiento crítico.</p>",
    bios: [
      {
        nombre: "Cristóbal Cobo",
        bio: "(PhD) Especialista Senior en Educación y Tecnología. Fundó y dirigió el Centro de Estudios – Fundación Ceibal (2014-2019). Investigador asociado del Instituto de Internet de la Universidad de Oxford (2009-2019). El trabajo de Cobo está en la intersección entre el futuro del aprendizaje, culturas de innovación y las tecnologías centradas en las personas."
      }
    ]
  },
  {
    slug: "episodio-3-pensamiento-critico-en-la-era-de-la-ia",
    titulo: "Episodio 3: Pensamiento crítico en la era de la IA",
    etiqueta: MENOS,
    autores: [
      "Cristóbal Cobo"
    ],
    fecha: "05 nov 2025",
    duracion: "01:48 min",
    youtube: "GfWfEwV4kII",
    portada: null,
    resumen: "En este episodio, Cristóbal Cobo plantea una idea esencial: la inteligencia artificial puede ser una herramienta útil, pero no reemplaza lo más valioso de…",
    cuerpo: "<p>En este episodio, Cristóbal Cobo plantea una idea esencial: la inteligencia artificial puede ser una herramienta útil, pero no reemplaza lo más valioso de la educación: la formación de personas autónomas y críticas. A través de reflexiones profundas, nos recuerda que el pensamiento crítico no pasa de moda, y que debemos seguir fomentándolo a través del diálogo, la lectura, el debate y la capacidad de hacerse preguntas incómodas. La IA cambia, pero el criterio permanece.</p>",
    bios: [
      {
        nombre: "Cristóbal Cobo",
        bio: "(PhD) Especialista Senior en Educación y Tecnología. Fundó y dirigió el Centro de Estudios – Fundación Ceibal (2014-2019). Investigador asociado del Instituto de Internet de la Universidad de Oxford (2009-2019). El trabajo de Cobo está en la intersección entre el futuro del aprendizaje, culturas de innovación y las tecnologías centradas en las personas."
      }
    ]
  },
  {
    slug: "como-la-tecnologia-impulsa-los-procesos-en-la-escuela",
    titulo: "¿Cómo la tecnología impulsa los procesos en la escuela?",
    etiqueta: MENOS,
    autores: [
      "Richard Culatta"
    ],
    fecha: "06 ago 2025",
    duracion: "52:31 min",
    youtube: "LEBhjxwr9Bw",
    portada: null,
    resumen: "En el marco del IX Encuentro Nacional de Educación Privada, Richard Culatta —experto en innovación educativa y CEO de ISTE— comparte una visión poderosa…",
    cuerpo: "<p>En el marco del IX Encuentro Nacional de Educación Privada, Richard Culatta —experto en innovación educativa y CEO de ISTE— comparte una visión poderosa sobre el impacto real de la tecnología en las escuelas. Una ponencia que invita a replantear su uso más allá de lo digital, enfocándose en cómo puede transformar los procesos de enseñanza, aprendizaje y liderazgo.</p>",
    bios: [
      {
        nombre: "Richard Culatta",
        bio: "(EdD) Especialista en innovación educativa y liderazgo en tecnología aplicada al aprendizaje. CEO de ISTE + ASCD, organización global que impulsa prácticas educativas transformadoras. Fue Director de Tecnología Educativa del Departamento de Educación de EE. UU. Su trabajo se centra en el uso estratégico de la tecnología para mejorar el aprendizaje."
      }
    ]
  }
];

export const notas: Nota[] = [ideas, ...replicadas];

export const notaPorSlug = (slug: string) => notas.find((nota) => nota.slug === slug);
