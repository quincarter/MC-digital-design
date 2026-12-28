#!/usr/bin/env node
// Draws every room server screen as its own picture, into screens/, and lists them in screens/index.json.
// Needs Node, Playwright (`npm i playwright && npx playwright install chromium`) and ffmpeg.
// Run it after changing a canvas: node capture.cjs
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");
const { chromium } = require("playwright");

const canvases = path.join(__dirname, "canvases");
const out = path.join(__dirname, "screens");
const { boards } = JSON.parse(fs.readFileSync(path.join(canvases, "canvas.json"), "utf8"));

// The order of the README's tables. `press` is a button to press first, for a screen that opens over another.
const screens = [
  ["sign-in", "SignIn"],
  ["choose-a-password", "NewPassword"],
  ["setup-1-name", "SetupName"],
  ["setup-2-network", "SetupNetwork"],
  ["setup-3-who-can-join", "SetupJoin"],
  ["setup-4-branding", "SetupBrand"],
  ["overview", "Main"],
  ["people", "People"],
  ["rooms", "Rooms"],
  ["room", "Room"],
  ["room-remove-someone", "Room", "Remove Sam"],
  ["network", "Network"],
  ["content", "Content"],
  ["admins", "Admins"],
  ["server", "Server"],
  ["phone-overview", "PhoneOverview"],
  ["phone-people", "PhonePeople"],
  ["phone-rooms", "PhoneRooms"],
  ["phone-room", "PhoneRoom"],
  ["phone-room-remove-someone", "PhoneRoom", "Remove Sam"],
  ["phone-more", "PhoneMore"],
  ["game-open-a-join-link", "PlayerLink"],
  ["game-join", "PlayerJoin"],
  ["game-lobby-with-branding", "PlayerLobby"],
];

(async () => {
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  const list = [];
  const browser = await chromium.launch();
  for (const [index, [name, canvas, press]] of screens.entries()) {
    const file = `${canvas}.dc.html`;
    const { w: width, h: height, title } = boards[file];
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
    page.on("pageerror", (error) => console.error(`${name}: ${error.message}`));
    await page.goto(pathToFileURL(path.join(canvases, file)).href, { waitUntil: "load" });
    await page.waitForSelector("a:visible, button:visible");
    await page.evaluate(() => document.fonts.ready);
    if (press) await page.getByRole("button", { name: press, exact: true }).click();
    await page.waitForTimeout(300);
    const png = path.join(out, "shot.png");
    const picture = `${String(index + 1).padStart(2, "0")}-${name}.webp`;
    await page.screenshot({ path: png, fullPage: true, animations: "disabled" });
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, "-quality", "85", path.join(out, picture)]);
    fs.rmSync(png);
    list.push({ label: press ? `${title}, after pressing ${press}` : title, picture, canvas: file });
    await page.close();
  }
  await browser.close();
  fs.writeFileSync(path.join(out, "index.json"), `${JSON.stringify(list, null, 2)}\n`);
  console.log(`${list.length} pictures`);
})();
