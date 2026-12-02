// The app lock: Mark, an approver, comes back after more than 30 minutes and unlocks with his PIN.
// "Away" is set off camera: the app's last-seen time is moved back, then the page is told it's visible again, as
// when someone returns to the app.
import path from "node:path";
import { BASE, device, launch, OUT, PIN, publish, Recorder, signIn, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
await signIn(page, "mark");
await page.goto(`${BASE}/approvals`);
await page.locator("li", { hasText: "Copper pipe" }).first().waitFor();
await page.evaluate(() => {
  localStorage.setItem("sojourn:lock:last-seen", "1");
  document.dispatchEvent(new Event("visibilitychange"));
});
await page.getByRole("button", { name: "1", exact: true }).waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1200);

const rec = new Recorder(page, "lock");
await rec.open();
await wait(page, 300);

rec.start();
await wait(page, 2200);
for (const d of PIN) await tap(page, page.getByRole("button", { name: d, exact: true }), { before: 180 });
await page.locator("li", { hasText: "Copper pipe" }).first().waitFor();
await wait(page, 2800);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", [...new Set(blocked)]);
publish("lock", rec.join(path.join(OUT, "lock.master.mp4")), { still: Number(process.env.SO_STILL ?? 1) });
await browser.close();
