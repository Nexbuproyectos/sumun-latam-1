"use client";

import { useState } from "react";

import styles from "./nota.module.css";

// Video principal de la nota: muestra la miniatura y monta el iframe recién al hacer click
// (no carga el reproductor de YouTube hasta que hace falta).
export function VideoYoutube({ id, titulo }: { id: string; titulo: string }) {
  const [activo, setActivo] = useState(false);

  if (activo) {
    return (
      <iframe
        className={styles.videoIframe}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={titulo}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }

  return (
    <button type="button" className={styles.videoPortada} onClick={() => setActivo(true)} aria-label={`Reproducir video: ${titulo}`}>
      <img src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" width={1280} height={720} fetchPriority="high" />
      <span className={styles.videoPlay} aria-hidden="true" />
    </button>
  );
}
