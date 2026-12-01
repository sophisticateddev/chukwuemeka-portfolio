// Level up: open the next level, answer, finish it, celebrate, and see the one after unlock.
import path from "node:path";
import { account, answerTo, BADGES, BASE, device, fresh, launch, OUT, publish, Recorder, regular, resetDaily, sql, tap, wait } from "./lib.mjs";

const browser = await launch();
let session = await account("Ada");
await resetDaily(session.user.id, { streak: 4 });
await sql`DELETE FROM user_level_best WHERE user_id = ${session.user.id}`;
await sql`DELETE FROM level_attempts WHERE user_id = ${session.user.id}`;
session = await fresh(session);
const done = { completed: true, bestScore: 820, bestAccuracy: 100, stars: 3 };
const { page } = await device(browser, {
  session,
  storage: { ...regular({ achievements: BADGES }), bgg_category: "music", bgg_progress: JSON.stringify({ levels: { 301: done, 302: { ...done, bestAccuracy: 80, stars: 2 } } }) },
});

await page.goto(`${BASE}/play/music`);
const tile = page.getByRole("button").filter({ hasText: "Listener III" });
await tile.waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

const option = async () => page.getByRole("button").filter({ hasText: (await answerTo(page, "music")).answer }).last();
const next = () => page.getByRole("button", { name: /^(next|see results|finish)/i }).last();

const rec = new Recorder(page, "levelup");
await rec.open();
await wait(page, 300);

rec.start(); // Level map → level 3, first question
await wait(page, 1200);
await tap(page, tile);
await wait(page, 3600);
rec.stop();

for (let i = 1; i < 10; i++) {
  await tap(page, await option(), { before: 50 });
  await wait(page, 700);
  await tap(page, next(), { before: 50 });
  await wait(page, 1100);
}

rec.start(); // Last answer → level unlocked → result
await wait(page, 900);
await tap(page, await option());
await wait(page, 1300);
await tap(page, next());
await wait(page, 2600);
await tap(page, page.getByText("Tap to continue"), { before: 150 });
await wait(page, 3000);
rec.stop();

// Back on the map, the next level is open
const map = page.getByRole("button", { name: /choose level/i }).last();
await map.waitFor({ timeout: 10_000 });
await map.scrollIntoViewIfNeeded();
await wait(page, 300);
rec.start();
await wait(page, 400);
await tap(page, map);
// The day's first game also earns the daily reward, which shows on the way back
const claim = page.getByRole("button", { name: /^claim/i });
await claim.waitFor({ timeout: 20_000 });
await wait(page, 2200);
await tap(page, claim);
await wait(page, 3000);
rec.stop();

await rec.close();
publish("levelup", rec.join(path.join(OUT, "levelup.master.mp4")), { still: 2.5, crf: 28 });
await browser.close();
await sql.end();
