// Swipe left to reject: the card goes back while a sheet asks why, with the app's own reasons.
import path from "node:path";
import { BASE, device, launch, OUT, publish, Recorder, signIn, swipe, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
await signIn(page, "mark");
await page.goto(`${BASE}/approvals`);
const card = page.locator("li", { hasText: "Trade white emulsion" }).first();
await card.waitFor();
await card.scrollIntoViewIfNeeded();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

const rec = new Recorder(page, "reject");
await rec.open();
await wait(page, 300);

rec.start();
await wait(page, 2200);
await swipe(page, card.locator("a").first(), -0.55, { ms: 650, linger: 450 });
await page.getByRole("heading", { name: "Reject this order" }).waitFor();
await wait(page, 1800);
await tap(page, page.getByText("Get another quote", { exact: true }).first());
await wait(page, 1000);
await tap(page, page.getByRole("button", { name: "Reject order" }));
await page.getByText("Rejected. They've been told why.").waitFor();
await wait(page, 3000);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", [...new Set(blocked)]);
publish("reject", rec.join(path.join(OUT, "reject.master.mp4")), { still: Number(process.env.SO_STILL ?? 1) });
await browser.close();
