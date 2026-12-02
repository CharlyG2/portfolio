import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import MotionProvider from "@/components/MotionProvider";
import Analytics from "@/components/Analytics";
import RecruiterChat from "@/components/RecruiterChat";

// Asistente para reclutadores: oculto por ahora. Para volver a mostrarlo,
// agrega NEXT_PUBLIC_RECRUITER_CHAT=on en las variables de Vercel y
// vuelve a publicar (no hay que tocar código).
const SHOW_RECRUITER_CHAT = process.env.NEXT_PUBLIC_RECRUITER_CHAT === "on";

// Sistema tipográfico de dos familias, como en un producto real:
// Fraunces (serif variable con eje óptico) para títulos, cifras y la
// identidad del museo; Inter para todo lo demás (cuerpo, interfaz,
// etiquetas y datos con cifras tabulares). La jerarquía sale del peso,
// el tamaño y el tracking, no de sumar familias.
const serif = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const TITLE = "Charly Gourves — AI Product Designer";
const DESCRIPTION =
  "AI Product Designer y especialista en Design Systems, con más de 6 años desarrollando productos digitales. Casos con métricas reales: Design System, chatbot con IA, usuarios sintéticos y funnels. Santiago, Chile.";

export const metadata = {
  metadataBase: new URL("https://charly-gourves.vercel.app"),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Charly Gourves",
    locale: "es_CL",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Museo 3D del portafolio de Charly Gourves" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <CustomCursor />
        <MotionProvider>{children}</MotionProvider>
        {SHOW_RECRUITER_CHAT && <RecruiterChat />}
        <Analytics />
      </body>
    </html>
  );
}
