"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import styles from "./recursos.module.css";
import { recursos } from "./recursos-data";
import type { Recurso } from "./tipos";

const POR_PAGINA = 6;

type Grupo = "para" | "pilares" | "temas" | "tipo";
type Seleccion = Record<Grupo, string[]>;

// Grupos del panel "Filtrar Recursos" del sitio publicado, con sus opciones en el mismo orden.
const GRUPOS: { key: Grupo; label: string; opciones: string[] }[] = [
  {
    key: "para",
    label: "Recursos para",
    opciones: ["Centro de innovación UC", "Directivos", "Docentes", "Familias", "IA", "Recursos exclusivos", "Unesco"],
  },
  { key: "pilares", label: "Pilares", opciones: ["Cultura de Evolución", "IA", "Menos Pantallas, Más Tecnología"] },
  { key: "temas", label: "Tema", opciones: ["Animales", "Civilizaciones", "Evaluación", "Familia", "Personas"] },
  { key: "tipo", label: "Tipo de recurso", opciones: ["Artículos", "Infografía", "Informes", "Videos"] },
];

const VACIA: Seleccion = { para: [], pilares: [], temas: [], tipo: [] };

const normalizar = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

// Dentro de un grupo alcanza con una opción; entre grupos se tienen que cumplir todos.
function filtrar(lista: Recurso[], seleccion: Seleccion, busqueda: string) {
  const q = normalizar(busqueda.trim());
  return lista.filter((r) => {
    const grupos = GRUPOS.every(({ key }) => seleccion[key].length === 0 || seleccion[key].some((o) => r[key].includes(o)));
    const texto = !q || normalizar(`${r.title} ${r.extracto ?? ""} ${r.autor ?? ""}`).includes(q);
    return grupos && texto;
  });
}

// Páginas a mostrar: primera, última y vecinas de la actual, con "…" en los saltos.
function paginas(total: number, actual: number) {
  const lista: (number | "…")[] = [];
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || Math.abs(p - actual) <= 1) {
      lista.push(p);
    } else if (lista[lista.length - 1] !== "…") {
      lista.push("…");
    }
  }
  return lista;
}

