import { Fragment } from "react";

// Convierte los tramos **así** en <strong> (textos de la Ruta familiar).
export function Negritas({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(/\*\*(.+?)\*\*/g).map((parte, i) =>
        i % 2 === 1 ? <strong key={i}>{parte}</strong> : <Fragment key={i}>{parte}</Fragment>,
      )}
    </>
  );
}
