import Image from "next/image";
import Link from "next/link";

import { BuscandoCarrusel } from "./BuscandoCarrusel";
import type { Boton, Publico } from "./datos";
import { PestanasPublico } from "./PestanasPublico";
import styles from "./publicos.module.css";
import { TUTOR_IA_DEMO_URL } from "@/components/tutor-ia/links";

function BotonLink({ boton, variante }: { boton: Boton; variante: "oscuro" | "claro" }) {
  const clase = `${styles.boton} ${variante === "oscuro" ? styles.botonOscuro : styles.botonClaro}`;
  if (boton.externo || boton.href.startsWith("#")) {
    return (
      <a
        href={boton.href}
        className={clase}
        {...(boton.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {boton.label}
      </a>
    );
  }
  return (
    <Link href={boton.href} className={clase}>
      {boton.label}
    </Link>
  );
}

export function PublicoPagina({ datos }: { datos: Publico }) {
  const { intro, aporta, posible, acompanamos, testimonio, buscando, conversaciones } = datos;
  const [destacada, ...resto] = conversaciones.items;

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className={styles.hero} aria-labelledby="publico-titulo">
        <div className={styles.heroTarjeta}>
          <Image
            className={styles.heroFoto}
            src={datos.hero.src}
            alt={datos.hero.alt}
            fill
            sizes="(min-width: 1400px) 1360px, 100vw"
            preload
          />
          <div className={styles.heroCopy}>
            {datos.titulo !== datos.eyebrow && <p className={styles.eyebrow}>{datos.eyebrow}</p>}
            <h1 id="publico-titulo" className={styles.heroTitulo}>
              {datos.titulo}
            </h1>
            {datos.texto && <p className={styles.heroTexto}>{datos.texto}</p>}
            {datos.botones.length > 0 && (
              <div className={styles.botones}>
                {datos.botones.map((b, i) => (
                  <BotonLink key={b.label} boton={b} variante={i === 0 ? "oscuro" : "claro"} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Intro ---------- */}
      {intro.foto ? (
        <section className={`${styles.bloque} ${styles.introFoto}`}>
          <div className={styles.introImagen}>
            <Image src={intro.foto.src} alt={intro.foto.alt} width={590} height={600} sizes="(min-width: 900px) 480px, 90vw" />
          </div>
          <div className={styles.introParrafos}>
            {intro.parrafos?.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </section>
      ) : (
        <section className={`${styles.bloque} ${styles.introTarjetas}`}>
          <div className={styles.introCopy}>
            {intro.antetitulo && <p className={styles.introAntetitulo}>{intro.antetitulo}</p>}
            {intro.titulo && <h2 className={styles.introTitulo}>{intro.titulo}</h2>}
            {intro.subtitulo && <p className={styles.introSubtitulo}>{intro.subtitulo}</p>}
          </div>
          <ul className={styles.introLista}>
            {intro.tarjetas?.map((t) => (
              <li key={t.src}>
                <Image src={t.src} alt={t.alt} width={843} height={423} sizes="(min-width: 900px) 620px, 92vw" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- Qué aporta (directivos) ---------- */}
      {aporta && (
        <section className={styles.bloque} aria-labelledby="aporta-titulo">
          <h2 id="aporta-titulo" className={styles.tituloSeccion}>
            {aporta.titulo}
          </h2>
          <ul className={styles.aporta}>
            {aporta.items.map((item, i) => (
              <li
                key={item.fuerte}
                className={`${styles.aportaItem} ${styles[`aporta${i + 1}`]} ${item.claro ? styles.aportaClaro : ""}`}
                style={{ backgroundImage: `url(${item.img})` }}
              >
                <p>
                  <strong>{item.fuerte}</strong>
                  {item.resto}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- Sumun lo hace posible (directivos) ---------- */}
      {posible && (
        <section className={styles.posible}>
          <img className={styles.posibleIzq} src="/images/publicos/directivos/vectores-1.webp" alt="" width={344} height={432} loading="lazy" />
          <img className={styles.posibleDer} src="/images/publicos/directivos/vectores-2.webp" alt="" width={350} height={473} loading="lazy" />
          <p className={styles.posibleAntetitulo}>{posible.antetitulo}</p>
          <h2 className={styles.posibleTitulo}>{posible.titulo}</h2>
        </section>
      )}

      {/* ---------- Cómo acompañamos (pestañas) ---------- */}
      <section id={acompanamos.id} className={styles.bloque} aria-label={acompanamos.titulo ?? "Beneficios"}>
        {acompanamos.titulo && <h2 className={styles.tituloSeccion}>{acompanamos.titulo}</h2>}
        <PestanasPublico pestanas={acompanamos.pestanas} />
      </section>

      {/* ---------- Testimonio (directivos) ---------- */}
      {testimonio && (
        <section className={styles.bloque} aria-labelledby="testimonio-titulo">
          <div className={styles.testimonio}>
            <div className={styles.testimonioCopy}>
              <h2 id="testimonio-titulo" className={styles.testimonioTitulo}>
                {testimonio.titulo}
              </h2>
              <p className={styles.testimonioBajada}>{testimonio.bajada}</p>
              <blockquote className={styles.testimonioTexto}>{testimonio.texto}</blockquote>
              <p className={styles.testimonioNombre}>{testimonio.nombre}</p>
              <p className={styles.testimonioCargo}>{testimonio.cargo}</p>
            </div>
            <div className={styles.testimonioFoto}>
              <Image src={testimonio.foto.src} alt={testimonio.foto.alt} width={1156} height={1102} sizes="(min-width: 900px) 420px, 90vw" />
            </div>
          </div>
        </section>
      )}

      {/* ---------- ¿Estás buscando…? (directivos) ---------- */}
      {buscando && (
        <section className={styles.bloque} aria-labelledby="buscando-titulo">
          <h2 id="buscando-titulo" className={styles.tituloSeccion}>
            {buscando.titulo}
          </h2>
          <BuscandoCarrusel items={buscando.items} />
          {datos.conocer && (
            <div className={styles.conocer}>
              <p className={styles.conocerTexto}>
                Entonces necesitas conocer
                <img src="/images/header/logo@3x.png" alt="Sumun" width={99} height={30} />
              </p>
              <Link href="/vision-general" className={`${styles.boton} ${styles.botonOscuro}`}>
                Conoce nuestra visión
              </Link>
            </div>
          )}
        </section>
      )}

      {/* ---------- Conversaciones ---------- */}
      {destacada && (
        <section className={styles.bloque} aria-labelledby="conversaciones-titulo">
          <img
            className={styles.convLogo}
            src="/images/home-extra/conversaciones-logo.png"
            alt="Conversaciones Sumun"
            width={401}
            height={33.437}
            loading="lazy"
          />
          <h2 id="conversaciones-titulo" className={styles.tituloSeccion}>
            Conversaciones que inspiran nuevos caminos
          </h2>
          <div className={styles.conv}>
            <a href={destacada.href} target="_blank" rel="noopener noreferrer" className={styles.convDestacada}>
              <span className={styles.convDestacadaFoto}>
                <Image src={destacada.img} alt="" fill sizes="(min-width: 900px) 640px, 92vw" />
                {destacada.duracion && <span className={styles.convDuracion}>{destacada.duracion}</span>}
              </span>
              <span className={styles.convTag}>{conversaciones.categoria}</span>
              {destacada.autor && <span className={styles.convAutor}>{destacada.autor}</span>}
              <span className={styles.convTitulo}>{destacada.titulo}</span>
              <span className={styles.convExtracto}>{destacada.extracto}</span>
              <span className={styles.convVerMas}>Ver más</span>
            </a>
            {resto.length > 0 && (
              <ul className={styles.convLista}>
                {resto.map((c) => (
                  <li key={c.href}>
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className={styles.convItem}>
                      <span className={styles.convItemFoto}>
                        <Image src={c.img} alt="" fill sizes="200px" />
                      </span>
                      <span className={styles.convItemCopy}>
                        <span className={styles.convTag}>{conversaciones.categoria}</span>
                        <span className={styles.convTitulo}>{c.titulo}</span>
                        <span className={styles.convExtracto}>{c.extracto}</span>
                        <span className={styles.convVerMas}>Ver más</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* ---------- Tutor IA ---------- */}
      <section className={styles.aliado} aria-labelledby="aliado-titulo">
        <h2 id="aliado-titulo" className={styles.aliadoTitulo}>
          El aliado para despertar la <span>mejor versión</span>
        </h2>
        <p className={styles.aliadoTexto}>
          Con nuestro Tutor IA, los estudiantes tienen un acompañamiento personalizado 24/7 en un
          entorno en el que la inteligencia artificial no da simples respuestas a preguntas
          específicas, sino que impulsa un proceso de razonamiento y profundización de cada tema, a
          través del método socrático.
        </p>
        <a href={TUTOR_IA_DEMO_URL} target="_blank" rel="noopener noreferrer" className={`${styles.boton} ${styles.botonOscuro}`}>
          Ver demo IA
        </a>
        <div className={styles.aliadoMockup}>
          <Image src="/images/tutor/mockup.jpg" alt="Vista previa del Tutor IA de Sumun" width={1262} height={872} sizes="(min-width: 1000px) 940px, 92vw" />
        </div>
      </section>
    </>
  );
}
