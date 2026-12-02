// Reports for the owner: Sam (the demo admin) picks this year and scrolls down to spend by month.
// The history behind it is made up for the recording (see README.md), and kept below the real total.
import path from "node:path";
import { BASE, device, glide, launch, OUT, publish, Recorder, signIn, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
await signIn(page, "sam");
await page.goto(`${BASE}/admin/spend`);
await page.getByRole("heading", { name: "Reports" }).waitFor();
await page.getByText("Approved spend").first().waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

const rec = new Recorder(page, "reports");
await rec.open();
await wait(page, 300);

rec.start();
await wait(page, 2400);
await tap(page, page.getByRole("button", { name: /This month/ }).first());
await wait(page, 1200);
await tap(page, page.getByText("This year", { exact: true }).first());
await wait(page, 2600);
await glide(page, page.getByRole("heading", { name: /Approved spend by/ }), { gap: 24, ms: 900 });
await wait(page, 2800);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", [...new Set(blocked)]);
publish("reports", rec.join(path.join(OUT, "reports.master.mp4")), { still: Number(process.env.SO_STILL ?? 1) });
await browser.close();
