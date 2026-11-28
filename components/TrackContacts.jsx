"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

// GA4 ya mide solo las descargas del CV y los links externos; esto agrega
// los clics de contacto (correo y WhatsApp), que son la conversión real.
export default function TrackContacts() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      if (href.startsWith("mailto:")) track("contacto", { canal: "correo", pagina: location.pathname });
      else if (href.includes("wa.me")) track("contacto", { canal: "whatsapp", pagina: location.pathname });
      else if (href.includes("linkedin.com")) track("contacto", { canal: "linkedin", pagina: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
