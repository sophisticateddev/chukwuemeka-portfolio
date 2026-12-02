// Ask and approve, on two phones on one clock: Dave sends an order from site, it arrives on Mark's Approvals,
// Mark swipes it right, and Dave's order turns Approved. Dave's form is filled in off camera.
import path from "node:path";
import { BASE, device, launch, OUT, publish, Recorder, signIn, SLOW, swipe, tap, wait } from "./lib.mjs";

const browser = await launch();
const staff = await device(browser), approver = await device(browser);
const [d, m] = [staff.page, approver.page];
await signIn(d, "dave");
await signIn(m, "mark");

// Off camera: a recent order fills the form, then a different item and cost
await d.goto(`${BASE}/new`);
await d.getByRole("group", { name: "Order again" }).getByRole("button", { name: /cement/ }).click();
await d.getByLabel("What do you need?").fill("Timber 47×100 ×30");
await d.getByLabel("Estimated cost").fill("285");
await d.getByRole("button", { name: /^What's it for\?/ }).click();
await d.getByRole("listbox", { name: "What's it for?" }).getByRole("option", { name: "Materials", exact: true }).click();
await m.goto(`${BASE}/approvals`);
await m.locator("li", { hasText: "Copper pipe" }).first().waitFor();
await Promise.all([d, m].map((p) => p.evaluate(() => document.fonts.ready)));
await wait(d, 1500);

const rd = new Recorder(d, "pair-staff"), rm = new Recorder(m, "pair-approver");
await Promise.all([rd.open(), rm.open()]);
await wait(d, 300);
// Both phones are cut at the same moments, so they stay in step
const start = (earlier = 0) => { rd.start(earlier); rm.shots.push(rd.shots.at(-1)); };
const stop = () => rd.stop();

start();
await wait(d, 1800);
await tap(d, d.getByRole("button", { name: "Send for approval" }));
await d.getByRole("heading", { name: /Timber/ }).waitFor();
const card = m.locator("li", { hasText: "Timber" }).first();
await card.waitFor({ timeout: 120000 }); // arrives on Mark's phone
await wait(m, 2600);
await swipe(m, card.locator("a").first(), 0.55, { ms: 650, linger: 450 });
await m.getByRole("status").filter({ hasText: "Approved" }).waitFor();
await wait(m, 2400);
stop();
// Undo stays 6.5s and the approval is sent when it goes: that wait is cut
await m.getByRole("status").filter({ hasText: "Approved" }).waitFor({ state: "hidden", timeout: 120000 });
start(0.4 * SLOW);
await d.getByText("Approved", { exact: true }).first().waitFor({ timeout: 120000 }); // Dave's order turns Approved
await wait(d, 3600);
stop();

await Promise.all([rd.close(), rm.close()]);
for (const x of [staff, approver]) if (x.blocked.length) console.log("blocked requests:", [...new Set(x.blocked)]);
publish("pair-staff", rd.join(path.join(OUT, "pair-staff.master.mp4")), { still: 99 });
publish("pair-approver", rm.join(path.join(OUT, "pair-approver.master.mp4")), { still: 99 });
await browser.close();
