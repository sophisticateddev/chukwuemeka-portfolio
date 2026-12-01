// How the game answers back: a right answer, the card flicking on, then a wrong one.
import path from "node:path";
import { account, answerRows, answerTo, BADGES, BASE, device, fresh, launch, OUT, publish, Recorder, regular, resetDaily, sql, tap, wait } from "./lib.mjs";

const browser = await launch();
let session = await account("Ada");
await resetDaily(session.user.id, { streak: 4 });
await sql`DELETE FROM user_level_best WHERE user_id = ${session.user.id}`;
await sql`DELETE FROM level_attempts WHERE user_id = ${session.user.id}`;
session = await fresh(session);
const done = { completed: true, bestScore: 820, bestAccuracy: 100, stars: 3 };
const { page } = await device(browser, {
  session,
  storage: { ...regular({ achievements: BADGES }), bgg_category: "literature", bgg_progress: JSON.stringify({ levels: { 401: done } }) },
});
await page.goto(`${BASE}/play/literature`);
const tile = page.getByRole("button").filter({ hasText: /Reader II(?!I)/ }).first();
await tile.waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

const right = async () => answerRows(page).filter({ hasText: (await answerTo(page, "literature")).answer }).first();
const wrong = async () => answerRows(page).filter({ hasNotText: (await answerTo(page, "literature")).answer }).nth(1);
const next = () => page.getByRole("button", { name: /^next/i }).last();

await tap(page, tile);
await page.getByText(/^Question 1 of/).waitFor();
await wait(page, 3500);

const rec = new Recorder(page, "feedback");
await rec.open();
await wait(page, 300);
rec.start();
await wait(page, 1400);
await tap(page, await right());
await wait(page, 2200);
await tap(page, next());
await wait(page, 2600);
await tap(page, await wrong());
await wait(page, 2400);
await tap(page, next());
await wait(page, 2200);
rec.stop();
await rec.close();
publish("feedback", rec.join(path.join(OUT, "feedback.master.mp4")), { still: 2.8 });
await browser.close();
await sql.end();
