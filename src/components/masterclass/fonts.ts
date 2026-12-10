import localFont from "next/font/local";

// Tipografías que solo usan Masterclass, Diagnóstico e Inglés: se cargan en esas páginas y no en todo el sitio.
// Alojadas en el repo (subset latino, variables) para que el build no dependa de Google Fonts.
export const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  variable: "--font-montserrat",
  weight: "400 800",
  display: "swap",
});

export const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist",
  weight: "400 600",
  display: "swap",
});

export const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "400 700",
  display: "swap",
});
