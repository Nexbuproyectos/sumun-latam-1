"use client";

import { useState } from "react";

type Props = {
  src: string;
  /** Portada (imagen + ícono de play) que se ve hasta que se reproduce. */
  children: React.ReactNode;
  className: string;
  label: string;
};

// Muestra la portada y, al hacer click, la reemplaza por el video con controles.
// El video no se descarga hasta que se pide (preload="none").
export function VideoConPortada({ src, children, className, label }: Props) {
  const [reproduciendo, setReproduciendo] = useState(false);

  if (reproduciendo) {
    return (
      <div className={className}>
        <video
          src={src}
          controls
          autoPlay
          playsInline
          preload="none"
          aria-label={label}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", background: "#000" }}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className={className}
      onClick={() => setReproduciendo(true)}
      aria-label={`Reproducir video: ${label}`}
      style={{ padding: 0, border: 0, cursor: "pointer", font: "inherit", textAlign: "inherit" }}
    >
      {children}
    </button>
  );
}
