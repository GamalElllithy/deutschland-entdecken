import puppeteer from "puppeteer-core";
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:4173/", { waitUntil: "networkidle0" });
await page.evaluate(async () => {
  await document.fonts.ready;
  document.getElementById("landschaften").scrollIntoView();
});
await new Promise(r => setTimeout(r, 1500));
const info = await page.evaluate(() => {
  const sec = document.getElementById("landschaften");
  const revs = [...sec.querySelectorAll(".reveal")];
  return {
    reveals: revs.length,
    inCount: revs.filter(r => r.classList.contains("in")).length,
    imgs: [...sec.querySelectorAll("img")].map(i => ({ src: i.currentSrc.slice(-18), complete: i.complete, w: i.naturalWidth })),
    scrollY: window.scrollY, bodyH: document.body.scrollHeight
  };
});
console.log(JSON.stringify(info, null, 1));
await page.screenshot({ path: "/downloads/dbg-landschaften.png" });
await browser.close();
