"use client";

import styles from "./notas.module.css";
import type { Nota } from "./tipos";

// Sin tildes ni mayúsculas, igual que el buscador de Recursos.
const normalizar = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

// Al buscar se suman las destacadas del carrusel (sin repetir), para que nada quede fuera de la búsqueda.
export function filtrarNotas(notas: Nota[], busqueda: string, destacadas: Nota[] = []) {
  const q = normalizar(busqueda.trim());
  if (!q) {
    return notas;
  }
  const titulos = new Set(notas.map((nota) => nota.title));
  const todas = [...notas, ...destacadas.filter((nota) => !titulos.has(nota.title))];
  return todas.filter((nota) =>
    normalizar([nota.title, nota.excerpt, nota.categoria, ...(nota.etiquetas ?? [])].filter(Boolean).join(" ")).includes(q),
  );
}

type Props = {
  valor: string;
  onCambio: (valor: string) => void;
  etiqueta: string;
  resultados: number;
};

// Buscador de Noticias y Prensa (mismo estilo que el de Recursos).
export function BuscadorNotas({ valor, onCambio, etiqueta, resultados }: Props) {
  return (
    <div className={styles.buscador}>
      <label className={styles.busqueda}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2" />
          <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="sr-only">{etiqueta}</span>
        <input type="search" placeholder="Buscar..." value={valor} onChange={(event) => onCambio(event.target.value)} />
      </label>
      {/* Anuncia la cantidad de resultados a lectores de pantalla mientras se escribe. */}
      <p className={styles.resultados} aria-live="polite">
        {valor.trim() ? `${resultados} ${resultados === 1 ? "resultado" : "resultados"}` : ""}
      </p>
    </div>
  );
}
