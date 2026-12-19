import puppeteer from "puppeteer-core";
const OUT = "/downloads/design";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-dev-shm-usage","--force-color-profile=srgb"] });

async function prep(page) {
  await page.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let i = 0; i <= 40; i++) {
      window.scrollTo(0, (document.body.scrollHeight - innerHeight) * (i / 40));
      await new Promise((r) => setTimeout(r, 110));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
  await page.addStyleTag({ content: "header{position:absolute!important}" });
}

let page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await prep(page);
let el = await page.$("#entdecken");
await el.screenshot({ path: `${OUT}/desktop-02-entdecken.png`, captureBeyondViewport: true });

await page.evaluate(() => document.querySelector("#entdecken").scrollIntoView({ block: "start", behavior: "instant" }));
await new Promise((r) => setTimeout(r, 1200));
await page.hover('.map-state[data-state="Bayern"]');
await new Promise((r) => setTimeout(r, 900));
let wrap = await page.$("#entdecken");
await wrap.screenshot({ path: `${OUT}/desktop-02b-map-hover.png`, captureBeyondViewport: true });

await page.click('.map-state[data-state="Bayern"]');
await new Promise((r) => setTimeout(r, 1200));
const st = await page.evaluate(() => ({
  sel: document.querySelector('.map-state[data-state="Bayern"]')?.dataset.selected,
  act: document.querySelector('.map-state[data-state="Bayern"]')?.dataset.active,
  panel: document.querySelector("#entdecken h3")?.textContent,
}));
console.log(JSON.stringify(st));
await wrap.screenshot({ path: `${OUT}/desktop-02c-map-selected.png`, captureBeyondViewport: true });
await page.close();

page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await prep(page);
el = await page.$("#entdecken");
await el.screenshot({ path: `${OUT}/mobile-02-entdecken.png`, captureBeyondViewport: true });
await page.close();
await browser.close();
console.log("map shots done");
