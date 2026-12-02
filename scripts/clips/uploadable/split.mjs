// Rather than blur a page: a limit too small even for black and white offers to split the file into parts that each fit.
import path from "node:path";
import { BASE, device, launch, noteClears, OUT, publish, Recorder, statement, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
const file = statement("eStatement Jan 2024.pdf");

await page.goto(`${BASE}/app?task=compress&preset=custom`);
await page.getByText("Compress to an upload limit").first().waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);
const rec = new Recorder(page, "split");
await rec.open();
await wait(page, 300);

rec.start(); // A very small limit is typed, and the statement is chosen
await wait(page, 1300);
const limit = page.getByRole("textbox").or(page.getByRole("spinbutton")).first();
await tap(page, limit);
await limit.fill("");
await page.keyboard.type("0.1", { delay: 200 * 5 });
await wait(page, 700);
const picker = page.waitForEvent("filechooser");
await tap(page, page.getByRole("button", { name: /Choose PDFs/ }));
(await picker).setFiles(file);
rec.stop();
await page.getByText("Almost there").waitFor({ timeout: 180000 });
await noteClears(page);

rec.start(0.4); // "Almost there": it offers to split rather than blur, and does
await wait(page, 3600);
await tap(page, page.getByRole("button", { name: "Split into parts", exact: true }));
rec.stop();
await page.getByText(/Your 2 files are ready/).waitFor({ timeout: 180000 });
await noteClears(page);
rec.start(0.4);
await wait(page, 4200);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", blocked);
publish("split", rec.join(path.join(OUT, "split.master.mp4")), { still: 99 });
await browser.close();
