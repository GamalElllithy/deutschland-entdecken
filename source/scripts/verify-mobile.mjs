import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
const p = await b.newPage();
const bad = [];
p.on("response", r => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`); });
p.on("requestfailed", r => bad.push(`FAIL ${r.url()}`));
await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await p.goto("https://gamalelllithy.github.io/deutschland-entdecken/", { waitUntil: "networkidle0" });
await p.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
await p.evaluate(async () => { await document.fonts.ready; const s = innerHeight * 0.6; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo(0, y); await new Promise(r => setTimeout(r, 220)); } scrollTo(0, 0); });
await new Promise(r => setTimeout(r, 800));
const info = await p.evaluate(() => ({
  w: document.documentElement.scrollWidth, vw: innerWidth,
  overflow: document.documentElement.scrollWidth > innerWidth,
  broken: [...document.images].filter(i => !(i.complete && i.naturalWidth > 0)).length,
  imgs: document.images.length,
}));
console.log(JSON.stringify(info), "bad:", bad.length, bad.slice(0,3));
await p.screenshot({ path: "/downloads/live-check/live-06-mobile-hero.png" });
await p.evaluate(() => document.getElementById("laender").scrollIntoView());
await new Promise(r => setTimeout(r, 600));
await p.screenshot({ path: "/downloads/live-check/live-07-mobile-laender.png" });
await b.close();
