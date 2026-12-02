// Deliveries: Dave sees what's overdue and what's due today, and marks the cement as arrived with one tap.
import path from "node:path";
import { BASE, device, launch, OUT, publish, Recorder, signIn, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
await signIn(page, "dave");
await page.goto(`${BASE}/deliveries`);
const cement = page.locator("li", { hasText: "20 bags of cement" }).first();
await cement.waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

const rec = new Recorder(page, "deliveries");
await rec.open();
await wait(page, 300);

rec.start();
await wait(page, 2800); // overdue first, then today
await tap(page, cement.getByRole("button", { name: /^Mark 20 bags of cement as/ }));
await wait(page, 4200);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", [...new Set(blocked)]);
publish("deliveries", rec.join(path.join(OUT, "deliveries.master.mp4")), { still: Number(process.env.SO_STILL ?? 1) });
await browser.close();
