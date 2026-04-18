import fs from "node:fs";
import path from "node:path";
import url from "node:url";

const puppeteer = (await import("puppeteer")).default;

const ROOT = path.dirname(url.fileURLToPath(import.meta.url));
const SHOT_DIR = path.join(ROOT, "temporary screenshots");
if (!fs.existsSync(SHOT_DIR)) fs.mkdirSync(SHOT_DIR, { recursive: true });

const target = process.argv[2] || "http://localhost:3000";
const label = process.argv[3] ? `-${process.argv[3]}` : "";

let n = 1;
while (true) {
  const candidate = path.join(SHOT_DIR, `screenshot-${n}${label}.png`);
  if (!fs.existsSync(candidate)) break;
  n++;
}
const outFile = path.join(SHOT_DIR, `screenshot-${n}${label}.png`);

const browser = await puppeteer.launch({
  headless: "new",
  defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.goto(target, { waitUntil: "networkidle0", timeout: 60000 });
await new Promise((r) => setTimeout(r, 600));
await page.screenshot({ path: outFile, fullPage: true });
await browser.close();
console.log("saved", outFile);
