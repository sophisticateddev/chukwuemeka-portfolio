// The desktop home page: pick a topic and the cards deal straight into a round. No account.
import path from "node:path";
import { answerRows, BASE, device, launch, OUT, publish, Recorder, roundAnswer, sql, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page } = await device(browser, { width: 1088, height: 680, mobile: false });
await page.goto(BASE);
const topic = page.getByRole("button").filter({ hasText: "Football" }).first();
await topic.waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 2000);

const option = async () => answerRows(page).filter({ hasText: (await roundAnswer(page, "football")).answer }).first();
const next = () => page.getByRole("button", { name: /^next/i }).first();

// A resting pointer would leave an answer looking hovered, so it goes back to the edge after each click
const press = async (locator) => { await tap(page, locator); await page.mouse.move(2, 400); };

const rec = new Recorder(page, "hero");
await rec.open();
await wait(page, 300);
rec.start();
await wait(page, 1500);
await press(topic);
await wait(page, 3800);
await press(await option());
await wait(page, 1800);
await press(next());
await wait(page, 3000);
await press(await option());
await wait(page, 2200);
rec.stop();
await rec.close();
publish("hero", rec.join(path.join(OUT, "hero.master.mp4")), { still: 5, width: 1600, crf: 27 });
await browser.close();
await sql.end();
