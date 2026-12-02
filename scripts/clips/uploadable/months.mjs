// Every month, in order: statements with messy names are sorted by month, and a missing month is shown, then added.
import path from "node:path";
import { BASE, device, launch, OUT, publish, Recorder, statement, tap, wait, noteClears } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
const first = ["Feb-23 statement.pdf", "Bank statement 28.03.2023.pdf", "eStatement May 2023.pdf", "06_2023_statement.pdf"].map(statement);
const april = statement("Statement_2023-04.pdf");
const button = (name) => page.getByRole("button", { name, exact: true }).last();

await page.goto(`${BASE}/app`);
await page.getByText("Where are these documents going?").waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);
const rec = new Recorder(page, "months");
await rec.open();
await wait(page, 300);

const add = async (files, label) => {
  const picker = page.waitForEvent("filechooser");
  await tap(page, label);
  (await picker).setFiles(files);
};

rec.start(); // Four statements with different names are added
await wait(page, 1500);
await add(first, button("Add files"));
rec.stop();
await button("Looks right").waitFor();
await noteClears(page);

rec.start(); // Sorted by month → one month is missing → add it
await wait(page, 2200);
await tap(page, button("Looks right"));
await page.getByText(/Missing Apr 2023/).waitFor();
await wait(page, 3600);
await add(april, button("Add files"));
rec.stop();
await button("Looks right").waitFor();
await noteClears(page);
rec.start(0.4); // The new statement is checked → every month is there
await wait(page, 1500);
await tap(page, button("Looks right"));
await page.getByText("No months missing").waitFor();
await wait(page, 3400);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", blocked);
publish("months", rec.join(path.join(OUT, "months.master.mp4")), { still: Number(process.env.UP_STILL ?? 99) });
await browser.close();
