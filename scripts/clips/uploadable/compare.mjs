// Fit the limit you choose: a tight limit makes the pages black and white, the result says so, and "Look at it" compares.
import path from "node:path";
import { BASE, device, launch, noteClears, OUT, publish, Recorder, statement, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
const file = statement("eStatement Jan 2024.pdf");

await page.goto(`${BASE}/app?task=compress&preset=custom`);
await page.getByText("Compress to an upload limit").first().waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);
const rec = new Recorder(page, "compare");
await rec.open();
await wait(page, 300);

rec.start(); // A small limit is typed, and the statement is chosen
await wait(page, 1500);
const limit = page.getByRole("textbox").or(page.getByRole("spinbutton")).first();
await tap(page, limit);
await limit.fill("");
await page.keyboard.type("0.5", { delay: 200 * 5 });
await wait(page, 700);
const picker = page.waitForEvent("filechooser");
await tap(page, page.getByRole("button", { name: /Choose PDFs/ }));
(await picker).setFiles(file);
rec.stop();
await page.getByText("Your PDF is ready").waitFor({ timeout: 180000 });
await noteClears(page);

rec.start(0.4); // The result says what changed, then "Look at it" and "Compare"
await wait(page, 3400);
await tap(page, page.getByRole("button", { name: "Look at it", exact: true }));
await wait(page, 2600);
await tap(page, page.getByRole("button", { name: "Compare", exact: true }));
await wait(page, 3600);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", blocked);
publish("compare", rec.join(path.join(OUT, "compare.master.mp4")), { still: 99 });
await browser.close();
