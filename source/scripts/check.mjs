import puppeteer from "puppeteer-core";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-dev-shm-usage"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
await page.evaluate(async () => { await document.fonts.ready; });
const r = await page.evaluate(() => {
  const p = document.querySelector(".city-card p:last-child");
  const cs = p ? getComputedStyle(p) : null;
  const cards = [...document.querySelectorAll(".city-card")].length;
  return {
    cards,
    opacity: cs?.opacity,
    minH: cs?.minHeight,
    overflowX: document.documentElement.scrollWidth - innerWidth,
    docH: document.body.scrollHeight,
    mapFill: getComputedStyle(document.querySelector(".map-state")).fill,
    cursorOp: getComputedStyle(document.querySelector(".cursor-dot")).opacity,
    cssHasGroupHover: [...document.styleSheets].flatMap(s => { try { return [...s.cssRules].map(r=>r.cssText); } catch { return []; } }).filter(t=>t.includes("group-hover")).length,
  };
});
console.log(JSON.stringify(r, null, 1));
await browser.close();
