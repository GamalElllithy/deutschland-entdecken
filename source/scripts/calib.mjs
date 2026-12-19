import puppeteer from "puppeteer-core";
import fs from "node:fs";
const paths = JSON.parse(fs.readFileSync("/workspace/map_paths.json", "utf8"));
const cities = {
  Berlin:[52.52,13.405], Hamburg:[53.551,9.993], "München":[48.137,11.575], "Köln":[50.938,6.96],
  Frankfurt:[50.11,8.682], Stuttgart:[48.776,9.183], Leipzig:[51.34,12.375], Dresden:[51.05,13.74],
  Hannover:[52.375,9.732], Bremen:[53.079,8.802], Rostock:[54.092,12.099], "Saarbrücken":[49.24,6.997],
  Freiburg:[47.999,7.842], Kassel:[51.31,9.49], "Nürnberg":[49.452,11.077], Magdeburg:[52.12,11.63]
};
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 700, height: 900 });
await page.setContent(`<body style="margin:0;background:#fff"><svg id="m" viewBox="0 0 591.504 800.504" width="591" height="800">${Object.entries(paths).map(([k,d])=>`<path id="${k}" d="${d}" fill="#ddd" stroke="#999" stroke-width="1"/>`).join("")}</svg></body>`);
const bbox = await page.evaluate(() => { const b = document.getElementById("m").getBBox(); return {x:b.x,y:b.y,w:b.width,h:b.height}; });
console.log("bbox", bbox);
const merc = (lat) => Math.log(Math.tan(Math.PI/4 + lat*Math.PI/360));
const latN=55.058, latS=47.270, lonW=5.866, lonE=15.042;
const proj = ([lat,lon]) => [
  bbox.x + (lon-lonW)/(lonE-lonW)*bbox.w,
  bbox.y + (merc(latN)-merc(lat))/(merc(latN)-merc(latS))*bbox.h
];
const out = {};
for (const [name, ll] of Object.entries(cities)) { const [x,y] = proj(ll); out[name] = [+x.toFixed(1), +y.toFixed(1)]; }
console.log(JSON.stringify(out));
await page.evaluate((o) => {
  const svg = document.getElementById("m");
  const NS = "http://www.w3.org/2000/svg";
  for (const [name,[x,y]] of Object.entries(o)) {
    const c = document.createElementNS(NS,"circle"); c.setAttribute("cx",x); c.setAttribute("cy",y); c.setAttribute("r",4); c.setAttribute("fill","#c00"); svg.appendChild(c);
    const t = document.createElementNS(NS,"text"); t.setAttribute("x",x+6); t.setAttribute("y",y+4); t.setAttribute("font-size","11"); t.setAttribute("fill","#c00"); t.textContent=name; svg.appendChild(t);
  }
}, out);
await page.screenshot({ path: "/downloads/calib.png" });
fs.writeFileSync("/workspace/city_coords_raw.json", JSON.stringify(out, null, 1));
await browser.close();
