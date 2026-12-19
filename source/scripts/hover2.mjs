import puppeteer from "puppeteer-core";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
await page.evaluate(async () => { await document.fonts.ready; });
await page.addStyleTag({ content: "html{scroll-behavior:auto!important} header{position:absolute!important}" });
await page.evaluate(() => document.querySelector("#laender svg").scrollIntoView({ block: "center" }));
await new Promise(r => setTimeout(r, 900));
const info = await page.evaluate(() => {
  const p = document.querySelector('path[aria-label="Bayern"]');
  const r = p.getBoundingClientRect();
  const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
  const el = document.elementFromPoint(cx, cy);
  return { rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, cx: Math.round(cx), cy: Math.round(cy), hit: el?.getAttribute("aria-label") || el?.tagName, scrollY: window.scrollY };
});
console.log(JSON.stringify(info));
if (info.cy > 0 && info.cy < 900) {
  await page.mouse.move(info.cx, info.cy);
  await new Promise(r => setTimeout(r, 600));
  const after = await page.evaluate(() => ({ heading: document.querySelector("#laender h3")?.textContent, active: document.querySelectorAll('path[data-active="true"]').length }));
  console.log(JSON.stringify(after));
  const el = await page.$("#laender .md\\:col-span-5");
  await el.screenshot({ path: "/downloads/landeskunde-shots/desktop-01b-karte-aktiv.png" });
}
await browser.close();
