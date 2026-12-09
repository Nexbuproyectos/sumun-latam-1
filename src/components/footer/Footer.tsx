import Link from "next/link";

import styles from "./footer.module.css";

// Páginas que todavía viven solo en el sitio actual (WordPress).
const SITIO = "https://sumunlatam.com";

const columnas = [
  {
    title: "Nosotros",
    links: [
      { label: "Nuestro equipo", href: "/#equipo" },
      { label: "Identidad", href: "/identidad" },
      { label: "Impacto social", href: "/impacto-social" },
    ],
  },
  {
    title: "Conversaciones Sumun",
    links: [
      { label: "Inteligencia curricular", href: "/inteligencia-curricular" },
      { label: "Menos pantallas, más tecnología", href: "/menos-pantallas-mas-tecnologia" },
      { label: "Cultura de la evolución", href: "/cultura-de-la-evolucion" },
      { label: "Inglés", href: "/ingles" },
    ],
  },
  {
    title: "Novedades",
    links: [
      { label: "Sumun Data Center", href: `${SITIO}/sumun-data-center/` },
      { label: "Sumun Home", href: `${SITIO}/sumun-home/` },
      { label: "Sumun Office", href: `${SITIO}/sumun-office/` },
      { label: "Prensa", href: "/prensa" },
    ],
  },
];

const legales = [
  { label: "Políticas de privacidad", href: `${SITIO}/politicas-de-privacidad/` },
  { label: "Términos del servicio", href: `${SITIO}/terminos-del-servicio/` },
  { label: "Ajustes de cookies", href: `${SITIO}/ajustes-de-cookies/` },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <img loading="lazy" decoding="async"
              className={styles.logo}
              src="/images/footer/logo-blanco@3x.png"
              alt="Sumun"
              width={150.04}
              height={46.77}
            />
            <p className={styles.tagline}>
              Lideramos la nueva revolución educativa con IA y datos.
            </p>
          </div>

          <nav className={styles.columns} aria-label="Pie de página">
            {columnas.map((columna) => (
              <div key={columna.title} className={styles.column}>
                <p className={styles.columnTitle}>{columna.title}</p>
                <ul className={styles.links}>
                  {columna.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <Link href="/tutor-ia" className={styles.tutor}>
            <span className={styles.tutorHead}>
              <span className={styles.tutorTitle}>
                Tutor IA
                <span className={styles.stars} aria-hidden="true">
                  <img loading="lazy" decoding="async"
                    src="/images/footer/estrellas.svg"
                    alt=""
                    width={19.27}
                    height={20.11}
                  />
                </span>
              </span>
              <img loading="lazy" decoding="async"
                src="/images/footer/abrir.svg"
                alt=""
                width={24}
                height={24}
              />
            </span>
            <span className={styles.tutorText}>
              Conoce cómo impulsamos la educación con inteligencia artificial.
            </span>
          </Link>
        </div>

        <div className={styles.bottom}>
          <div className={styles.credits}>
            <p>© {new Date().getFullYear()} Sumun. Todos los derechos reservados.</p>
            <ul className={styles.legal}>
              {legales.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.social}>
            <a href="https://www.instagram.com/sumunlatam/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <img loading="lazy" decoding="async"
                src="/images/footer/instagram.svg"
                alt=""
                width={24}
                height={24}
              />
            </a>
            <a href="https://www.youtube.com/@SumunLatam" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <img loading="lazy" decoding="async"
                src="/images/footer/youtube.svg"
                alt=""
                width={24}
                height={24}
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
