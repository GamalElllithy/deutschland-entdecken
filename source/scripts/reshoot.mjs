import puppeteer from "puppeteer-core";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
for (const d of [
  { name: "desktop", vp: { width: 1440, height: 900, deviceScaleFactor: 1 } },
  { name: "mobile", vp: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true } },
]) {
  const page = await browser.newPage();
  await page.setViewport(d.vp);
  await page.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
  await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const step = window.innerHeight * 0.7;
    for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); }
    window.scrollTo(0, 0);
  });
  await new Promise(r => setTimeout(r, 600));
  await page.addStyleTag({ content: "header{position:absolute!important}" });
  const el = await page.$("#kueche");
  await el.screenshot({ path: `/downloads/landeskunde-shots/${d.name}-04-kueche.png`, captureBeyondViewport: true });
  const b = await el.boundingBox();
  console.log(d.name, Math.round(b.height));
  await page.close();
}
await browser.close();
