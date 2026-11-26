"use client";

import { useRef, useState, type KeyboardEvent } from "react";

import styles from "./comunidad.module.css";
import { REGISTRAR_URL } from "./links";

type Icono = "cpu" | "trending" | "school" | "dashboard" | "shield";
type Beneficio = { icon: Icono; title: string; text: string };
type Rol = {
  id: string;
  label: string;
  // Recorte de la foto dentro de su caja (valores de Figma).
  photo: { src: string; box: string; img: string };
  beneficios: Beneficio[];
};

const ICON_COLORS: Record<Icono, string> = {
  cpu: "#0083af",
  trending: "#f15a2e",
  school: "#00afa5",
  dashboard: "#0095cd",
  shield: "#268e9e",
};

// Beneficios de cada rol (sumunlatam.com/diagnosticoia).
const roles: Rol[] = [
  {
    id: "directivos",
    label: "Directivos",
    photo: { src: "/images/diagnostico/directiva.webp", box: styles.fotoDirectivos, img: styles.imgDirectivos },
    beneficios: [
      { icon: "cpu", title: "Obtenemos claridad sobre la madurez en IA", text: "Visualizamos el nivel de madurez en IA de toda la institución, no solo de un área." },
      { icon: "trending", title: "Identificamos brechas entre perfiles", text: "Detectamos diferencias entre perfiles (docentes, familias, estudiantes, administrativos) y priorizamos acciones." },
      { icon: "school", title: "Decidimos con datos concretos", text: "Contamos con información precisa para tomar decisiones y respaldar la inversión en formación o herramientas." },
      { icon: "dashboard", title: "Alineamos a nuestro equipo con una visión compartida", text: "Compartimos los resultados con nuestro equipo y alineamos un plan institucional de mejora." },
      { icon: "shield", title: "Posicionamos nuestra institución con evidencia", text: "Posicionamos a la institución como una que mide y gestiona la evolución digital con evidencia." },
    ],
  },
  {
    id: "estudiantes",
    label: "Estudiantes",
    photo: { src: "/images/diagnostico/estudiante.webp", box: styles.fotoEstudiantes, img: styles.imgEstudiantes },
    beneficios: [
      { icon: "cpu", title: "Nuestra experiencia importa", text: "Cómo usamos (o no usamos) la IA en el aprendizaje queda visible para la institución." },
      { icon: "trending", title: "Impulsamos mejoras reales", text: "Contribuimos a que la institución mejore prácticas, recursos y acompañamiento pensados para los estudiantes." },
      { icon: "school", title: "Nuestra voz influye", text: "Es una forma concreta de participar en decisiones que impactan nuestra experiencia educativa." },
      { icon: "dashboard", title: "Construimos una mejor institución", text: "Ayudamos a construir una institución más actualizada, inclusiva y alineada con las formas de aprender de hoy." },
      { icon: "shield", title: "Participamos de forma segura y sin evaluación", text: "Completarlo es breve, anónimo y sin calificación. No hay respuestas correctas o incorrectas." },
    ],
  },
  {
    id: "docentes",
    label: "Docentes",
    photo: { src: "/images/diagnostico/docente.webp", box: styles.fotoDocentes, img: styles.imgDocentes },
    beneficios: [
      { icon: "cpu", title: "Nuestra voz cuenta", text: "El diagnóstico refleja cómo se vive la IA en el aula, no solo desde la gestión institucional." },
      { icon: "trending", title: "Accedemos a formación que responde a nuestras necesidades", text: "Identificamos necesidades reales de formación y acompañamiento pedagógico para fortalecer nuestra práctica docente." },
      { icon: "school", title: "Obtenemos herramientas pensadas para nuestro trabajo", text: "Contribuimos a que las soluciones de IA en la institución respondan a los desafíos reales de la enseñanza." },
      { icon: "dashboard", title: "Construimos innovación junto a nuestra comunidad", text: "Fortalecemos una cultura donde la innovación se construye junto a quienes enseñamos cada día." },
      { icon: "shield", title: "Participamos de forma segura", text: "Responder es rápido, anónimo y nos permite aportar sin exponer opiniones personales." },
    ],
  },
  {
    id: "familia",
    label: "Familia",
    photo: { src: "/images/diagnostico/familia.webp", box: styles.fotoFamilia, img: styles.imgFamilia },
    beneficios: [
      { icon: "cpu", title: "Nuestra voz como familia importa", text: "Aportamos la mirada del hogar sobre el uso de la IA y el acompañamiento al aprendizaje de los estudiantes." },
      { icon: "trending", title: "Confiamos en una institución que escucha", text: "Ayudamos a que la institución comprenda las expectativas, inquietudes y necesidades de las familias." },
      { icon: "school", title: "Acompañamos la tecnología con confianza", text: "Contribuimos al desarrollo de políticas más claras sobre comunicación, ética y uso responsable de la inteligencia artificial." },
      { icon: "dashboard", title: "Fortalecemos la alianza familia–escuela", text: "Impulsamos una relación más cercana con la institución para acompañar la evolución digital del colegio." },
      { icon: "shield", title: "Participamos de forma simple y segura", text: "Responder es rápido, anónimo y no requiere conocimientos técnicos sobre inteligencia artificial." },
    ],
  },
  {
    id: "administrativo",
    label: "Administrativo",
    photo: { src: "/images/diagnostico/administrativo.webp", box: styles.fotoAdministrativo, img: styles.imgAdministrativo },
    beneficios: [
      { icon: "cpu", title: "Nuestro trabajo también impulsa la evolución", text: "Hacemos visible cómo la inteligencia artificial impacta los procesos administrativos, operativos y de gestión." },
      { icon: "trending", title: "Ganamos eficiencia en nuestro día a día", text: "Detectamos oportunidades de eficiencia sin perder el foco en el servicio a la comunidad." },
      { icon: "school", title: "Nuestra mirada completa el diagnóstico", text: "Aportamos una perspectiva esencial: la madurez institucional no es solo pedagógica." },
      { icon: "dashboard", title: "Mejoramos procesos y herramientas", text: "Contribuimos a priorizar mejoras en sistemas, flujos y herramientas del día a día." },
      { icon: "shield", title: "Participamos de forma rápida y confidencial", text: "Nuestra participación es rápida y anónima, y suma a un diagnóstico representativo de toda la institución." },
    ],
  },
];

