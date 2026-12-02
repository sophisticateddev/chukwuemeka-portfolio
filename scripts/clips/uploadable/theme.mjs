// Light and dark: the same screen switching with the device's own setting.
import path from "node:path";
import { BASE, device, launch, OUT, publish, Recorder, statement, wait, noteClears } from "./lib.mjs";

const browser = await launch();
const { page, context, blocked } = await device(browser, { theme: "light" });
const button = (name) => page.getByRole("button", { name, exact: true }).last();

await page.goto(`${BASE}/app`);
await page.getByText("Where are these documents going?").waitFor();
await page.locator("input[type=file]").first().setInputFiles(["eStatement Jan 2024.pdf", "02_2024_statement.pdf", "Current Account March 2024.pdf"].map(statement));
await button("Looks right").waitFor();
await button("Looks right").click();
await page.getByText("No months missing").waitFor();
await noteClears(page);
await page.evaluate(() => document.fonts.ready);
await wait(page, 800);

const rec = new Recorder(page, "theme");
await rec.open();
await wait(page, 300);

rec.start(); // Light → dark → light, as the device's setting changes
await wait(page, 2200);
await page.emulateMedia({ colorScheme: "dark" });
await wait(page, 3200);
await page.emulateMedia({ colorScheme: "light" });
await wait(page, 2200);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", blocked);
publish("theme", rec.join(path.join(OUT, "theme.master.mp4")), { still: 0.5 });
await browser.close();
