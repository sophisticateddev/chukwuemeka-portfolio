// Daily Challenge: open it, answer one question, see the next card, then the last answer and the result.
import path from "node:path";
import { account, answerTo, BADGES, BASE, device, fresh, launch, OUT, publish, Recorder, regular, resetDaily, sql, tap, wait } from "./lib.mjs";

const browser = await launch();
let session = await account("Ada");
// Not day 7: the game's streak bonus message promises coins that aren't paid yet (known bug).
await resetDaily(session.user.id, { streak: 4 });
session = await fresh(session);
// Badges she already has, so a pop-up doesn't cover the header.
// That day's real challenge: its first, second and last questions are short enough to fit the screen.
const { page } = await device(browser, { session, daysAgo: 36, storage: regular({ achievements: BADGES }) });

const option = async () => page.getByRole("button").filter({ hasText: (await answerTo(page)).answer }).last();
const next = () => page.getByRole("button", { name: /^(next|see results|finish)/i }).last();

await page.goto(`${BASE}/play/bible`);
await page.getByText("4 days in a row").waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

// Open and leave once, so the questions are already on the phone, as they are for a returning player.
const play = () => page.getByRole("button", { name: "Play", exact: true }).first();
await play().click();
await page.getByText("Question 1 of 7").waitFor();
await page.getByRole("button", { name: /back|leave/i }).first().click();
await page.getByText("4 days in a row").waitFor();
await page.mouse.move(0, 0);
await wait(page, 1500);

const rec = new Recorder(page, "daily");
await rec.open();
await wait(page, 300);

// Paced for reading: animations run at the game's real speed, and the holds between them are long enough to
// read each screen. Show fewer actions rather than rushing them.
rec.start(); // Home → first card → right answer → the next card arrives
await wait(page, 1300);
await tap(page, play());
await wait(page, 4000); // cards deal in, then time to read the question
await tap(page, await option());
await wait(page, 2200); // read the result and where it's from
await tap(page, next());
await wait(page, 2200);
rec.stop();

for (let i = 2; i < 7; i++) { // Questions 2 to 6 are answered off camera
  await tap(page, await option(), { before: 50 });
  await wait(page, 700);
  await tap(page, next(), { before: 50 });
  await wait(page, 1100);
}

rec.start(); // Last question → result
await wait(page, 2200);
await tap(page, await option());
await wait(page, 1500);
await tap(page, next());
await wait(page, 2800); // stars, score and confetti, then a moment on the result
rec.stop();

await rec.close();
publish("daily", rec.join(path.join(OUT, "daily.master.mp4")), { still: 8.5 });
await browser.close();
await sql.end();
