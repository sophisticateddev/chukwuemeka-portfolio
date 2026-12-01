// Multiplayer: two phones recorded on one clock. One starts a room, the other joins with the code, both guess.
import path from "node:path";
import { account, BADGES, BASE, device, fresh, launch, OUT, publish, Recorder, regular, resetDaily, SLOW, sql, tap, wait } from "./lib.mjs";

const date0 = Date.now(); // both phones share one slowed clock
// Rooms left from earlier recordings would be listed in the lobby
await sql`DELETE FROM game_rooms`;
const people = [];
for (const [name, username] of [["host", "Maya"], ["guest", "Leo"]]) {
  const browser = await launch(); // one each, so neither is treated as a background tab
  let session = await account(username);
  await resetDaily(session.user.id, { streak: 3 });
  session = await fresh(session);
  const { page } = await device(browser, { session, date0, serverClock: true, storage: { ...regular({ achievements: BADGES }), bgg_category: "football" } });
  await page.goto(`${BASE}/lobby`);
  await page.getByRole("button", { name: /Start New Game/ }).waitFor();
  await page.evaluate(() => document.fonts.ready);
  people.push({ name, browser, page, session, rec: new Recorder(page, `multiplayer-${name}`) });
}
const [host, guest] = people;
await wait(host.page, 1500);
for (const p of people) await p.rec.open();
await wait(host.page, 300);

// Each phone says "still here" every 15 seconds, which the server expects within 30. On the slowed clock that is
// every 75 real seconds, and the server would treat the host as gone. Do it at the real rate while recording.
const here = setInterval(() => {
  sql`UPDATE game_players SET last_active_at = now() WHERE room_id IN (SELECT id FROM game_rooms WHERE created_by_user_id = ${host.session.user.id})`.catch(() => {});
}, 5000);

// Each shot starts and ends at the same moment on both phones
const start = () => { const from = Date.now() / 1000; for (const p of people) p.rec.shots.push({ from }); };
const stop = () => { const to = Date.now() / 1000; for (const p of people) p.rec.shots.at(-1).to = to; };
const type = (locator, text) => locator.pressSequentially(text, { delay: 110 * SLOW });

start(); // Host starts a room, the friend joins with the code
await wait(host.page, 900);
await tap(host.page, host.page.getByRole("button", { name: /Start New Game/ }));
await host.page.getByText(/Share invite link/i).first().waitFor();
await wait(host.page, 2000);
const [room] = await sql`SELECT room_code FROM game_rooms WHERE created_by_user_id = ${host.session.user.id} ORDER BY created_at DESC LIMIT 1`;
await tap(guest.page, guest.page.getByRole("button", { name: "Join a Game" }));
await wait(guest.page, 500);
await type(guest.page.getByLabel("Room Code"), room.room_code);
await tap(guest.page, guest.page.getByRole("button", { name: "Join", exact: true }));
await guest.page.getByText(/Waiting for the host/i).first().waitFor();
await wait(host.page, 2200);
stop();

const quick = host.page.getByRole("button", { name: /Quick \(5\)/ }).first();
if (await quick.count()) await quick.click();
const go = host.page.getByRole("button", { name: /Start Game/ }).first();
await go.scrollIntoViewIfNeeded();
await wait(host.page, 800);

start(); // The game starts on both phones; the friend answers first
await wait(host.page, 600);
await tap(host.page, go);
const box = (p) => p.page.getByRole("group", { name: "Answer input" }).getByRole("textbox");
await Promise.all(people.map((p) => box(p).waitFor({ timeout: 60_000 })));
await wait(host.page, 3200);

const [current] = await sql`SELECT current_character_id FROM game_rooms WHERE room_code = ${room.room_code}`;
const [character] = await sql`SELECT name FROM football_game_characters WHERE id::text = ${String(current.current_character_id)}`;
console.log("answer:", character.name);
for (const p of [guest, host]) {
  await tap(p.page, box(p), { before: 250 });
  await type(box(p), character.name);
  await wait(p.page, 350);
  await box(p).press("Enter");
  await wait(p.page, p === guest ? 1400 : 200);
}
await wait(host.page, 4200);
stop();

clearInterval(here);
for (const p of people) {
  await p.rec.close();
  publish(`multiplayer-${p.name}`, p.rec.join(path.join(OUT, `multiplayer-${p.name}.master.mp4`)), { still: 12 });
}
for (const p of people) await p.browser.close();
await sql.end();
