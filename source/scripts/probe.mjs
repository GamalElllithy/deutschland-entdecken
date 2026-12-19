import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-dev-shm-usage"] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await p.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
await p.evaluate(async () => { await document.fonts.ready; for (let i=0;i<30;i++){window.scrollTo(0,(document.body.scrollHeight-innerHeight)*i/30); await new Promise(r=>setTimeout(r,80));} });
const r = await p.evaluate(() => {
  const card = document.querySelectorAll(".city-card")[0];
  const h3 = card.querySelector("h3");
  const meta = card.querySelector(".label.mt-3") || card.querySelectorAll("p")[2];
  const cs = getComputedStyle(h3);
  const mr = meta.getBoundingClientRect(), hr = h3.getBoundingClientRect();
  return { h3: { top: hr.top, bottom: hr.bottom, h: hr.height, lh: cs.lineHeight, fs: cs.fontSize, mt: cs.marginTop, mb: cs.marginBottom },
           meta: { top: mr.top, h: mr.height, mt: getComputedStyle(meta).marginTop, text: meta.textContent },
           overlap: mr.top - hr.bottom };
});
console.log(JSON.stringify(r, null, 1));
const card = await p.$(".city-card");
await card.screenshot({ path: "/downloads/design/probe-berlin.png" });
await b.close();