export function RecursosLibreria() {
  const [busqueda, setBusqueda] = useState("");
  const [aplicada, setAplicada] = useState<Seleccion>(VACIA);
  const [borrador, setBorrador] = useState<Seleccion>(VACIA);
  const [panel, setPanel] = useState(false);
  const [pagina, setPagina] = useState(1);
  const [video, setVideo] = useState<Recurso | null>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const libreria = useRef<HTMLDivElement>(null);

  const resultados = useMemo(() => filtrar(recursos, aplicada, busqueda), [aplicada, busqueda]);
  const enBorrador = useMemo(() => filtrar(recursos, borrador, busqueda).length, [borrador, busqueda]);
  const totalPaginas = Math.max(1, Math.ceil(resultados.length / POR_PAGINA));
  const actual = Math.min(pagina, totalPaginas);
  const visibles = resultados.slice((actual - 1) * POR_PAGINA, actual * POR_PAGINA);
  const hayFiltros = busqueda.trim() !== "" || GRUPOS.some(({ key }) => aplicada[key].length > 0);

  // Escape cierra el panel de filtros.
  useEffect(() => {
    if (!panel) {
      return;
    }
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setPanel(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel]);

  const alternar = (grupo: Grupo, opcion: string) =>
    setBorrador((s) => ({
      ...s,
      [grupo]: s[grupo].includes(opcion) ? s[grupo].filter((o) => o !== opcion) : [...s[grupo], opcion],
    }));

  const aplicar = () => {
    setAplicada(borrador);
    setPagina(1);
    setPanel(false);
  };

  const limpiar = () => {
    setAplicada(VACIA);
    setBorrador(VACIA);
    setBusqueda("");
    setPagina(1);
  };

  const irA = (p: number) => {
    setPagina(p);
    libreria.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const abrirVideo = (recurso: Recurso) => {
    setVideo(recurso);
    dialogo.current?.showModal();
  };

  return (
    <>
      <section className={styles.hero} aria-labelledby="recursos-title">
        <div className={styles.heroFondo} aria-hidden="true" />
        <div className={styles.heroTexto}>
          <p className={styles.eyebrow}>Recursos gratuitos educativos</p>
          <h1 id="recursos-title" className={styles.titulo}>
            Inspírate y
            <br />
            <span className={styles.tituloDegrade}>potencia tu conocimiento</span>
          </h1>
          <p className={styles.lead}>
            Accede a videos, guías y más materiales que acompañan a estudiantes, maestros y familias a ser su mejor
            versión.
          </p>
          <div className={styles.buscador}>
            <label className={styles.busqueda}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2" />
                <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="sr-only">Buscar recursos</span>
              <input
                type="search"
                placeholder="Buscar..."
                value={busqueda}
                onChange={(event) => {
                  setBusqueda(event.target.value);
                  setPagina(1);
                }}
              />
            </label>
            <button
              type="button"
              className={styles.filtrar}
              aria-expanded={panel}
              aria-controls="panel-filtros"
              onClick={() => {
                setBorrador(aplicada);
                setPanel(true);
              }}
            >
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M4 7h10M18 7h2M4 17h4M12 17h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="16" cy="7" r="2" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="10" cy="17" r="2" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              Filtrar
            </button>
          </div>
        </div>
      </section>

      <section ref={libreria} className={styles.libreria} aria-labelledby="libreria-title">
        <div className={styles.libreriaCabecera}>
          <h2 id="libreria-title" className={styles.libreriaTitulo}>
            Librería de recursos
          </h2>
          {hayFiltros ? (
            <button type="button" className={styles.limpiar} onClick={limpiar}>
              Limpiar filtros
            </button>
          ) : null}
        </div>

        {visibles.length === 0 ? (
          <p className={styles.vacio}>No encontramos recursos con esos filtros. Prueba con otra búsqueda.</p>
        ) : (
          <ul key={`${actual}-${resultados.length}`} className={styles.grid}>
            {visibles.map((recurso) => (
              <li key={recurso.id} className={styles.card}>
                <div className={recurso.entera ? `${styles.foto} ${styles.fotoEntera}` : styles.foto}>
                  <img src={recurso.image} alt="" loading="lazy" decoding="async" />
                </div>
                <div className={styles.etiquetas}>
                  {recurso.para.map((p) => (
                    <span key={p} className={styles.etiquetaNaranja}>
                      {p}
                    </span>
                  ))}
                  {recurso.tipo.map((t) => (
                    <span key={t} className={styles.etiquetaCeleste}>
                      {t}
                    </span>
                  ))}
                </div>
                {recurso.autor ? <p className={styles.autor}>{recurso.autor}</p> : null}
                <h3 className={styles.cardTitulo}>{recurso.title}</h3>
                {recurso.extracto ? <p className={styles.extracto}>{recurso.extracto}</p> : null}
                {recurso.video ? (
                  <button type="button" className={styles.accion} onClick={() => abrirVideo(recurso)}>
                    <IconoAbrir />
                    Ver video
                  </button>
                ) : recurso.href ? (
                  <a className={styles.accion} href={recurso.href} target="_blank" rel="noopener noreferrer">
                    <IconoAbrir />
                    {recurso.cta ?? "Abrir"}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        )}

        <div className={styles.paginado}>
          <p className={styles.mostrando}>
            Mostrando {visibles.length} de {resultados.length} recursos
          </p>
          {totalPaginas > 1 ? (
            <nav className={styles.paginas} aria-label="Páginas de recursos">
              {paginas(totalPaginas, actual).map((p, i) =>
                p === "…" ? (
                  <span key={`salto-${i}`} className={styles.salto} aria-hidden="true">
                    …
                  </span>
                ) : (
                  <button
                    key={p}
                    type="button"
                    className={p === actual ? `${styles.pagina} ${styles.paginaActiva}` : styles.pagina}
                    aria-current={p === actual ? "page" : undefined}
                    aria-label={`Página ${p}`}
                    onClick={() => irA(p)}
                  >
                    {p}
                  </button>
                ),
              )}
            </nav>
          ) : null}
        </div>
      </section>

      {/* Panel lateral de filtros: se aplica con el botón, como en el sitio publicado. */}
      <div className={panel ? `${styles.velo} ${styles.veloAbierto}` : styles.velo} onClick={() => setPanel(false)} aria-hidden="true" />
      <aside
        id="panel-filtros"
        className={panel ? `${styles.panel} ${styles.panelAbierto}` : styles.panel}
        aria-label="Filtrar recursos"
        inert={!panel}
      >
        <div className={styles.panelCabecera}>
          <h2 className={styles.panelTitulo}>Filtrar Recursos</h2>
          <button type="button" className={styles.cerrarPanel} aria-label="Cerrar filtros" onClick={() => setPanel(false)}>
            ×
          </button>
        </div>
        <div className={styles.panelCuerpo}>
          {GRUPOS.map((grupo) => (
            <details key={grupo.key} className={styles.grupo} open>
              <summary className={styles.grupoTitulo}>{grupo.label}</summary>
              <ul className={styles.opciones}>
                {grupo.opciones.map((opcion) => (
                  <li key={opcion}>
                    <label className={styles.opcion}>
                      <input
                        type="checkbox"
                        checked={borrador[grupo.key].includes(opcion)}
                        onChange={() => alternar(grupo.key, opcion)}
                      />
                      {opcion}
                    </label>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <div className={styles.panelPie}>
          <button type="button" className={styles.limpiar} onClick={() => setBorrador(VACIA)}>
            Limpiar filtros
          </button>
          <button type="button" className={styles.aplicar} onClick={aplicar}>
            Aplicar filtros ({enBorrador} {enBorrador === 1 ? "resultado" : "resultados"})
          </button>
        </div>
      </aside>

      <dialog
        ref={dialogo}
        className={styles.modal}
        aria-label={video?.title ?? "Video"}
        onClose={() => setVideo(null)}
        onClick={(event) => event.target === event.currentTarget && dialogo.current?.close()}
      >
        <button type="button" className={styles.cerrarModal} aria-label="Cerrar video" onClick={() => dialogo.current?.close()}>
          ×
        </button>
        {video?.video ? <video className={styles.video} src={video.video} controls autoPlay playsInline /> : null}
      </dialog>
    </>
  );
}

function IconoAbrir() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M14 4h6v6M20 4l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
