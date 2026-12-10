import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

/*
 * Fuentes alojadas en el repo (subset latino de Google Fonts, variables).
 * Con next/font/google el build en Render tenía que descargarlas y fallaba cuando Google no respondía
 * ("Can't resolve '@vercel/turbopack-next/internal/font/google/font'").
 */
const figtree = localFont({
  src: "./fonts/figtree-latin.woff2",
  variable: "--font-figtree",
  weight: "400 800",
  display: "swap",
});

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  variable: "--font-manrope",
  weight: "300 800",
  display: "swap",
});

// Solo para los créditos del footer (así está en el diseño).
const roboto = localFont({
  src: "./fonts/roboto-latin.woff2",
  variable: "--font-roboto",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sumun Latam",
  description: "Sumun Latam",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${figtree.variable} ${manrope.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
