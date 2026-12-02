// Phone to desktop: on a wide window the documents screen becomes two panes. Open a statement, take out a page.
import path from "node:path";
import { BASE, device, launch, OUT, publish, Recorder, statement, tap, wait, noteClears } from "./lib.mjs";

const browser = await launch();
// About 1088px wide, so the product fills the frame
const { page, blocked } = await device(browser, { theme: "light", width: 1088, height: 680 });
const button = (name) => page.getByRole("button", { name, exact: true }).last();

await page.goto(`${BASE}/app`);
await page.getByText("Where are these documents going?").waitFor();
await page.locator("input[type=file]").first().setInputFiles(["Feb-23 statement.pdf", "Bank statement 28.03.2023.pdf", "Statement_2023-04.pdf"].map(statement));
await button("Looks right").waitFor();
await button("Looks right").click();
await page.getByText("No months missing").waitFor();
await noteClears(page);
// Open each statement once off camera, so its page pictures are ready, then go back to the first
for (const m of [/Mar 2023/, /Apr 2023/, /Feb 2023/]) {
  await page.getByRole("button", { name: m }).first().click();
  await page.waitForTimeout(2500);
}
await page.mouse.move(2, 2);
await page.evaluate(() => document.fonts.ready);
await wait(page, 800);

const rec = new Recorder(page, "desktop");
await rec.open();
await wait(page, 300);

rec.start(); // The first statement's pages, then another statement, then a page taken out
await wait(page, 2400);
await tap(page, page.getByRole("button", { name: /Mar 2023/ }).first());
await page.mouse.move(2, 2);
await wait(page, 2600);
await tap(page, page.getByRole("button", { name: /Page 4|^4$/ }).first().or(page.locator("[data-page], li").filter({ hasText: /^4$/ }).first()));
await page.mouse.move(2, 2);
await wait(page, 3200);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", blocked);
console.log(await page.locator("body").innerText().then((t) => t.match(/\d+ statements[^\n]*/)?.[0]));
publish("desktop", rec.join(path.join(OUT, "desktop.master.mp4")), { still: 99, width: 1600 });
await browser.close();
