// Who approves it: as Dave types a cost, New order says what will happen. Under the auto-approve limit it's
// approved straight away; above it, it goes to whoever's limit covers it (Mark approves up to £2,000 in the demo).
import path from "node:path";
import { BASE, device, launch, OUT, publish, Recorder, signIn, type, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
await signIn(page, "dave");
await page.goto(`${BASE}/new`);
await page.getByLabel("What do you need?").fill("Scaffold tower hire");
await page.getByRole("button", { name: /^What's it for\?/ }).click();
await page.getByRole("listbox", { name: "What's it for?" }).getByRole("option", { name: "Plant & equipment hire", exact: true }).click();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1200);
const cost = page.getByLabel("Estimated cost");
const says = (text) => page.getByText(text).first().waitFor();

const rec = new Recorder(page, "route");
await rec.open();
await wait(page, 300);

rec.start();
await wait(page, 1500);
await type(page, cost, "40");
await says("Approved straight away");
await wait(page, 2600);
await type(page, cost, "420");
await says("Goes to Sam or Mark for approval");
await wait(page, 2600);
await type(page, cost, "3000");
await says(/^Goes to Sam for approval/);
await wait(page, 3000);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", [...new Set(blocked)]);
publish("route", rec.join(path.join(OUT, "route.master.mp4")), { still: Number(process.env.SO_STILL ?? 6) });
await browser.close();
