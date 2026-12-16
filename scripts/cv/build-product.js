// CV con diseño para rol Product Designer -> public/files/charly-gourves-cv-product.pdf (solo para enviar, no enlazado en el sitio)
// Uso: node scripts/cv/build-product.js  (requiere playwright)
const path = require("path");
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + path.join(__dirname, "cv-product.html"), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: path.join(__dirname, "../../public/files/charly-gourves-cv-product.pdf"),
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });
  await browser.close();
})();
