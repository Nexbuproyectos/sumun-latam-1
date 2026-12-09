"use client";

import Link from "next/link";
import { useState } from "react";

import styles from "./actores.module.css";

/*
 * "Para quién es Sumun" (Figma "Home Diciembre" 1190:3635).
 * Acordeón con los cuatro actores; cada uno muestra su tarjeta (1190:4491, 4528, 4566 y 4607):
 * foto, burbujas de chat e íconos de vidrio. Las coordenadas son las del diseño (tarjeta de 584 × 657).
 */

const A = "/images/home/actores";

type Texto = { text: string; destacado?: boolean };
type Burbuja = {
  svg: string;
  // Posición del SVG (incluye su sombra) y del texto, en px dentro de la tarjeta.
  x: number;
  y: number;
  w: number;
  h: number;
  texto: { x: number; y: number; partes: Texto[] };
};
type Circulo = { x: number; y: number; size: number; borde: number; icono: string; iw: number; ih: number };

type Actor = {
  id: string;
  nombre: string;
  resumen: string;
  texto: string;
  boton: { label: string; href: string };
  foto: {
    src: string;
    // Caja de la foto dentro de la tarjeta y encuadre de la imagen dentro de la caja (porcentajes).
    caja: { x: number; y: number; w: number; h: number };
    img: { left: string; top: string; width: string; height: string };
    espejada?: boolean;
  };
  burbujas: Burbuja[];
  pildora: {
    svg: string;
    x: number;
    y: number;
    w: number;
    h: number;
    texto: string;
    tx: number;
    ty: number;
    ia: { x: number; y: number };
    // Brillo naranja/celeste detrás de la píldora (centro y ancho).
    brillo: { cx: number; cy: number; w: number };
  };
  circulos: Circulo[];
  extra?: "reporte";
};

