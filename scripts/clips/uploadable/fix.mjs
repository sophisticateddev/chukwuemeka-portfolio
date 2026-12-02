// Fix a rejected PDF: a statement locked with a password is opened with it, and comes out ready to upload.
import path from "node:path";
import { APP_DIR, BASE, device, launch, noteClears, OUT, publish, Recorder, tap, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser);
// The product's own test file (locked with the password "secret"), copied under a plainer name
const locked = path.join(APP_DIR, "clipfiles/Bank statement (locked).pdf");

await page.goto(`${BASE}/app?task=fix`);
await page.getByText("Fix a rejected PDF").first().waitFor();
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);
const rec = new Recorder(page, "fix");
await rec.open();
await wait(page, 300);

rec.start(); // Choose the locked file → the app asks for its password
await wait(page, 1500);
const picker = page.waitForEvent("filechooser");
await tap(page, page.getByRole("button", { name: /Choose PDFs/ }));
(await picker).setFiles(locked);
rec.stop();
await page.getByLabel(/Password for/).waitFor();
await noteClears(page); // the "Added" note

rec.start(0.4); // The app asks for the password; typed, unlocked
await wait(page, 2000);
await tap(page, page.getByLabel(/Password for/));
await page.keyboard.type("secret", { delay: 180 * 5 }); // slowed with the page
await wait(page, 700);
await tap(page, page.getByRole("button", { name: "Unlock", exact: true }));
await page.getByText("Your PDF is ready").waitFor();
await wait(page, 3200); // read: fits, no password
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", blocked);
publish("fix", rec.join(path.join(OUT, "fix.master.mp4")), { still: Number(process.env.UP_STILL ?? 7) });
await browser.close();
