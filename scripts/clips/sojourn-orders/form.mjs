// Add if you like: the extras sit in one card under the questions, each row opening its own sheet. Dave adds a note.
import path from "node:path";
import { BASE, device, glide, launch, OUT, publish, Recorder, signIn, tap, type, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
await signIn(page, "dave");
await page.goto(`${BASE}/new`);
await page.getByRole("group", { name: "Order again" }).getByRole("button", { name: /cement/ }).click();
await page.getByRole("button", { name: /^What's it for\?/ }).click();
await page.getByRole("listbox", { name: "What's it for?" }).getByRole("option", { name: "Materials", exact: true }).click();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1200);

const rec = new Recorder(page, "form");
await rec.open();
await wait(page, 300);

rec.start();
await wait(page, 1800);
const extras = page.getByRole("region", { name: "Add if you like" });
await glide(page, extras, { gap: 90, ms: 900 });
await wait(page, 2200); // priority, a photo of the quote, a note
await tap(page, extras.getByRole("button", { name: /^Note/ }));
await page.getByLabel("Anything the approver should know?").waitFor();
await wait(page, 900);
await type(page, page.getByLabel("Anything the approver should know?"), "Leave by the site cabin, please");
await wait(page, 900);
await tap(page, page.getByRole("button", { name: "Done" }));
await wait(page, 2600); // the note shows in its row
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", [...new Set(blocked)]);
publish("form", rec.join(path.join(OUT, "form.master.mp4")), { still: Number(process.env.SO_STILL ?? 1) });
await browser.close();
