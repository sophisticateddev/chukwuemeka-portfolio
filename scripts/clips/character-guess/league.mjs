// Weekly league: the standings, then the end of the week with a winner. Run it against the throwaway database only:
// it ends the current league week using the game's own test-only admin route.
import path from "node:path";
import { account, API, BADGES, BASE, device, fresh, launch, league, OUT, publish, Recorder, regular, resetDaily, sql, tap, wait } from "./lib.mjs";

const browser = await launch();
let me = await account("Ada");
await resetDaily(me.user.id, { streak: 4 });
await sql`UPDATE profiles SET xp = 0, league_tier = 'bronze'`;
await league(me);
me = await fresh(me);
const { page } = await device(browser, { session: me, storage: regular({ achievements: BADGES }) });

await page.goto(`${BASE}/league`);
await page.getByText("Bronze League").waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

const rec = new Recorder(page, "league");
await rec.open();
await wait(page, 300);

const scroll = (to, ms) => page.evaluate(([y, d]) => new Promise((done) => {
  const el = [document.scrollingElement, ...document.querySelectorAll("*")].find((e) => e.scrollHeight - e.clientHeight > 100 && (e === document.scrollingElement || /auto|scroll/.test(getComputedStyle(e).overflowY)));
  const from = el.scrollTop, t0 = performance.now();
  const step = (t) => { const k = Math.min(1, (t - t0) / d), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; el.scrollTop = from + (y - from) * e; k < 1 ? requestAnimationFrame(step) : done(); };
  requestAnimationFrame(step);
}), [to, ms]);

rec.start(); // This week's table, and who moves up
await wait(page, 2800);
await scroll(520, 1600);
await wait(page, 2200);
rec.stop();

// Off camera: Ada plays enough to take first place, then the week ends
const post = (route, token, body) => fetch(API + route, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: body && JSON.stringify(body) });
for (let i = 0; i < 2; i++) {
  await post("/game/sync", me.accessToken, { gameMode: "solo", score: 900, correctAnswers: 9, totalQuestions: 10, category: "bible", stars: 3, idempotencyKey: crypto.randomUUID() });
}
let admin = await account("Admin_demo");
await sql`UPDATE profiles SET is_admin = true WHERE id = ${admin.user.id}`;
admin = await account("Admin_demo");
for (const route of ["/league/admin/end-season-now", "/league/admin/rollover"]) {
  const res = await post(route, admin.accessToken);
  if (!res.ok) throw new Error(`${route}: ${res.status} ${await res.text()}`);
}
await page.goto(`${BASE}/league`);
const dialog = page.getByRole("dialog").first();
await dialog.waitFor({ timeout: 60_000 });
rec.start(); // The winner
await wait(page, 5200);
rec.stop();

await rec.close();
publish("league", rec.join(path.join(OUT, "league.master.mp4"), { dissolve: 0.4 }), { still: 2 });
await browser.close();
await sql.end();
