// Who Am I?: the first clue, the timer running out into the second, then one guess.
import path from "node:path";
import { account, BADGES, BASE, device, fresh, launch, OUT, publish, Recorder, regular, resetDaily, sql, tap, wait } from "./lib.mjs";

const browser = await launch();
let session = await account("Ada");
await resetDaily(session.user.id, { streak: 4 });
session = await fresh(session);
const { page } = await device(browser, { session, storage: { ...regular({ achievements: BADGES }), bgg_category: "football" } });

await page.goto(`${BASE}/play/football`);
const play = page.getByRole("button", { name: "Play", exact: true }).first();
await play.waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

const rec = new Recorder(page, "whoami");
await rec.open();
await wait(page, 300);

rec.start(); // Home → first clue
await wait(page, 900);
await tap(page, play);
await wait(page, 4300);
rec.stop();

// The next clue arrives on a 30-second timer; show its last two seconds
const left = () => page.getByText(/^\d+s$/).first().innerText().then((t) => Number.parseInt(t, 10));
while ((await left()) > 3) await wait(page, 400);
rec.start(); // Countdown → second clue
await page.getByText(/Clue 2 of 5/).waitFor({ timeout: 60_000 });
await wait(page, 4200);

// One guess: find the right name from the clue on screen
const clue = (await page.locator("body").innerText()).match(/"([^"]{30,})"/g).at(-1).slice(1, 41);
const options = page.getByRole("button").filter({ hasText: /^[^\n]{3,40}$/ });
const names = (await options.allInnerTexts()).map((t) => t.trim());
const [hit] = await sql`SELECT name FROM football_game_characters t WHERE to_jsonb(t)::text ILIKE ${"%" + clue.replaceAll("%", "") + "%"} LIMIT 1`;
const answer = hit && names.includes(hit.name) ? hit.name : process.env.WAI_ANSWER;
if (!answer) throw new Error(`No answer found for "${clue}" among ${names.join(", ")}`);
console.log("answer:", answer);
await tap(page, page.getByRole("button", { name: answer, exact: true }));
await wait(page, 4800);
rec.stop();

await rec.close();
publish("whoami", rec.join(path.join(OUT, "whoami.master.mp4")), { still: 3.5 });
await browser.close();
await sql.end();
