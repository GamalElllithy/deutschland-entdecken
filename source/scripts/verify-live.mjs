import puppeteer from "puppeteer-core";
import fs from "node:fs";

const BASE = "https://gamalelllithy.github.io/deutschland-entdecken/";
const OUT = "/downloads/live-check";
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"],
});
const page = await browser.newPage();
const failures = [];
const consoleErrors = [];
page.on("requestfailed", (r) => failures.push(`${r.failure()?.errorText} ${r.url()}`));
page.on("response", (r) => { if (r.status() >= 400) failures.push(`HTTP ${r.status()} ${r.url()}`); });
page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });

await page.setViewport({ width: 1440, height: 900 });
const resp = await page.goto(BASE, { waitUntil: "networkidle0" });
console.log("status", resp.status(), "url", page.url());
await page.evaluate(async () => {
  await document.fonts.ready;
  const step = window.innerHeight * 0.7;
  for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 140)); }
  window.scrollTo(0, 0);
});
await new Promise(r => setTimeout(r, 800));

const facts = await page.evaluate(() => ({
  title: document.title,
  h1: document.querySelector("h1")?.textContent?.trim(),
  sections: ["laender", "staedte", "landschaften", "kueche", "eigenheiten", "zahlen"].filter((id) => document.getElementById(id)).length,
  mapPaths: document.querySelectorAll("path.map-path").length,
  images: [...document.images].map((i) => ({ src: i.currentSrc.split("/").slice(-2).join("/"), ok: i.complete && i.naturalWidth > 0 })),
  fontFamily: getComputedStyle(document.querySelector("h1")).fontFamily,
  scrollHeight: document.body.scrollHeight,
}));
console.log("title:", facts.title);
console.log("h1:", facts.h1);
console.log("sections:", facts.sections, "mapPaths:", facts.mapPaths, "font:", facts.fontFamily);
console.log("images:", facts.images.length, "broken:", facts.images.filter((i) => !i.ok).length);
console.log("scrollHeight:", facts.scrollHeight);

await page.screenshot({ path: `${OUT}/live-01-hero.png` });
await page.addStyleTag({ content: "header{position:absolute!important}" });
for (const [name, sel] of [["02-staedte", "#staedte"], ["03-landschaften", "#landschaften"]]) {
  const el = await page.$(sel);
  await el.screenshot({ path: `${OUT}/live-${name}.png`, captureBeyondViewport: true });
}

await page.evaluate(() => {
  const b = [...document.querySelectorAll("button")].find((e) => e.textContent?.trim() === "Quellen");
  b?.click();
});
await new Promise(r => setTimeout(r, 700));
const quellen = await page.evaluate(() => {
  const d = document.querySelector('[role="dialog"]');
  return { open: !!d, heading: d?.querySelector("h2")?.textContent, entries: d?.querySelectorAll("li").length, links: d?.querySelectorAll("a").length };
});
console.log("Quellen overlay:", JSON.stringify(quellen));
await page.screenshot({ path: `${OUT}/live-04-quellen.png` });

await page.evaluate(() => {
  const b = [...document.querySelectorAll("button")].find((e) => e.textContent?.trim() === "Schließen");
  b?.click();
});
await new Promise(r => setTimeout(r, 400));
await page.evaluate(() => {
  const b = [...document.querySelectorAll("button")].find((e) => e.textContent?.trim() === "Impressum");
  b?.click();
});
await new Promise(r => setTimeout(r, 600));
const imp = await page.evaluate(() => {
  const d = document.querySelector('[role="dialog"]');
  return { open: !!d, heading: d?.querySelector("h2")?.textContent, hasName: !!d?.textContent?.includes("Gamal Ellithy") };
});
console.log("Impressum overlay:", JSON.stringify(imp));
await page.screenshot({ path: `${OUT}/live-05-impressum.png` });

console.log("request failures:", failures.length, failures.slice(0, 5));
console.log("console errors:", consoleErrors.length, consoleErrors.slice(0, 5));
await browser.close();
