// Avatares de los autores (Figma "Sumun – ext", Conversaciones Sumun). Cada foto tiene su encuadre
// dentro del círculo, en % del diámetro, para que se vea igual a cualquier tamaño.
const A = "/images/conversaciones-sumun/autores";

type Encuadre = { w: number; h: number; left: number; top: number };

type Autor = {
  src: string;
  width: number;
  height: number;
  caja: Encuadre;
  /** Recorte extra de la imagen dentro de la caja (solo la foto de Ernesto lo usa). */
  foto?: Encuadre;
};

const autores: Record<string, Autor> = {
  "Gregorio Luri": { src: `${A}/luri.webp`, width: 240, height: 177, caja: { w: 124.14, h: 91.36, left: -5, top: 8.65 } },
  "Ernesto Núñez": {
    src: `${A}/nunez.webp`,
    width: 240,
    height: 240,
    caja: { w: 127.15, h: 95.45, left: -11.9, top: 8.63 },
    foto: { w: 99.88, h: 133.04, left: 0, top: -4.46 },
  },
  "Renato Opertti": { src: `${A}/opertti.webp`, width: 240, height: 165, caja: { w: 152.73, h: 105, left: -31.77, top: -5 } },
  // Cobo y Llaguno: fotos cuadradas del sitio anterior, ya encuadradas.
  "Cristóbal Cobo": { src: `${A}/cobo.webp`, width: 48, height: 48, caja: { w: 100, h: 100, left: 0, top: 0 } },
  "Jorge Llaguno": { src: `${A}/llaguno.webp`, width: 48, height: 48, caja: { w: 100, h: 100, left: 0, top: 0 } },
  "Richard Culatta": { src: `${A}/culatta.webp`, width: 240, height: 360, caja: { w: 117.74, h: 142.73, left: -8.71, top: 3.19 } },
};

const pct = (e: Encuadre) => ({ width: `${e.w}%`, height: `${e.h}%`, left: `${e.left}%`, top: `${e.top}%` });

export function Avatar({ nombre, className }: { nombre: string; className: string }) {
  const autor = autores[nombre];
  return (
    <span className={className} aria-hidden="true" style={{ position: "relative", overflow: "hidden", background: "#f3f4f6" }}>
      {autor ? (
        <span style={{ position: "absolute", overflow: "hidden", ...pct(autor.caja) }}>
          <img
            loading="lazy"
            decoding="async"
            src={autor.src}
            alt=""
            width={autor.width}
            height={autor.height}
            style={
              autor.foto
                ? { position: "absolute", maxWidth: "none", ...pct(autor.foto) }
                : { display: "block", width: "100%", height: "100%", objectFit: "cover" }
            }
          />
        </span>
      ) : null}
    </span>
  );
}
