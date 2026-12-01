// Each topic keeps its own journey: switch from Bible to Football and back.
import path from "node:path";
import { account, BADGES, BASE, device, fresh, launch, OUT, publish, Recorder, regular, resetDaily, sql, tap, wait } from "./lib.mjs";

const browser = await launch();
let session = await account("Ada");
await resetDaily(session.user.id, { streak: 4 });
await sql`DELETE FROM user_level_best WHERE user_id = ${session.user.id}`;
session = await fresh(session);
const storage = regular({ achievements: BADGES });
const progress = JSON.parse(storage.bgg_progress);
for (const [id, stars] of [[101, 3], [102, 2]]) progress.levels[id] = { completed: true, bestScore: 720, bestAccuracy: stars === 3 ? 100 : 80, stars };
const { page } = await device(browser, { session, storage: { ...storage, bgg_progress: JSON.stringify(progress) } });
await page.goto(`${BASE}/play/bible`);
await page.getByText("4 days in a row").waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 2000);

const chip = (name) => page.getByRole("button", { name: new RegExp(`^\\W*${name}$`) }).first();
const pick = (name) => page.getByRole("button").filter({ hasText: name }).filter({ hasText: name === "Football" ? "beautiful game" : "Prophets" }).first();

const rec = new Recorder(page, "topics");
await rec.open();
await wait(page, 300);
rec.start();
await wait(page, 2400);
await tap(page, chip("Bible"));
await wait(page, 1800);
await tap(page, pick("Football"));
await wait(page, 3600);
await tap(page, chip("Football"));
await wait(page, 1500);
await tap(page, pick("Bible"));
await wait(page, 2200);
rec.stop();
await rec.close();
publish("topics", rec.join(path.join(OUT, "topics.master.mp4")), { still: 0.5 });
await browser.close();
await sql.end();
