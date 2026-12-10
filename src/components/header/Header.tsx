"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { prefetchRouteAssets } from "@/components/motion/routeAssets";

import styles from "./header.module.css";

type SubItem = { label: string; href: string; description?: string };
// Menú grande (como "Actualidad" en sumunlatam.com): bajada, columnas y una tarjeta destacada a la derecha.
type Mega = {
  text: string;
  feature: { image: string; title: string; text: string; href: string; cta: string };
};
// Bloque extra dentro del desplegable simple (p. ej. "Beneficios por perfil" en Visión del producto).
type Group = { label: string; items: SubItem[] };
type NavItem = { label: string; href: string; items?: SubItem[]; group?: Group; mega?: Mega };

// Las secciones sin página propia llevan a su bloque del home (ancla).
const navItems: NavItem[] = [
  {
    label: "Visión del producto",
    href: "/vision-general",
    items: [
      { label: "Visión general", href: "/vision-general", description: "Nuestro sistema educativo" },
      { label: "Inteligencia curricular", href: "/inteligencia-curricular", description: "Micro y macrohabilidades" },
      { label: "Menos pantallas, más tecnología", href: "/menos-pantallas-mas-tecnologia", description: "IA y datos al servicio del aprendizaje" },
      { label: "Cultura de la evolución", href: "/cultura-de-la-evolucion", description: "Mucho más que solo ambiente" },
      { label: "Inglés", href: "/ingles", description: "Sumun + Richmond Solution" },
    ],
    // Landings por perfil (las mismas que enlaza "Para quién es Sumun" en el home).
    group: {
      label: "Beneficios por perfil",
      items: [
        { label: "Directivos", href: "/para-directivos", description: "Decidir a tiempo" },
        { label: "Maestros", href: "/para-maestros", description: "Enfoque + tiempo" },
        { label: "Familias", href: "/para-familias", description: "Confianza + acompañamiento" },
        { label: "Estudiantes", href: "/para-estudiantes", description: "Autonomía + seguridad" },
      ],
    },
  },
  {
    label: "Conversaciones Sumun",
    href: "/conversaciones-sumun",
    items: [
      { label: "Conversaciones Sumun", href: "/conversaciones-sumun", description: "Voces que inspiran nuevos caminos" },
      { label: "Serie documental", href: "/#serie", description: "La génesis de Sumun" },
    ],
  },
  {
    label: "Nosotros",
    href: "/identidad",
    items: [
      { label: "Identidad", href: "/identidad", description: "Propósito y valores de Sumun" },
      { label: "Impacto social", href: "/impacto-social", description: "Nuestro compromiso con la comunidad" },
      { label: "Nuestro equipo", href: "/#equipo", description: "Ellos lo hacen posible" },
      { label: "Nuestros aliados", href: "/#aliados" },
    ],
  },
  // Igual que el menú publicado en sumunlatam.com: "Actualidad" agrupa recursos, prensa y noticias.
  {
    label: "Actualidad",
    href: "/recursos",
    items: [
      { label: "Recursos", href: "/recursos", description: "Encuentra herramientas, materiales y contenidos para enriquecer la experiencia educativa." },
      { label: "Prensa", href: "/prensa", description: "Conoce las novedades, participaciones y menciones de Sumun en medios y eventos." },
      { label: "Noticias", href: "/noticias", description: "Descubre las últimas novedades, proyectos y avances de Sumun en educación y tecnología." },
    ],
    mega: {
      text: "Mantente al día con las novedades, recursos y contenidos que acompañan la evolución de la educación.",
      feature: {
        image: "/images/header/actualidad-conversaciones.webp",
        title: "Conversaciones Sumun",
        text: "Ideas, experiencias y nuevas miradas para conversar sobre el presente y futuro de la educación.",
        href: "/conversaciones-sumun",
        cta: "Saber más",
      },
    },
  },
  {
    label: "Diagnóstico IA",
    href: "/diagnostico",
    items: [
      { label: "Diagnóstico IA", href: "/diagnostico", description: "Mide la madurez en IA de tu colegio" },
      { label: "Masterclass", href: "/masterclass", description: "Cómo incorporar IA en educación" },
    ],
  },
];

const isInternal = (href: string) => href.startsWith("/");

// Páginas con hero oscuro: el header va en una píldora blanca (variante de Figma).
const PILL_ROUTES = [
  "/vision-general",
  "/inteligencia-curricular",
  "/cultura-de-la-evolucion",
  "/menos-pantallas-mas-tecnologia",
  "/ingles",
  // Vistas de la rama vistas-yohan que en Figma llevan el header como píldora blanca.
  "/tutor-ia",
  "/conversaciones-sumun",
  "/impacto-social",
  "/masterclass",
  "/congreso",
];

const subItems = (item: NavItem) => [...(item.items ?? []), ...(item.group?.items ?? [])];

