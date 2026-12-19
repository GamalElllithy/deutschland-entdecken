import puppeteer from "puppeteer-core";
import fs from "node:fs";

const OUT = "/downloads/design/motion";
const FR = "/tmp/frames";
fs.rmSync(FR, { recursive: true, force: true });
fs.mkdirSync(FR, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none", "--force-color-profile=srgb"],
});
const errors = [];

/* ---- A. reduced motion ---- */
const rm = await browser.newPage();
rm.on("pageerror", (e) => errors.push("rm: " + String(e)));
await rm.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await rm.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await rm.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
await sleep(900);
await rm.screenshot({ path: `${OUT}/rm-01-hero.png` });
const rmState = await rm.evaluate(() => ({
  intro: Boolean(document.querySelector(".intro")),
  pinned: Boolean(document.querySelector(".landmarks-pin.is-pinned")),
  trackOverflow: getComputedStyle(document.querySelector(".landmarks-track")).overflowX,
  overflow: document.documentElement.scrollWidth - window.innerWidth,
}));
const landTop = await rm.evaluate(() => document.querySelector(".landmarks-pin").getBoundingClientRect().top + window.scrollY);
await rm.evaluate((y) => window.scrollTo(0, y), landTop - 140);
await sleep(700);
await rm.screenshot({ path: `${OUT}/rm-02-landmarks.png` });
console.log("reduced", JSON.stringify(rmState));
await rm.close();

/* ---- B. reshoot changed desktop frames ---- */
const d = await browser.newPage();
d.on("pageerror", (e) => errors.push(String(e)));
await d.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await d.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
await d.evaluate(() => sessionStorage.clear());
await d.reload({ waitUntil: "networkidle0" });
await sleep(520);
await d.screenshot({ path: `${OUT}/d-01-intro.png` });
await sleep(2100);
await d.screenshot({ path: `${OUT}/d-02-hero.png` });
const inhaltTop = await d.evaluate(() => document.getElementById("inhalt").getBoundingClientRect().top + window.scrollY);
await d.evaluate((y) => window.scrollTo(0, y), inhaltTop - 120);
await sleep(1500);
await d.screenshot({ path: `${OUT}/d-05-inhalt.png` });
await d.hover(".inhalts-link");
await sleep(700);
await d.screenshot({ path: `${OUT}/d-06-inhalt-hover.png` });
const pin = await d.evaluate(() => {
  const el = document.querySelector(".landmarks-pin");
  const t = document.querySelector(".landmarks-track");
  return { top: el.getBoundingClientRect().top + window.scrollY, dist: Math.max(0, t.scrollWidth - window.innerWidth + 40) };
});
await d.evaluate((y) => window.scrollTo(0, y), pin.top + pin.dist * 0.5);
await sleep(1500);
await d.screenshot({ path: `${OUT}/d-12-pin-mid.png` });
await d.close();

/* ---- C. scroll capture frames ---- */
const p = await browser.newPage();
p.on("pageerror", (e) => errors.push("capture: " + String(e)));
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await p.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
await p.evaluate(() => sessionStorage.clear());
await p.reload({ waitUntil: "networkidle0" });

let n = 0;
const cap = async () => {
  n += 1;
  await p.screenshot({ path: `${FR}/f${String(n).padStart(3, "0")}.png` });
};

// opening curtain and the first hero frame
for (let i = 0; i < 16; i++) {
  await cap();
  await sleep(115);
}
const heroH = await p.evaluate(() => document.getElementById("top").offsetHeight);
const inhaltTop2 = await p.evaluate(() => document.getElementById("inhalt").getBoundingClientRect().top + window.scrollY);
const steps = 16;
for (let i = 1; i <= steps; i++) {
  await p.evaluate((y) => window.scrollTo(0, y), (heroH * i) / steps);
  await cap();
  await sleep(75);
}
// hold on the chapter band so the rail is readable in the capture
await p.evaluate((y) => window.scrollTo(0, y), heroH - 70);
for (let i = 0; i < 9; i++) {
  await cap();
  await sleep(120);
}
const mapTop = await p.evaluate(() => document.getElementById("entdecken").getBoundingClientRect().top + window.scrollY);
for (let i = 1; i <= 12; i++) {
  await p.evaluate((y) => window.scrollTo(0, y), heroH + ((inhaltTop2 - heroH) * i) / 12);
  await cap();
  await sleep(75);
}
for (let i = 1; i <= 14; i++) {
  await p.evaluate((y) => window.scrollTo(0, y), inhaltTop2 + ((mapTop - inhaltTop2) * i) / 14);
  await cap();
  await sleep(75);
}
// into the pinned landmarks spread
const pin2 = await p.evaluate(() => {
  const el = document.querySelector(".landmarks-pin");
  const t = document.querySelector(".landmarks-track");
  return { top: el.getBoundingClientRect().top + window.scrollY, dist: Math.max(0, t.scrollWidth - window.innerWidth + 40) };
});
await p.evaluate((y) => window.scrollTo(0, y), pin2.top - 60);
await cap();
await sleep(200);
for (let i = 1; i <= 22; i++) {
  await p.evaluate((y) => window.scrollTo(0, y), pin2.top + (pin2.dist * i) / 22);
  await cap();
  await sleep(75);
}
console.log("frames", n);
await p.close();
await browser.close();
console.log("errors", JSON.stringify(errors.slice(0, 8)));
