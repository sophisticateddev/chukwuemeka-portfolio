// Fits the limit: choose Canada IRCC, add two statements, check the months, make the PDF and see that it fits.
import path from "node:path";
import { BASE, device, glide, launch, OUT, publish, Recorder, statement, tap, wait, noteClears } from "./lib.mjs";

const browser = await launch();
// A returning visitor whose last destination was a different one, so choosing Canada changes the limit.
const { page, blocked } = await device(browser, { storage: { "uploadable:preset": "immiaccount" } });
// Two statements. With three, the app warns the file "will probably turn black and white" and then keeps colour.
const files = ["eStatement Jan 2024.pdf", "02_2024_statement.pdf"].map(statement);
const button = (name) => page.getByRole("button", { name, exact: true }).last();

await page.goto(`${BASE}/app`);
// A returning visitor lands on the documents step, so the clip starts back at the destinations.
await page.getByRole("radio", { name: "Destination", exact: true }).click();
await page.getByText("Where are these documents going?").waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

const rec = new Recorder(page, "fits");
await rec.open();
await wait(page, 300);

rec.start(); // Destination → add files
await wait(page, 1100);
await tap(page, page.getByRole("radio", { name: /^Canada IRCC 4 MB/ }));
await wait(page, 1500); // the limit changes to 4 MB
// The system's file picker can't be filmed: the finger taps "Add files" and the files are handed over.
const picker = page.waitForEvent("filechooser");
await tap(page, button("Add files"));
const chooser = await picker;
rec.stop();
await chooser.setFiles(files);
await button("Looks right").waitFor();
await noteClears(page);

rec.start(); // Sorted by month → coverage → ready to make
await wait(page, 1700);
await tap(page, button("Looks right"));
await page.getByText("No months missing").waitFor();
await wait(page, 2500);
await tap(page, button("Continue"));
await button("Make my PDF").waitFor();
await wait(page, 1500);
await tap(page, button("Make my PDF"));
await wait(page, 500);
rec.stop();

// The build takes a few real seconds, which the sped-up video would misstate, so the wait is cut out:
// the next shot starts a moment before the result appears.
await button("Save PDF").waitFor({ timeout: 180000 });
rec.start(0.5); // Result → checks
await wait(page, 3600);
await glide(page, page.getByText("Checks for IRCC").filter({ visible: true }).last(), { gap: 150 });
await wait(page, 2400);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", blocked);
publish("fits", rec.join(path.join(OUT, "fits.master.mp4")), { still: Number(process.env.UP_STILL ?? 15) });
await browser.close();