// Todas las páginas del menú (sin anclas ni duplicados), para precargarlas.
const PREFETCH_ROUTES = Array.from(
  new Set(
    navItems
      .flatMap((item) => [item.href, ...subItems(item).map((sub) => sub.href)])
      .filter(isInternal)
      .map((href) => href.split("#")[0] || "/"),
  ),
);

function isActive(item: NavItem, pathname: string) {
  // Las notas (/conversaciones-sumun/[slug]) marcan su sección.
  if (pathname.startsWith(`${item.href}/`)) {
    return true;
  }
  return item.items ? subItems(item).some((sub) => sub.href === pathname) : item.href === pathname;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const pathname = usePathname();
  const router = useRouter();

  /*
   * Precarga todas las páginas del menú cuando el navegador queda libre.
   * Next solo precarga los <Link> visibles, y los del desplegable están ocultos: sin esto,
   * la primera navegación esperaba la descarga y la View Transition se saltaba o arrancaba tarde.
   */
  useEffect(() => {
    const prefetchAll = () => PREFETCH_ROUTES.forEach((href) => router.prefetch(href));
    // Safari no tiene requestIdleCallback: ahí se usa un timeout.
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(prefetchAll, { timeout: 1000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(prefetchAll, 600);
    return () => clearTimeout(timer);
  }, [router]);
  const pill = PILL_ROUTES.includes(pathname);
  const [scrolled, setScrolled] = useState(false);

  // Al bajar, el header queda fijo y pasa a una píldora de vidrio compacta.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Al cambiar de página se cierran los menús (ajuste de estado durante el render, sin efecto).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenu(null);
    setOpen(false);
  }

  // Escape cierra todo; el panel mobile también se cierra si la pantalla vuelve a ser ancha.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1101px)");
    const closeAll = () => {
      setOpen(false);
      setMenu(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAll();
      }
    };

    window.addEventListener("keydown", onKey);
    media.addEventListener("change", closeAll);
    return () => {
      window.removeEventListener("keydown", onKey);
      media.removeEventListener("change", closeAll);
    };
  }, []);

  // Pequeña demora al cerrar para que el mouse pueda pasar del link al panel.
  // Al abrir un menú se precargan sus páginas (por si el usuario hace click antes de la precarga general).
  const openMenu = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setMenu(label);
    const found = navItems.find((item) => item.label === label);
    (found ? subItems(found) : [])
      .filter((sub) => isInternal(sub.href))
      .forEach((sub) => {
        router.prefetch(sub.href.split("#")[0] || "/");
        // Y sus imágenes principales, para que al hacer click la página entre sin esperar.
        prefetchRouteAssets(sub.href);
      });
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMenu(null), 160);
  };

  return (
    <header
      className={scrolled ? `${styles.header} ${styles.headerScrolled}` : styles.header}
      style={{ viewTransitionName: "site-header" }}
    >
      <div className={pill || scrolled ? `${styles.bar} ${styles.barPill}` : styles.bar}>
        <Link href="/" className={styles.logoLink} aria-label="Sumun, inicio">
          {/* Logo de Figma remuestreado a su proporción final (99 × 30.4) a 3x para que se vea nítido. */}
          <img
            className={styles.logo}
            src="/images/header/logo@3x.png"
            alt="Sumun"
            width={99.01}
            height={30.36}
          />
        </Link>

        <nav aria-label="Principal" className={styles.nav}>
          {navItems.map((item) => {
            const active = isActive(item, pathname);
            const linkClass = active ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink;

            if (!item.items) {
              return (
                <Link key={item.label} href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              );
            }

            const expanded = menu === item.label;
            const panelId = `submenu-${item.label.replace(/\s+/g, "-").toLowerCase()}`;

            return (
              <div
                key={item.label}
                className={item.mega ? `${styles.navItem} ${styles.navItemMega}` : styles.navItem}
                onMouseEnter={() => openMenu(item.label)}
                onMouseLeave={scheduleClose}
                onFocus={() => openMenu(item.label)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                    scheduleClose();
                  }
                }}
              >
                <button
                  type="button"
                  className={linkClass}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setMenu(expanded ? null : item.label)}
                >
                  {item.label}
                  <img
                    className={expanded ? styles.chevronOpen : undefined}
                    src="/images/header/chevron-down.svg"
                    alt=""
                    width={24}
                    height={24}
                  />
                </button>

                {item.mega ? (
                  <div
                    id={panelId}
                    className={expanded ? `${styles.dropdown} ${styles.megaDropdown} ${styles.dropdownOpen}` : `${styles.dropdown} ${styles.megaDropdown}`}
                  >
                    <div className={styles.mega}>
                      <div className={styles.megaMain}>
                        <p className={styles.megaTitle}>{item.label}</p>
                        <p className={styles.megaText}>{item.mega.text}</p>
                        <ul className={styles.megaGrid}>
                          {item.items.map((sub) => (
                            <li key={sub.label}>
                              <Link href={sub.href} className={styles.megaItem} tabIndex={expanded ? 0 : -1} onClick={() => setMenu(null)}>
                                <span className={styles.megaItemTitle}>
                                  {sub.label}
                                  <span aria-hidden="true">→</span>
                                </span>
                                {sub.description ? <span className={styles.megaItemText}>{sub.description}</span> : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link href={item.mega.feature.href} className={styles.megaFeature} tabIndex={expanded ? 0 : -1} onClick={() => setMenu(null)}>
                        <span className={styles.megaFoto}>
                          <img src={item.mega.feature.image} alt="" width={809} height={740} loading="lazy" decoding="async" />
                          <span className={styles.megaPlay} aria-hidden="true" />
                        </span>
                        <span className={styles.megaFeatureTitle}>{item.mega.feature.title}</span>
                        <span className={styles.megaFeatureText}>{item.mega.feature.text}</span>
                        <span className={styles.megaCta}>
                          {item.mega.feature.cta}
                          <span aria-hidden="true">→</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div id={panelId} className={expanded ? `${styles.dropdown} ${styles.dropdownOpen}` : styles.dropdown}>
                    <ul className={styles.dropdownList}>
                      {item.items.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            href={sub.href}
                            className={sub.href === pathname ? `${styles.dropdownLink} ${styles.dropdownLinkActive}` : styles.dropdownLink}
                            tabIndex={expanded ? 0 : -1}
                            onClick={() => setMenu(null)}
                          >
                            <span className={styles.dropdownLabel}>{sub.label}</span>
                            {sub.description ? (
                              <span className={styles.dropdownDesc}>{sub.description}</span>
                            ) : null}
                          </Link>
                        </li>
                      ))}
                      {item.group ? (
                        <li className={styles.dropdownGroup}>
                          <p className={styles.dropdownGroupTitle}>{item.group.label}</p>
                          <ul className={styles.dropdownGroupGrid}>
                            {item.group.items.map((sub) => (
                              <li key={sub.label}>
                                <Link
                                  href={sub.href}
                                  className={sub.href === pathname ? `${styles.dropdownLink} ${styles.dropdownLinkActive}` : styles.dropdownLink}
                                  tabIndex={expanded ? 0 : -1}
                                  onClick={() => setMenu(null)}
                                >
                                  <span className={styles.dropdownLabel}>{sub.label}</span>
                                  {sub.description ? <span className={styles.dropdownDesc}>{sub.description}</span> : null}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </li>
                      ) : null}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <Link href="/tutor-ia" className={`btn ${styles.demo}`}>
          Demo IA
          <img src="/images/header/ai.svg" alt="" width={24} height={24} />
        </Link>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className={open ? styles.burgerOpen : styles.burger} />
        </button>
      </div>

      <div
        id="menu-mobile"
        className={open ? styles.panelOpen : styles.panel}
        hidden={!open}
      >
        <nav aria-label="Principal (mobile)" className={styles.panelNav}>
          {navItems.map((item) => {
            if (!item.items) {
              return (
                <Link key={item.label} href={item.href} className={styles.panelLink} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              );
            }

            const expanded = mobileSub === item.label;
            return (
              <div key={item.label}>
                <button
                  type="button"
                  className={styles.panelLink}
                  aria-expanded={expanded}
                  onClick={() => setMobileSub(expanded ? null : item.label)}
                >
                  {item.label}
                  <img
                    className={expanded ? styles.chevronOpen : undefined}
                    src="/images/header/chevron-down.svg"
                    alt=""
                    width={24}
                    height={24}
                  />
                </button>
                <ul className={expanded ? `${styles.panelSub} ${styles.panelSubOpen}` : styles.panelSub} hidden={!expanded}>
                  {item.items.map((sub) => (
                    <li key={sub.label}>
                      <Link
                        href={sub.href}
                        className={sub.href === pathname ? `${styles.panelSubLink} ${styles.dropdownLinkActive}` : styles.panelSubLink}
                        onClick={() => setOpen(false)}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                  {item.group ? (
                    <>
                      <li className={styles.panelSubGroup}>
                        {item.group.label}
                      </li>
                      {item.group.items.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            href={sub.href}
                            className={sub.href === pathname ? `${styles.panelSubLink} ${styles.dropdownLinkActive}` : styles.panelSubLink}
                            onClick={() => setOpen(false)}
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </>
                  ) : null}
                </ul>
              </div>
            );
          })}
        </nav>
        <Link href="/tutor-ia" className={`btn ${styles.panelDemo}`} onClick={() => setOpen(false)}>
          Demo IA
          <img src="/images/header/ai.svg" alt="" width={24} height={24} />
        </Link>
      </div>
    </header>
  );
}
