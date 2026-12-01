// Pick a topic on the home page and play a round, no account: first card, then the last answer and the score.
import path from "node:path";
import { answerRows, BASE, device, launch, OUT, publish, Recorder, roundAnswer, sql, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page } = await device(browser, {});
await page.goto(BASE);
const topic = page.getByRole("button").filter({ hasText: "Crypto" }).first();
await topic.waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 2000);

const option = async () => answerRows(page).filter({ hasText: (await roundAnswer(page, "crypto")).answer }).first();
const next = () => page.getByRole("button", { name: /^(next|see results)/i }).first();

const rec = new Recorder(page, "round");
await rec.open();
await wait(page, 300);
rec.start(); // Topics → first card → right answer → next card
await wait(page, 1500);
await tap(page, topic);
await wait(page, 3800);
await tap(page, await option());
await wait(page, 1800);
await tap(page, next());
await wait(page, 1600);
rec.stop();

for (let i = 2; i < 10; i++) {
  await tap(page, await option(), { before: 50 });
  await wait(page, 700);
  await tap(page, next(), { before: 50 });
  await wait(page, 1100);
}

rec.start(); // Last answer → score
await wait(page, 1800);
await tap(page, await option());
await wait(page, 1300);
await tap(page, next());
await wait(page, 4200);
rec.stop();
await rec.close();
publish("round", rec.join(path.join(OUT, "round.master.mp4")), { still: 3.5, crf: 28 });
await browser.close();
await sql.end();
