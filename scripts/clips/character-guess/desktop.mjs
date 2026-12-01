// Phone to desktop: the window widens and the bottom bar becomes a sidebar. Built from still screenshots at each
// width, so it's perfectly sharp and steady.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { account, BADGES, BASE, device, ffmpeg, fresh, launch, OUT, publish, regular, resetDaily, sql, wait } from "./lib.mjs";

const browser = await launch();
let session = await account("Ada");
await resetDaily(session.user.id, { streak: 4 });
session = await fresh(session);
const done = { completed: true, bestScore: 820, bestAccuracy: 100, stars: 3 };
const levels = Object.fromEntries([201, 202, 203, 204].map((id) => [id, done]));
const MIN = 390, MAX = 1400, H = 844;
const { page } = await device(browser, {
  session, width: MIN, height: H, mobile: false,
  storage: { ...regular({ achievements: BADGES }), bgg_category: "crypto", bgg_progress: JSON.stringify({ levels }) },
});
await page.goto(`${BASE}/play/crypto`);
await page.getByText("YOUR JOURNEY", { exact: false }).first().waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 2000);

const dir = path.join(OUT, "frames", "desktop");
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const ease = (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
const FPS = 30;
const plan = []; // widths, one per frame
const hold = (w, s) => plan.push(...Array(Math.round(s * FPS)).fill(w));
const move = (a, b, s) => { const n = Math.round(s * FPS); for (let i = 1; i <= n; i++) plan.push(Math.round(a + (b - a) * ease(i / n))); };
hold(MIN, 1.4); move(MIN, MAX, 3.2); hold(MAX, 2.8); move(MAX, MIN, 2.2); hold(MIN, 0.6);

// Each window sits centred on a deeper violet, so its edge is visible as it widens. Padding each picture to the
// same size first keeps ffmpeg happy.
const canvas = { w: MAX * 2 + 96, h: H * 2 + 96 };
const shots = new Map();
const lines = [];
for (const w of plan) {
  if (!shots.has(w)) {
    await page.setViewportSize({ width: w, height: H });
    await wait(page, 60);
    const raw = path.join(dir, `${w}.png`), file = path.join(dir, `${w}.jpg`);
    writeFileSync(raw, await page.screenshot({ animations: "disabled" }));
    ffmpeg(["-i", raw, "-vf", `pad=iw+4:ih+4:2:2:color=0x8D7BD0,pad=${canvas.w}:${canvas.h}:(ow-iw)/2:(oh-ih)/2:color=0x24164F,scale=1600:-2:flags=lanczos,format=yuvj444p`, "-q:v", "2", file]);
    rmSync(raw);
    shots.set(w, file);
  }
  lines.push(`file '${shots.get(w)}'\nduration ${(1 / FPS).toFixed(6)}`);
}
writeFileSync(path.join(dir, "list.txt"), lines.join("\n"));
const master = path.join(OUT, "desktop.master.mp4");
ffmpeg(["-f", "concat", "-safe", "0", "-i", path.join(dir, "list.txt"), "-vf", `setpts=N/${FPS}/TB,format=yuvj444p`, "-r", String(FPS), "-c:v", "libx264", "-preset", "veryfast", "-crf", "8", master]);
publish("desktop", master, { still: 6, crf: 24 });
await browser.close();
await sql.end();
