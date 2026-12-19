import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-dev-shm-usage"] });
const p = await b.newPage();
await p.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
const out = await p.evaluate(() => [...document.querySelectorAll(".map-state")].map((el) => {
  const bb = el.getBBox();
  return { id: el.dataset.state || el.getAttribute("data-state"), x: +(bb.x + bb.width/2).toFixed(1), y: +(bb.y + bb.height/2).toFixed(1), w: +bb.width.toFixed(1), h: +bb.height.toFixed(1), area: +(bb.width*bb.height).toFixed(0) };
}));
console.log(JSON.stringify(out));
await b.close();
