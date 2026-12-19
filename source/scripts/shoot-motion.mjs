import puppeteer from "puppeteer-core";
import fs from "node:fs";

const OUT = "/downloads/design/motion";
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none", "--force-color-profile=srgb"],
});

const errors = [];

async function shoot(page, name) {
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log("shot", name);
}

async function goto(page) {
  await page.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
  await page.evaluate(() => sessionStorage.clear());
  await page.reload({ waitUntil: "networkidle0" });
}

/* ---------------- desktop ---------------- */
const d = await browser.newPage();
d.on("console", (m) => m.type() === "error" && errors.push(m.text()));
d.on("pageerror", (e) => errors.push(String(e)));
await d.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await goto(d);

await sleep(520);
await shoot(d, "d-01-intro");
await sleep(2400);
await shoot(d, "d-02-hero");

const heroH = await d.evaluate(() => document.getElementById("top").offsetHeight);
await d.evaluate((y) => window.scrollTo(0, y), heroH * 0.6);
await sleep(1400);
await shoot(d, "d-03-hero-scene2");

await d.evaluate((y) => window.scrollTo(0, y), heroH * 1.02);
await sleep(1400);
await shoot(d, "d-04-band-inhalt");

const inhaltTop = await d.evaluate(() => document.getElementById("inhalt").getBoundingClientRect().top + window.scrollY);
await d.evaluate((y) => window.scrollTo(0, y), inhaltTop - 120);
await sleep(1500);
await shoot(d, "d-05-inhalt");
await d.hover(".inhalts-link");
await sleep(700);
await shoot(d, "d-06-inhalt-hover");

const mapTop = await d.evaluate(() => document.getElementById("entdecken").getBoundingClientRect().top + window.scrollY);
await d.evaluate((y) => window.scrollTo(0, y), mapTop + 260);
await sleep(1600);
await shoot(d, "d-07-map");

// select Bayern to show panel + route motion
const bayern = await d.$('.map-state[data-state="by"]');
if (bayern) {
  await bayern.click();
  await sleep(900);
}
await shoot(d, "d-08-map-selected");

const figs = await d.evaluate(() => {
  const dl = document.querySelector("dl");
  return dl ? dl.getBoundingClientRect().top + window.scrollY : 0;
});
await d.evaluate((y) => window.scrollTo(0, y - 400), figs);
await sleep(500);
await shoot(d, "d-09-count-mid");
await sleep(1600);
await shoot(d, "d-10-count-done");

const pinInfo = await d.evaluate(() => {
  const el = document.querySelector(".landmarks-pin");
  const t = document.querySelector(".landmarks-track");
  return { top: el.getBoundingClientRect().top + window.scrollY, dist: Math.max(0, t.scrollWidth - window.innerWidth + 40) };
});
await d.evaluate((y) => window.scrollTo(0, y), pinInfo.top + 120);
await sleep(1600);
await shoot(d, "d-11-pin-start");
await d.evaluate((y) => window.scrollTo(0, y), pinInfo.top + pinInfo.dist * 0.5);
await sleep(1600);
await shoot(d, "d-12-pin-mid");
await d.evaluate((y) => window.scrollTo(0, y), pinInfo.top + pinInfo.dist * 0.95);
await sleep(1600);
await shoot(d, "d-13-pin-end");

const histTop = await d.evaluate(() => document.getElementById("geschichte").getBoundingClientRect().top + window.scrollY);
await d.evaluate((y) => window.scrollTo(0, y), histTop + 500);
await sleep(1600);
await shoot(d, "d-14-geschichte");

await d.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await sleep(1600);
await shoot(d, "d-15-footer");

const info = await d.evaluate(() => ({
  h: document.body.scrollHeight,
  overflow: document.documentElement.scrollWidth - window.innerWidth,
  pinned: Boolean(document.querySelector(".landmarks-pin.is-pinned")),
}));
console.log("desktop", JSON.stringify(info));
await d.close();

/* ---------------- mobile ---------------- */
const m = await browser.newPage();
m.on("console", (msg) => msg.type() === "error" && errors.push("mobile: " + msg.text()));
m.on("pageerror", (e) => errors.push("mobile: " + String(e)));
await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await goto(m);
await sleep(2600);
await shoot(m, "m-01-hero");
const mh = await m.evaluate(() => document.getElementById("top").offsetHeight);
await m.evaluate((y) => window.scrollTo(0, y), mh * 0.98);
await sleep(1400);
await shoot(m, "m-02-inhalt");
const mInhalt = await m.evaluate(() => document.getElementById("inhalt").getBoundingClientRect().top + window.scrollY);
await m.evaluate((y) => window.scrollTo(0, y), mInhalt - 60);
await sleep(1400);
await shoot(m, "m-03-inhalt");
const mLand = await m.evaluate(() => document.querySelector(".landmarks-pin").getBoundingClientRect().top + window.scrollY);
await m.evaluate((y) => window.scrollTo(0, y), mLand - 80);
await sleep(1400);
await shoot(m, "m-04-landmarks");
const minfo = await m.evaluate(() => ({ h: document.body.scrollHeight, overflow: document.documentElement.scrollWidth - window.innerWidth }));
console.log("mobile", JSON.stringify(minfo));
await m.close();

await browser.close();
console.log("errors", JSON.stringify(errors.slice(0, 12)));
console.log("done");
