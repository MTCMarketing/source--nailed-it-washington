// Full-page desktop + mobile screenshots of the built site, tiled for the preview viewer (index.html).
// Usage: npm run build && npm run serve   (in another terminal)   then: npm run shots [url]
// Writes shots/desktop-N.{avif,jpg}, shots/mobile-N.{avif,jpg}, shots/full-*.jpg, shots/manifest.json and index.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
import sharp from "sharp";

sharp.cache(false);
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "shots");
const url = process.argv[2] || "http://localhost:9012/";
const SITE_ID = "nailed-it-contracting"; // tag for the visitor watch in the Entity Tracker
const browserPath = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
].find((p) => fs.existsSync(p));

const views = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1.5, tileH: 1500 },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true, tileH: 3600 },
};
const brands = { default: "" };

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
const browser = await puppeteer.launch({ executablePath: browserPath, headless: true, protocolTimeout: 180000 });
const manifest = {};

for (const [brand, prefix] of Object.entries(brands)) {
  for (const [view, v] of Object.entries(views)) {
    const name = prefix + view;
    const page = await browser.newPage();
    await page.setViewport(v);
    await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
    // Scroll through so lazy images load, then return to the top.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
      const loaded = Promise.all(Array.from(document.images).map((i) => (i.complete ? null : new Promise((r) => (i.onload = i.onerror = r)))));
      await Promise.race([loaded, new Promise((r) => setTimeout(r, 8000))]);
    });
    await new Promise((r) => setTimeout(r, 2500));
    const cssH = await page.evaluate(() => document.documentElement.scrollHeight);
    // Phones get a viewport as tall as the page so the fixed call bar sits at the very bottom, not mid-page.
    if (v.isMobile) {
      await page.setViewport({ ...v, height: cssH });
      await new Promise((r) => setTimeout(r, 1500));
    }

    // One capture per tile: a single capture taller than 16,384 device px wraps around and repeats the page.
    const tileCss = v.tileH / v.deviceScaleFactor;
    const tiles = Math.ceil(cssH / tileCss);
    const smalls = [];
    for (let i = 0; i < tiles; i++) {
      const clip = { x: 0, y: i * tileCss, width: v.width, height: Math.min(tileCss, cssH - i * tileCss) };
      const png = await page.screenshot({ type: "png", clip, captureBeyondViewport: true });
      await sharp(png).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(out, `${name}-${i + 1}.jpg`));
      await sharp(png).avif({ quality: 55 }).toFile(path.join(out, `${name}-${i + 1}.avif`));
      smalls.push({ input: await sharp(png).resize({ width: v.width }).png().toBuffer(), top: Math.round(i * tileCss), left: 0 });
    }
    await page.close();

    await sharp({ create: { width: v.width, height: cssH, channels: 3, background: "#fff" } })
      .composite(smalls)
      .jpeg({ quality: 78, mozjpeg: true })
      .toFile(path.join(out, `${prefix}full-${view}.jpg`));
    const width = v.width * v.deviceScaleFactor;
    const height = Math.round(cssH * v.deviceScaleFactor);
    manifest[name] = { width, height, tiles, tileHeight: v.tileH };
    console.log(name, `${width}x${height}`, `${tiles} tiles`);
  }
}
await browser.close();
fs.writeFileSync(path.join(out, "manifest.json"), JSON.stringify(manifest, null, 2));

const reel = (name, alt, lazy) => {
  const m = manifest[name];
  return Array.from({ length: m.tiles }, (_, i) => {
    const h = Math.min(m.tileHeight, m.height - i * m.tileHeight);
    return `        <picture><source srcset="shots/${name}-${i + 1}.avif" type="image/avif"><img src="shots/${name}-${i + 1}.jpg" alt="${i ? "" : alt}" loading="${lazy ? "lazy" : "eager"}" decoding="${lazy ? "async" : "sync"}" width="${m.width}" height="${h}"></picture>`;
  }).join("\n");
};

const template = fs.readFileSync(path.join(root, "scripts", "viewer.html"), "utf8");
fs.writeFileSync(
  path.join(root, "index.html"),
  template
    .replace("{{DESKTOP}}", reel("desktop", "The Nailed it Contracting & Roofing website on a desktop screen"))
    .replace("{{MOBILE}}", reel("mobile", "The Nailed it Contracting & Roofing website on a phone"))
    .replace("{{SITE_ID}}", SITE_ID)
);
console.log("index.html written");
