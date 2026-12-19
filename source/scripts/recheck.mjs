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

const d = await browser.newPage();
d.on("pageerror", (e) => errors.push(String(e)));
d.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await d.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await d.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
await d.evaluate(() => sessionStorage.clear());
await d.reload({ waitUntil: "networkidle0" });
await sleep(2600);
const heroH = await d.evaluate(() => document.getElementById("top").offsetHeight);
await d.evaluate((y) => window.scrollTo(0, y), heroH - 60);
await sleep(1400);
await d.screenshot({ path: `${OUT}/d-04a-handoff.png` });
await d.evaluate((y) => window.scrollTo(0, y), heroH + 30);
await sleep(1400);
await d.screenshot({ path: `${OUT}/d-04-band.png` });
const hist = await d.evaluate(() => document.getElementById("geschichte").getBoundingClientRect().top + window.scrollY);
await d.evaluate((y) => window.scrollTo(0, y), hist + 380);
await sleep(1500);
await d.screenshot({ path: `${OUT}/d-14-geschichte.png` });
const figs = await d.evaluate(() => document.querySelector("dl").getBoundingClientRect().top + window.scrollY);
await d.evaluate((y) => window.scrollTo(0, y), figs - 380);
await sleep(2200);
await d.screenshot({ path: `${OUT}/d-10-count-done.png` });
await d.close();

const m = await browser.newPage();
m.on("pageerror", (e) => errors.push("m: " + String(e)));
await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await m.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
await sleep(2600);
const mLand = await m.evaluate(() => document.querySelector(".landmarks-pin").getBoundingClientRect().top + window.scrollY);
await m.evaluate((y) => window.scrollTo(0, y), mLand - 80);
await sleep(1400);
await m.screenshot({ path: `${OUT}/m-04-landmarks.png` });
const mh = await m.evaluate(() => document.getElementById("top").offsetHeight);
await m.evaluate((y) => window.scrollTo(0, y), mh * 0.98);
await sleep(1200);
await m.screenshot({ path: `${OUT}/m-02-band.png` });
const minfo = await m.evaluate(() => ({ overflow: document.documentElement.scrollWidth - window.innerWidth, h: document.body.scrollHeight }));
console.log("mobile", JSON.stringify(minfo));
await m.close();
await browser.close();
console.log("errors", JSON.stringify(errors.slice(0, 6)));
