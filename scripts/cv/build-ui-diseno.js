// CV con diseño para rol UI / Design Systems -> public/files/charly-gourves-cv-ui.pdf (descargable por link, no enlazado en la navegación)
// Uso: node scripts/cv/build-ui-diseno.js  (requiere playwright)
const path = require("path");
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + path.join(__dirname, "cv-ui-diseno.html"), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: path.join(__dirname, "../../public/files/charly-gourves-cv-ui.pdf"),
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });
  await browser.close();
})();
