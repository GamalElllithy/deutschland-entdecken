import puppeteer from "puppeteer-core";
import fs from "node:fs";

const OUT = "/downloads/landeskunde-shots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none", "--force-color-profile=srgb"],
});

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const step = window.innerHeight * 0.7;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 160));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
  await new Promise((r) => setTimeout(r, 500));
}

async function shoot(device) {
  const page = await browser.newPage();
  await page.setViewport(device.viewport);
  await page.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
  await page.addStyleTag({ content: "html{scroll-behavior:auto !important}" });
  await settle(page);
  const counts = await page.evaluate(() => {
    const all = [...document.querySelectorAll(".reveal")];
    return { total: all.length, seen: all.filter((e) => e.classList.contains("in")).length };
  });
  console.log(device.name, "reveals", counts.seen + "/" + counts.total);
  await page.screenshot({ path: `${OUT}/${device.name}-00-auftakt.png` });

  await page.addStyleTag({ content: "header{position:absolute !important}" });
  const sections = [
    ["01-laender", "#laender"],
    ["02-staedte", "#staedte"],
    ["03-landschaften", "#landschaften"],
    ["04-kueche", "#kueche"],
    ["05-eigenheiten", "#eigenheiten"],
    ["06-zahlen", "#zahlen"],
    ["07-kolophon", "footer"],
  ];
  for (const [name, sel] of sections) {
    const el = await page.$(sel);
    if (!el) continue;
    const box = await el.boundingBox();
    await el.screenshot({ path: `${OUT}/${device.name}-${name}.png`, captureBeyondViewport: true });
    console.log(device.name, name, Math.round(box.width), Math.round(box.height));
  }
  if (device.name === "desktop") {
    // map with an active state
    await page.evaluate(() => {
      const p = [...document.querySelectorAll("path.map-path")].find((e) => e.getAttribute("aria-label") === "Bayern");
      p?.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    });
    await new Promise((r) => setTimeout(r, 500));
    const map = await page.$("#laender .md\\:col-span-5");
    if (map) await map.screenshot({ path: `${OUT}/desktop-01b-karte-aktiv.png` });

    // legal overlay
    await page.evaluate(() => {
      const b = [...document.querySelectorAll("button")].find((e) => e.textContent?.trim() === "Bildnachweis");
      b?.click();
    });
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({ path: `${OUT}/desktop-08-bildnachweis.png` });
  }
  await page.close();
}

await shoot({ name: "desktop", viewport: { width: 1440, height: 900, deviceScaleFactor: 1 } });
await shoot({ name: "mobile", viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true } });

await browser.close();
console.log("done");
