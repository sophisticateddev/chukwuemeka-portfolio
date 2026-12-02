// Swipe to approve: Mark, an authorizer, opens Approvals with three orders waiting and swipes one right.
import path from "node:path";
import { BASE, device, launch, OUT, publish, Recorder, signIn, SLOW, swipe, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
await signIn(page, "mark");
await page.goto(`${BASE}/approvals`);
const card = (text) => page.locator("li", { hasText: text }).first();
await card("Copper pipe").waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

const rec = new Recorder(page, "approve");
await rec.open();
await wait(page, 300);

rec.start();
await wait(page, 3000); // read the queue: who, what, how much, which site, by when
// On the card's words, not its buttons, so it reads as a swipe and not a tap
await swipe(page, card("Copper pipe").locator("a").first(), 0.55, { ms: 650, linger: 450 });
await page.getByRole("status").filter({ hasText: "Approved" }).waitFor();
await wait(page, 2800); // the card goes and "Approved £186 for Priya" offers Undo
rec.stop();
// Undo stays for 6.5s. The approval is sent when it goes, and only then does the Approvals badge drop from 3 to 2.
// The wait is cut, and the clip ends on the right count rather than a wrong one.
await page.getByRole("status").filter({ hasText: "Approved" }).waitFor({ state: "hidden", timeout: 120000 });
rec.start(0.6 * SLOW); // from just before Undo goes
await wait(page, 2200);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", [...new Set(blocked)]);
publish("approve", rec.join(path.join(OUT, "approve.master.mp4")), { still: Number(process.env.SO_STILL ?? 1.5) });
await browser.close();
