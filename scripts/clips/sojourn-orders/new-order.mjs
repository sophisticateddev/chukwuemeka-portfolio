// New order: Dave, on site, taps a recent order to fill the form, says what it's for and sends it for approval.
import path from "node:path";
import { BASE, device, launch, OUT, publish, Recorder, signIn, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
await signIn(page, "dave");
await page.goto(`${BASE}/new`);
const again = page.getByRole("group", { name: "Order again" }).getByRole("button", { name: /cement/ });
await again.waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

const rec = new Recorder(page, "new-order");
await rec.open();
await wait(page, 300);

rec.start();
await wait(page, 2200); // the four questions, with recent orders one tap away
await tap(page, again);
await wait(page, 2200); // item, cost, collection, site and supplier filled in
await tap(page, page.getByRole("button", { name: /^What's it for\?/ }));
await page.getByRole("listbox", { name: "What's it for?" }).waitFor();
await wait(page, 1200);
await tap(page, page.getByRole("listbox", { name: "What's it for?" }).getByRole("option", { name: "Materials", exact: true }));
await wait(page, 1500);
await tap(page, page.getByRole("button", { name: "Send for approval" }));
await page.getByRole("heading", { name: /cement/ }).waitFor();
await wait(page, 3800); // the order: PO number, who it's waiting for
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", [...new Set(blocked)]);
publish("new-order", rec.join(path.join(OUT, "new-order.master.mp4")), { still: Number(process.env.SO_STILL ?? 1) });
await browser.close();
