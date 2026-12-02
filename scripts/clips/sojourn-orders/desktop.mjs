// Phone to desktop: on a wide window the bottom bar becomes a sidebar. Sam (the demo admin) approves an order with
// its button, then opens Deliveries. Recorded at a narrow desktop width so the app fills the frame.
import path from "node:path";
import { BASE, device, launch, OUT, publish, Recorder, signIn, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser, { width: 1088, height: 680 });
await signIn(page, "sam");
await page.goto(`${BASE}/approvals`);
await page.locator("li", { hasText: "Copper pipe" }).first().waitFor();
await page.evaluate(() => document.fonts.ready);
await page.mouse.move(1080, 670);
await wait(page, 1500);
const nav = (name) => page.getByRole("navigation").getByRole("link", { name: new RegExp(`^${name}`) }).first();
// Click, then move the pointer out of the way so nothing looks hovered
const click = async (locator) => { await tap(page, locator); await page.mouse.move(1080, 670, { steps: 8 }); };

const rec = new Recorder(page, "desktop");
await rec.open();
await wait(page, 300);

rec.start();
await wait(page, 2600);
// On a desktop the buttons do what a swipe does
await click(page.locator("li", { hasText: "Copper pipe" }).first().getByRole("button", { name: /^Approve/ }));
await page.getByRole("status").filter({ hasText: "Approved" }).waitFor();
await wait(page, 2400);
// Leaving the screen sends the approval at once, so the badge drops to 2
await click(nav("Deliveries"));
await page.getByRole("heading", { name: "Deliveries" }).waitFor();
await wait(page, 3400);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", [...new Set(blocked)]);
publish("desktop", rec.join(path.join(OUT, "desktop.master.mp4")), { still: Number(process.env.SO_STILL ?? 1), width: 1600 });
await browser.close();
