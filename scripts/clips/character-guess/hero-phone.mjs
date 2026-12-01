// The full story's hero on phones: open a level from the map, then two questions answered on the card deck.
import path from "node:path";
import { account, answerRows, answerTo, BADGES, BASE, device, fresh, launch, OUT, publish, Recorder, regular, resetDaily, sql, tap, wait } from "./lib.mjs";

const browser = await launch();
let session = await account("Ada");
await resetDaily(session.user.id, { streak: 4 });
await sql`DELETE FROM user_level_best WHERE user_id = ${session.user.id}`;
await sql`DELETE FROM life_transactions WHERE user_id = ${session.user.id}`;
await sql`DELETE FROM level_attempts WHERE user_id = ${session.user.id}`;
await sql`DELETE FROM notifications WHERE user_id = ${session.user.id}`;
session = await fresh(session);
const done = { completed: true, bestScore: 820, bestAccuracy: 100, stars: 3 };
const { page } = await device(browser, {
  session,
  storage: { ...regular({ achievements: BADGES }), bgg_category: "physics", bgg_progress: JSON.stringify({ levels: { 501: done } }) },
});
await page.goto(`${BASE}/play/physics`);
// The second physics level
const tile = page.getByRole("button").filter({ hasText: /Student II(?!I)/ }).first();
await tile.waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

const option = async () => answerRows(page).filter({ hasText: (await answerTo(page, "physics")).answer }).first();
const next = () => page.getByRole("button", { name: /^next/i }).last();

const rec = new Recorder(page, "hero-phone");
await rec.open();
await wait(page, 300);
rec.start();
await wait(page, 1200);
await tap(page, tile);
await wait(page, 3800);
await tap(page, await option());
await wait(page, 1800);
await tap(page, next());
await wait(page, 3000);
await tap(page, await option());
await wait(page, 2200);
rec.stop();
await rec.close();
publish("hero-phone", rec.join(path.join(OUT, "hero-phone.master.mp4")), { still: 4 });
await browser.close();
await sql.end();
