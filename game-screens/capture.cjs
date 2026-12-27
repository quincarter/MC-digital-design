#!/usr/bin/env node
// Draws every screen on the canvases as its own picture, into screens/<canvas>/, and lists them in screens/index.json.
// Needs Node, Playwright (`npm i playwright && npx playwright install chromium`) and ffmpeg.
// Run it from this folder after changing a canvas: node capture.cjs [part of a canvas name]
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");
const { chromium } = require("playwright");

const canvases = path.join(__dirname, "canvases");
const out = path.join(__dirname, "screens");
const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

(async () => {
  const only = (process.argv[2] ?? "").toLowerCase();
  const listFile = path.join(out, "index.json");
  const list = fs.existsSync(listFile) ? JSON.parse(fs.readFileSync(listFile, "utf8")) : {};
  const browser = await chromium.launch();
  for (const file of fs.readdirSync(canvases).filter((f) => f.endsWith(".dc.html"))) {
    const name = file.replace(".dc.html", "");
    if (!name.toLowerCase().includes(only)) continue;
    const folder = path.join(out, slug(name));
    fs.rmSync(folder, { recursive: true, force: true });
    fs.mkdirSync(folder, { recursive: true });
    const page = await browser.newPage({
      viewport: { width: 1600, height: 1200 },
      deviceScaleFactor: /phone|tablet/i.test(name) ? 1.5 : 1,
    });
    await page.goto(pathToFileURL(path.join(canvases, file)).href, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((image) => image.decode().catch(() => undefined)));
    });
    const elements = await page.$$("[data-screen-label], div[id]");
    const screens = [];
    for (const element of elements) {
      const label = await element.evaluate(
        (e) => e.getAttribute("data-screen-label") ?? (/^s\d{2}$/.test(e.id) ? e.id.replace("s", "D") : null),
      );
      if (label && (await element.isVisible())) screens.push([label, element]);
    }
    if (screens.length === 0) screens.push([name, await page.$("body")]);
    list[name] = [];
    for (const [index, [label, element]] of screens.entries()) {
      const png = path.join(folder, "shot.png");
      const picture = `${String(index + 1).padStart(2, "0")}-${slug(label)}.webp`;
      await element.screenshot({ path: png, animations: "disabled" });
      execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, "-quality", "80", path.join(folder, picture)]);
      fs.rmSync(png);
      list[name].push({ label, picture: `${slug(name)}/${picture}` });
    }
    await page.close();
    console.log(`${name}: ${screens.length}`);
  }
  await browser.close();
  fs.writeFileSync(listFile, JSON.stringify(list, null, 2) + "\n");
})();
