// Full story hero on phones: from the home page's tools, combine two statements into one PDF under the limit.
import path from "node:path";
import { BASE, device, launch, noteClears, OUT, publish, Recorder, statement, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
const files = ["eStatement Jan 2024.pdf", "02_2024_statement.pdf"].map(statement);

await page.goto(`${BASE}/`);
await page.getByRole("link", { name: /Combine bank statements/ }).first().waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);
const rec = new Recorder(page, "hero-phone");
await rec.open();
await wait(page, 300);

rec.start(); // The home page's tools → Combine bank statements → choose the statements
await wait(page, 2600);
await tap(page, page.getByRole("link", { name: /Combine bank statements/ }).first());
await page.getByRole("button", { name: /Choose statements/ }).waitFor();
await wait(page, 2200);
const picker = page.waitForEvent("filechooser");
await tap(page, page.getByRole("button", { name: /Choose statements/ }));
(await picker).setFiles(files);
rec.stop();
await page.getByText("Your PDF is ready").waitFor({ timeout: 180000 });
await noteClears(page);

rec.start(0.4); // One PDF that fits
await wait(page, 4200);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", blocked);
publish("hero-phone", rec.join(path.join(OUT, "hero-phone.master.mp4")), { still: 99 });
await browser.close();