// "Un diagnóstico construido por toda la comunidad educativa" (1100:7861, 1100:7702, 1100:7902).
export function ComunidadSection() {
  // En Figma la pestaña activa es "Administrativo".
  const [activo, setActivo] = useState(roles.length - 1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const rol = roles[activo];

  // Flechas arriba/abajo (y Inicio/Fin) recorren las pestañas, como pide el patrón de tabs.
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, number> = {
      ArrowDown: activo + 1,
      ArrowRight: activo + 1,
      ArrowUp: activo - 1,
      ArrowLeft: activo - 1,
      Home: 0,
      End: roles.length - 1,
    };
    if (!(event.key in keys)) {
      return;
    }
    event.preventDefault();
    const next = (keys[event.key] + roles.length) % roles.length;
    setActivo(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className={styles.section} aria-labelledby="comunidad-title">
      <div className={styles.stage}>
        <div className={styles.header}>
          <h2 id="comunidad-title" className={styles.title}>
            Un diagnóstico construido por toda la comunidad educativa
          </h2>
          <p className={styles.lead}>
            Cada rol aporta información clave para comprender cómo se vive la inteligencia
            artificial en la institución y convertir esos datos en decisiones estratégicas que
            beneficien a todos.
          </p>
        </div>

        <div className={styles.grid}>
          <div
            className={styles.roles}
            role="tablist"
            aria-label="Roles de la comunidad educativa"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
          >
            {roles.map((item, index) => {
              const selected = index === activo;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`rol-${item.id}`}
                  aria-selected={selected}
                  aria-controls="rol-panel"
                  tabIndex={selected ? 0 : -1}
                  className={selected ? `${styles.rol} ${styles.rolActivo}` : styles.rol}
                  onClick={() => setActivo(index)}
                >
                  <span className={`${styles.foto} ${item.photo.box}`} aria-hidden="true">
                    <img loading="lazy" decoding="async" className={item.photo.img} src={item.photo.src} alt="" />
                  </span>
                  <span className={styles.rolLabel}>{item.label}</span>
                  <img loading="lazy" decoding="async"
                    className={styles.flecha}
                    src="/images/diagnostico/flecha-rol.svg"
                    alt=""
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <ul
            key={rol.id}
            id="rol-panel"
            className={styles.beneficios}
            role="tabpanel"
            aria-labelledby={`rol-${rol.id}`}
          >
            {rol.beneficios.map((beneficio) => (
              <li key={beneficio.title} className={styles.beneficio}>
                <span className={styles.badge} style={{ background: ICON_COLORS[beneficio.icon] }} aria-hidden="true">
                  <img loading="lazy" decoding="async" src={`/images/diagnostico/ic-${beneficio.icon}.svg`} alt="" width={20} height={20} />
                </span>
                <span className={styles.beneficioText}>
                  <span className={styles.beneficioTitle}>{beneficio.title}</span>
                  <span className={styles.beneficioDesc}>{beneficio.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <a href={REGISTRAR_URL} className={`btn ${styles.button}`}>
          Registrar institución
        </a>
      </div>

      {/* Onda de vidrio (1439 × 778, estirada como en Figma): pasa por encima del modelo de madurez. */}
      <div className={styles.onda} aria-hidden="true">
        <img loading="lazy" decoding="async" src="/images/diagnostico/onda.webp" alt="" />
      </div>
    </section>
  );
}
