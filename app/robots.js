export default function robots() {
  return {
    // /api no es contenido: no hace falta que los buscadores lo indexen
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: "https://charly-gourves.vercel.app/sitemap.xml",
  };
}
