// Versión UI / Design Systems del CV, solo para enviar (no se publica en el sitio)
// Uso: node scripts/cv/build-ui.js  (requiere playwright)
const path = require("path");
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + path.join(__dirname, "cv-ui.html"));
  await page.pdf({
    path: path.join(__dirname, "charly-gourves-cv-ui-ats.pdf"),
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });
  await browser.close();
})();
