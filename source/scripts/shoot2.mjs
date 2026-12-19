import puppeteer from "puppeteer-core";
import fs from "node:fs";
const OUT = "/downloads/design";
fs.mkdirSync(OUT, { recursive: true });
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none", "--force-color-profile=srgb"] });

async function settle(page, h) {
  await page.evaluate(async (steps) => {
    await document.fonts.ready;
    for (let i = 0; i <= steps; i++) {
      window.scrollTo(0, (document.body.scrollHeight - window.innerHeight) * (i / steps));
      await new Promise((r) => setTimeout(r, 130));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 500));
  }, h);
  await new Promise((r) => setTimeout(r, 700));
}

for (const d of [
  { name: "desktop", vp: { width: 1440, height: 900, deviceScaleFactor: 1 }, steps: 40 },
  { name: "mobile", vp: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, steps: 60 },
]) {
  const page = await browser.newPage();
  await page.setViewport(d.vp);
  await page.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
  await settle(page, d.steps);
  await page.screenshot({ path: `${OUT}/${d.name}-01-hero.png` });
  const sections = [["02-entdecken", "#entdecken"], ["03-regionen", "#regionen"], ["04-staedte", "#staedte"], ["05-landmarks", "#landmarks"], ["06-natur", "#natur"], ["07-kultur", "#kultur"], ["08-geschichte", "#geschichte"], ["09-geschichten", "#geschichten"], ["10-footer", "footer"]];
  await page.addStyleTag({ content: "header{position:absolute!important}" });
  for (const [name, sel] of sections) {
    const el = await page.$(sel);
    if (!el) continue;
    await el.screenshot({ path: `${OUT}/${d.name}-${name}.png`, captureBeyondViewport: true });
  }
  if (d.name === "mobile") {
    const strip = await page.$(".hero-strip");
    if (strip) await strip.screenshot({ path: `${OUT}/mobile-01b-strip.png` });
  }
  const info = await page.evaluate(() => ({ h: document.body.scrollHeight, w: document.documentElement.scrollWidth, vw: innerWidth, overflow: document.documentElement.scrollWidth - innerWidth }));
  console.log(d.name, JSON.stringify(info));
  await page.close();
}
await browser.close();
console.log("done");
