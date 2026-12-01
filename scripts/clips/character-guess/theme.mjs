// Light and dark: the same screens, following the phone's setting.
import path from "node:path";
import { account, BADGES, BASE, device, fresh, launch, OUT, publish, Recorder, regular, resetDaily, sql, wait } from "./lib.mjs";

const browser = await launch();
let session = await account("Ada");
await resetDaily(session.user.id, { streak: 4 });
await sql`DELETE FROM user_level_best WHERE user_id = ${session.user.id}`;
session = await fresh(session);
const done = { completed: true, bestScore: 820, bestAccuracy: 100, stars: 3 };
const { page } = await device(browser, {
  session,
  storage: { ...regular({ achievements: BADGES }), bgg_category: "physics", bgg_progress: JSON.stringify({ levels: { 501: done, 502: done } }) },
});
await page.goto(`${BASE}/play/physics`);
await page.getByRole("button", { name: "Bible" }).or(page.getByText("YOUR JOURNEY", { exact: false })).first().waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1800);

const rec = new Recorder(page, "theme");
await rec.open();
await wait(page, 300);
const theme = async (scheme) => { await page.emulateMedia({ colorScheme: scheme }); await wait(page, 600); };
const shot = async (ms) => { rec.start(); await wait(page, ms); rec.stop(); };

await shot(1800);
await theme("light");
await shot(2200);
await page.getByRole("button").filter({ hasText: /PLAY/ }).first().click();
await page.getByText(/^Question 1 of/).waitFor();
await wait(page, 2600);
await shot(2200);
await theme("dark");
await shot(2000);

await rec.close();
publish("theme", rec.join(path.join(OUT, "theme.master.mp4"), { dissolve: 0.6 }), { still: 2.4 });
await browser.close();
await sql.end();