// Cada botón lleva a la página del actor (réplica de las de Sumun Colombia).
const actores: Actor[] = [
  {
    id: "directivos",
    nombre: "Directivos",
    resumen: "Decisión + evidencia",
    texto: "Resultados consolidados de cada curso y estudiante para decidir a tiempo.",
    boton: { label: "Sumun para directivos", href: "/para-directivos" },
    foto: {
      src: `${A}/directivos.webp`,
      caja: { x: -49, y: -47.83, w: 656, h: 766 },
      img: { left: "-13.44%", top: "-3.41%", width: "175.41%", height: "100%" },
    },
    burbujas: [
      {
        svg: "burbuja-417.svg", x: 124.32, y: 336.46, w: 442.699, h: 91.7014,
        texto: { x: 156, y: 355.17, partes: [{ text: "¿Cómo vienen los " }, { text: "rendimientos escolares", destacado: true }, { text: "?" }] },
      },
      {
        svg: "burbuja-322.svg", x: 22.92, y: 431.05, w: 346.509, h: 90.1879,
        texto: { x: 54, y: 448.17, partes: [{ text: "¿Qué rendimientos deseas ver?" }] },
      },
      {
        svg: "burbuja-288.svg", x: 253.34, y: 517.46, w: 313.699, h: 91.7014,
        texto: { x: 298, y: 535.17, partes: [{ text: "Ver asistencias escolares" }] },
      },
    ],
    pildora: {
      svg: "burbuja-analizando.svg", x: 56.94, y: 558.05, w: 205.509, h: 81.5088,
      texto: "Analizando", tx: 98, ty: 578.17, ia: { x: 202, y: 581.17 }, brillo: { cx: 155.5, cy: 589.67, w: 203 },
    },
    circulos: [
      { x: -62, y: -15.83, size: 210, borde: 3, icono: "ic-grafico.svg", iw: 89.9306, ih: 89.921 },
      { x: 507, y: 443.17, size: 46, borde: 0.657, icono: "ic-check.svg", iw: 19.2045, ih: 19.2045 },
    ],
  },
  {
    id: "maestros",
    nombre: "Maestros",
    resumen: "Enfoque + tiempo",
    texto: "Planificación con IA y microtests que se corrigen solos, para dedicar más tiempo a enseñar.",
    boton: { label: "Sumun para docentes", href: "/para-maestros" },
    foto: {
      src: `${A}/maestros.webp`,
      caja: { x: -126, y: -63, w: 732, h: 900 },
      img: { left: "-27.47%", top: "2.22%", width: "180.59%", height: "98.11%" },
    },
    burbujas: [
      {
        svg: "burbuja-417.svg", x: 124.32, y: 337.29, w: 442.699, h: 91.7014,
        texto: { x: 156, y: 356, partes: [{ text: "Necesito preparar", destacado: true }, { text: " una clase de Matemática" }] },
      },
      {
        svg: "burbuja-322.svg", x: 22.92, y: 424.88, w: 346.509, h: 90.1879,
        texto: { x: 68, y: 442, partes: [{ text: "Estoy aquí para acompañarte" }] },
      },
      {
        svg: "burbuja-288.svg", x: 253.34, y: 511.29, w: 313.699, h: 91.7014,
        texto: { x: 293, y: 529, partes: [{ text: "Adjuntando información..." }] },
      },
    ],
    pildora: {
      svg: "burbuja-creando.svg", x: 56.94, y: 551.88, w: 194.509, h: 81.5088,
      texto: "Creando", tx: 103, ty: 572, ia: { x: 188, y: 575 }, brillo: { cx: 155.5, cy: 583.5, w: 203 },
    },
    circulos: [
      { x: 435, y: 12, size: 236, borde: 3.371, icono: "ic-editar.svg", iw: 121.265, ih: 121.265 },
      { x: 68, y: 259, size: 52, borde: 0.743, icono: "ic-libro.svg", iw: 26.7194, ih: 26.7194 },
    ],
  },
  {
    id: "familias",
    nombre: "Familias",
    resumen: "Confianza + acompañamiento",
    texto: "Comunicación directa con la escuela y visibilidad de la rutina escolar.",
    boton: { label: "Sumun para familias", href: "/para-familias" },
    foto: {
      src: `${A}/familias.webp`,
      caja: { x: -218, y: -99, w: 860, h: 1057 },
      img: { left: "-5.13%", top: "-17.46%", width: "85.33%", height: "103.98%" },
      espejada: true,
    },
    burbujas: [
      {
        svg: "burbuja-288.svg", x: 235.34, y: 456.29, w: 313.699, h: 91.7014,
        texto: { x: 280, y: 474, partes: [{ text: "¿Cómo puedo ayudarlo?" }] },
      },
    ],
    pildora: {
      svg: "burbuja-buscando.svg", x: 35.93, y: 545.88, w: 354.509, h: 81.5088,
      texto: "Buscando recomendaciones", tx: 77, ty: 566, ia: { x: 335, y: 569 }, brillo: { cx: 212, cy: 577.5, w: 358 },
    },
    circulos: [
      { x: 432, y: -40, size: 210, borde: 3, icono: "ic-familia.svg", iw: 83.177, ih: 87.6731 },
      { x: 212, y: 205, size: 40, borde: 0.571, icono: "ic-birrete.svg", iw: 18.4124, ih: 16.6996 },
    ],
    extra: "reporte",
  },
  {
    id: "estudiantes",
    nombre: "Estudiantes",
    resumen: "Autonomía + seguridad",
    texto: "Una ruta clara, un Tutor IA disponible 24/7 y su propio progreso a la vista.",
    boton: { label: "Sumun para estudiantes", href: "/para-estudiantes" },
    foto: {
      src: `${A}/estudiantes.webp`,
      caja: { x: -126, y: -63, w: 732, h: 900 },
      img: { left: "-9.86%", top: "6.91%", width: "133.76%", height: "72.54%" },
    },
    burbujas: [
      {
        svg: "burbuja-346.svg", x: 193.34, y: 301.29, w: 371.699, h: 91.7014,
        texto: { x: 234, y: 320, partes: [{ text: "Necesito que me hagas ", destacado: true }, { text: "la tarea" }] },
      },
      {
        svg: "burbuja-337.svg", x: 20.95, y: 382.88, w: 361.509, h: 90.1879,
        texto: { x: 54, y: 400, partes: [{ text: "¿En qué punto necesitas ayuda?" }] },
      },
      {
        svg: "burbuja-288.svg", x: 251.34, y: 463.29, w: 313.699, h: 91.7014,
        texto: { x: 291, y: 481, partes: [{ text: "Necesito entender el tema" }] },
      },
    ],
    pildora: {
      svg: "burbuja-explicaciones.svg", x: 56.95, y: 551.88, w: 315.509, h: 81.5088,
      texto: "Creando explicaciones", tx: 103, ty: 572, ia: { x: 311, y: 575 }, brillo: { cx: 211.5, cy: 583.5, w: 315 },
    },
    circulos: [
      { x: 420, y: -25, size: 236, borde: 3.371, icono: "ic-chat.svg", iw: 121.265, ih: 121.265 },
      { x: 54, y: 286, size: 67, borde: 0.957, icono: "ic-ia-blanco.svg", iw: 36, ih: 36 },
    ],
  },
];

const px = (n: number) => `${n}px`;

