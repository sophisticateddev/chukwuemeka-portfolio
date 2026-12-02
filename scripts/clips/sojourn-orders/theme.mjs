// Light and dark: Home switching with the phone's own setting. Dark mode is built on Sojourn's navy.
import path from "node:path";
import { device, launch, OUT, publish, Recorder, signIn, wait } from "./lib.mjs";

const browser = await launch();
const { page, blocked } = await device(browser, { theme: "light" });
await signIn(page, "dave");
await page.evaluate(() => document.fonts.ready);
await wait(page, 1500);

const rec = new Recorder(page, "theme");
await rec.open();
await wait(page, 300);

rec.start();
await wait(page, 2200);
await page.emulateMedia({ colorScheme: "dark" });
await wait(page, 3200);
await page.emulateMedia({ colorScheme: "light" });
await wait(page, 2200);
rec.stop();

await rec.close();
if (blocked.length) console.log("blocked requests:", [...new Set(blocked)]);
publish("theme", rec.join(path.join(OUT, "theme.master.mp4")), { still: 0.5 });
await browser.close();
