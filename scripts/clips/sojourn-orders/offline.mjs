// No signal: Dave sends an order with no connection. It's saved on the phone and sends itself when the signal
// comes back, then it's on Home. The connection is really cut (the browser goes offline), nothing is drawn on top.
// Not filmed: Home while offline. In this copy (822bf94, Chromium, 2 Dec 2026) it kept the orders it had but didn't
// list the one "Waiting for signal", so the clip follows the app's own test (order-flow.spec.ts) instead.
import path from "node:path";
import { BASE, device, launch, OUT, publish, Recorder, signIn, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page, context, blocked } = await device(browser);
await signIn(page, "dave");
await page.goto(`${BASE}/new`);
const again = page.getByRole("group", { name: "Order again" }).getByRole("button", { name: /Scaffold boards/ });
await again.waitFor();
await again.click();
await page.getByRole("button", { name: /^What's it for\?/ }).click();
await page.getByRole("listbox", { name: "What's it for?" }).getByRole("option", { name: "Materials", exact: true }).click();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1200);

const rec = new Recorder(page, "offline");
await rec.open();
await wait(page, 300);

rec.start();
await wait(page, 1600);
await context.setOffline(true);
await wait(page, 2000); // the app notices there's no signal
await tap(page, page.getByRole("button", { name: /^Send/ }));
await page.getByRole("heading", { name: "Saved on your phone" }).waitFor();
await wait(page, 3600); // saved on the phone, and it says it will send itself
await context.setOffline(false);
await page.getByText("Your offline order was sent").waitFor({ timeout: 120000 });
await wait(page, 2600);
await tap(page, page.getByRole("button", { name: "Back to home" }));
await page.getByRole("heading", { name: "Your orders" }).waitFor();
await wait(page, 3200); // on Home with the others
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", [...new Set(blocked)]);
publish("offline", rec.join(path.join(OUT, "offline.master.mp4")), { still: Number(process.env.SO_STILL ?? 1) });
await browser.close();