function Tarjeta({ actor, visible }: { actor: Actor; visible: boolean }) {
  const { foto, pildora } = actor;
  return (
    <div className={visible ? `${styles.tarjeta} ${styles.tarjetaVisible}` : styles.tarjeta} aria-hidden="true">
      <div
        className={foto.espejada ? `${styles.foto} ${styles.fotoEspejada}` : styles.foto}
        style={{ left: px(foto.caja.x), top: px(foto.caja.y), width: px(foto.caja.w), height: px(foto.caja.h) }}
      >
        <img src={foto.src} alt="" loading="lazy" decoding="async" style={foto.img} />
      </div>
      <span className={styles.velo} />

      {actor.burbujas.map((b) => (
        <div key={b.texto.partes.map((p) => p.text).join("")}>
          <img className={styles.svg} src={`${A}/${b.svg}`} alt="" width={b.w} height={b.h} style={{ left: px(b.x), top: px(b.y) }} />
          <p className={styles.burbujaTexto} style={{ left: px(b.texto.x), top: px(b.texto.y) }}>
            {b.texto.partes.map((p) =>
              p.destacado ? (
                <span key={p.text} className={styles.destacado}>
                  {p.text}
                </span>
              ) : (
                p.text
              ),
            )}
          </p>
        </div>
      ))}

      {actor.extra === "reporte" ? (
        <>
          {/* Notificación del profesor (Familias, 1190:4571 a 4594). */}
          <img className={styles.svg} src={`${A}/burbuja-reporte.svg`} alt="" width={352.509} height={142.95} style={{ left: px(43.95), top: px(317.88) }} />
          <div className={styles.reporte}>
            <p className={styles.reporteNombre}>Prof. Andrés Cardillo</p>
            <p className={styles.reporteTexto}>
              Te envió un <b>nuevo reporte</b> de rendimiento escolar de Juan Pablo
            </p>
          </div>
          <img className={styles.svg} src={`${A}/ic-campana.svg`} alt="" width={17} height={17} style={{ left: px(341), top: px(343) }} />
          <div className={styles.avatar}>
            <span className={styles.avatarFoto}>
              <img src={`${A}/avatar-profesor.webp`} alt="" loading="lazy" decoding="async" />
            </span>
          </div>
        </>
      ) : null}

      <span
        className={styles.brillo}
        style={{ left: px(pildora.brillo.cx - pildora.brillo.w / 2), top: px(pildora.brillo.cy - 33.5), width: px(pildora.brillo.w) }}
      />
      <img className={styles.svg} src={`${A}/${pildora.svg}`} alt="" width={pildora.w} height={pildora.h} style={{ left: px(pildora.x), top: px(pildora.y) }} />
      <p className={styles.burbujaTexto} style={{ left: px(pildora.tx), top: px(pildora.ty) }}>
        {pildora.texto}
      </p>
      <img className={styles.svg} src={`${A}/ic-ia.svg`} alt="" width={24} height={24} style={{ left: px(pildora.ia.x), top: px(pildora.ia.y) }} />

      {actor.circulos.map((c) => (
        <span
          key={c.icono}
          className={styles.circulo}
          style={{ left: px(c.x), top: px(c.y), width: px(c.size), height: px(c.size), borderWidth: px(c.borde) }}
        >
          <img src={`${A}/${c.icono}`} alt="" width={c.iw} height={c.ih} />
        </span>
      ))}

      <span className={styles.brilloInterno} />
    </div>
  );
}

export function ActoresSection() {
  const [activo, setActivo] = useState(0);

  return (
    <section className={styles.section} aria-labelledby="actores-title">
      <div className={styles.stage}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Para quién es Sumun</p>
          <h2 id="actores-title" className={styles.title}>
            Cada actor de la comunidad gana algo distinto.
          </h2>
        </div>

        <div className={styles.fila}>
          <div className={styles.tarjetas}>
            {actores.map((actor, i) => (
              <Tarjeta key={actor.id} actor={actor} visible={i === activo} />
            ))}
          </div>

          <ul className={styles.lista}>
            {actores.map((actor, i) => {
              const abierto = i === activo;
              return (
                <li key={actor.id} className={abierto ? `${styles.item} ${styles.itemAbierto}` : styles.item}>
                  <button
                    type="button"
                    className={styles.cabecera}
                    aria-expanded={abierto}
                    aria-controls={`actor-${actor.id}`}
                    onClick={() => setActivo(i)}
                  >
                    <img className={styles.flecha} src={`${A}/flecha.svg`} alt="" width={64} height={64} aria-hidden="true" />
                    <span className={styles.cabeceraTexto}>
                      <span className={styles.nombre}>{actor.nombre}</span>
                      <span className={styles.resumen}>{abierto ? actor.texto : actor.resumen}</span>
                    </span>
                  </button>
                  <div id={`actor-${actor.id}`} className={styles.panel} hidden={!abierto}>
                    <Link href={actor.boton.href} className={styles.boton}>
                      {actor.boton.label}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
