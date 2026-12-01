// A guest finishes their second free level in a topic and is asked to create an account for the next one.
import path from "node:path";
import { answerRows, answerTo, BASE, device, launch, OUT, publish, Recorder, sql, tap, wait } from "./lib.mjs";

const browser = await launch();
const done = { completed: true, bestScore: 760, bestAccuracy: 100, stars: 3 };
const { page } = await device(browser, {
  storage: { bgg_guest: JSON.stringify({ guest: true }), bgg_category: "football", bgg_progress: JSON.stringify({ levels: { 101: done } }) },
});
await page.goto(`${BASE}/play/football`);
const tile = page.getByRole("button").filter({ hasText: /Rookie II(?!I)/ }).first();
await tile.waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 2000);

const option = async () => answerRows(page).filter({ hasText: (await answerTo(page, "football")).answer }).first();
const next = () => page.getByRole("button", { name: /^(next|see results|finish)/i }).last();

const rec = new Recorder(page, "guest");
await rec.open();
await wait(page, 300);
rec.start(); // The map with its locked levels → the second free level
await wait(page, 2600);
await tap(page, tile);
await wait(page, 2600);
rec.stop();

for (let i = 1; i < 10; i++) {
  await tap(page, await option(), { before: 50 });
  await wait(page, 700);
  await tap(page, next(), { before: 50 });
  await wait(page, 1100);
}

rec.start(); // Last answer → result, with the way on → sign-up
await wait(page, 900);
await tap(page, await option());
await wait(page, 1200);
await tap(page, next());
await wait(page, 2600);
const overlay = page.getByText("Tap to continue");
if (await overlay.isVisible()) {
  await tap(page, overlay, { before: 150 });
  await wait(page, 2200);
}
const signUp = page.getByRole("button", { name: /sign up free to play/i });
await signUp.waitFor({ timeout: 20_000 });
await signUp.scrollIntoViewIfNeeded();
await wait(page, 2000);
await tap(page, signUp);
await wait(page, 3000);
rec.stop();
await rec.close();
publish("guest", rec.join(path.join(OUT, "guest.master.mp4")), { still: 1.5 });
await browser.close();
await sql.end();
