// Full story hero on desktop: choose where it's going, add statements, check the months, make the PDF, see it fit.
import path from "node:path";
import { BASE, device, glide, launch, noteClears, OUT, publish, Recorder, statement, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser, { theme: "light", width: 1088, height: 680 });
const files = ["Feb-23 statement.pdf", "Bank statement 28.03.2023.pdf"].map(statement);
const button = (name) => page.getByRole("button", { name, exact: true }).last();

await page.goto(`${BASE}/app`);
await page.getByText("Where are these documents going?").waitFor();
await page.mouse.move(2, 2);
await page.evaluate(() => document.fonts.ready);
await wait(page, 1200);
const rec = new Recorder(page, "hero");
await rec.open();
await wait(page, 300);

rec.start(); // Choose Canada IRCC → add the statements
await wait(page, 1600);
await tap(page, page.getByRole("radio", { name: /^Canada IRCC 4 MB/ }));
await page.mouse.move(2, 2);
await wait(page, 1300);
const picker = page.waitForEvent("filechooser");
await tap(page, button("Add files"));
(await picker).setFiles(files);
await page.mouse.move(2, 2);
rec.stop();
await button("Looks right").waitFor();
await noteClears(page);

rec.start(0.4); // Checked → documents → ready to make
await wait(page, 1500);
await tap(page, button("Looks right"));
await page.mouse.move(2, 2);
await page.getByText("No months missing").waitFor();
await wait(page, 2600);
await tap(page, button("Continue"));
await page.mouse.move(2, 2);
await button("Make my PDF").waitFor();
await wait(page, 2000);
await tap(page, button("Make my PDF"));
await page.mouse.move(2, 2);
await wait(page, 400);
rec.stop();
await button("Save PDF").waitFor({ timeout: 180000 });
rec.start(0.5); // Fits
await wait(page, 4400);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", blocked);
publish("hero", rec.join(path.join(OUT, "hero.master.mp4")), { still: 99, width: 1600 });
await browser.close();
