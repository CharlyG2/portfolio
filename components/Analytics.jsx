import Script from "next/script";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";
import TrackContacts from "./TrackContacts";

// Medición del sitio: Vercel Web Analytics (siempre) y Google Analytics 4
// (solo si existe NEXT_PUBLIC_GA_ID, ej. "G-XXXXXXX", en Vercel).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function Analytics() {
  return (
    <>
      <VercelAnalytics />
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
          <TrackContacts />
        </>
      )}
    </>
  );
}
