import puppeteer from "puppeteer-core";
const OUT = "/downloads/landeskunde-shots";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--font-render-hinting=none"] });

async function prep(page) {
  await page.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
  await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const step = window.innerHeight * 0.7;
    for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); }
    window.scrollTo(0, 0);
  });
  await new Promise(r => setTimeout(r, 600));
}

for (const d of [
  { name: "desktop", vp: { width: 1440, height: 900, deviceScaleFactor: 1 } },
  { name: "mobile", vp: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true } },
]) {
  const page = await browser.newPage();
  await page.setViewport(d.vp);
  await prep(page);
  await page.screenshot({ path: `${OUT}/${d.name}-00-auftakt.png` });
  await page.addStyleTag({ content: "header{position:absolute!important}" });
  for (const [name, sel] of [["02-staedte", "#staedte"], ["03-landschaften", "#landschaften"], ["04-kueche", "#kueche"], ["07-kolophon", "footer"]]) {
    const el = await page.$(sel);
    await el.screenshot({ path: `${OUT}/${d.name}-${name}.png`, captureBeyondViewport: true });
    const b = await el.boundingBox();
    console.log(d.name, name, Math.round(b.height));
  }
  if (d.name === "desktop") {
    await page.evaluate(() => {
      const b = [...document.querySelectorAll("button")].find((e) => e.textContent?.trim() === "Quellen");
      b?.click();
    });
    await new Promise(r => setTimeout(r, 600));
    await page.screenshot({ path: `${OUT}/desktop-09-quellen.png` });
  }
  await page.close();
}
await browser.close();
console.log("done");
