// Fresh stills of the current app for the Full story's web and phone sections (not clips: nothing moves in them).
import { fileURLToPath } from "node:url";
import path from "node:path";
import { BASE, ffmpeg, launch, noteClears, OUT, statement } from "./lib.mjs";

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
const DIR = path.join(ROOT, "public/images/work/uploadable");
const browser = await launch();

async function page(width, height, theme) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: width < 700, hasTouch: width < 700, colorScheme: theme, locale: "en-GB", serviceWorkers: "block" });
  await context.route("**/*", (route) => {
    const url = new URL(route.request().url());
    return url.hostname === "localhost" || ["data:", "blob:"].includes(url.protocol) ? route.continue() : route.abort();
  });
  return context.newPage();
}
const save = async (p, name, { fullPage = false, width } = {}) => {
  const png = path.join(OUT, `${name}.png`);
  await p.screenshot({ path: png, fullPage });
  ffmpeg(["-i", png, ...(width ? ["-vf", `scale=${width}:-2:flags=lanczos`] : []), "-q:v", "3", path.join(DIR, `${name}.jpg`)]);
  console.log("saved", name);
};
const button = (p, name) => p.getByRole("button", { name, exact: true }).last();
const nine = ["eStatement Jan 2024.pdf", "02_2024_statement.pdf", "Current Account March 2024.pdf", "stmt-202404.pdf", "Jun-24 statement.pdf", "Bank statement 28.07.2024.pdf", "Statement_2024-08.pdf", "eStatement Sep 2024.pdf", "10_2024_statement.pdf"].map(statement);

// Web
let p = await page(1440, 900, "light");
await p.goto(`${BASE}/`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
await save(p, "home-desktop", { width: 2400 });
await p.goto(`${BASE}/for-consultants`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
await save(p, "advisers-desktop", { width: 2400 });
await p.context().close();

p = await page(1280, 800, "dark");
await p.goto(`${BASE}/app`);
await p.locator("input[type=file]").first().setInputFiles(nine);
await button(p, "Looks right").waitFor({ timeout: 120000 });
await button(p, "Looks right").click();
await p.getByText(/Missing May 2024/).waitFor();
await noteClears(p).catch(() => {});
await p.waitForTimeout(2000);
await save(p, "documents-dark", { width: 2400 });
await p.context().close();

// Phone
p = await page(390, 844, "light");
await p.goto(`${BASE}/`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
await save(p, "home-mobile");
await p.goto(`${BASE}/app`); await p.getByText("Where are these documents going?").waitFor(); await p.waitForTimeout(500);
await p.getByRole("radio", { name: /^Canada IRCC 4 MB/ }).click(); await p.waitForTimeout(600);
await save(p, "app-start-mobile");
await p.context().close();

p = await page(390, 844, "light");
await p.goto(`${BASE}/app`);
await p.getByRole("radio", { name: /^Canada IRCC 4 MB/ }).click();
await p.locator("input[type=file]").first().setInputFiles(["eStatement Jan 2024.pdf", "02_2024_statement.pdf"].map(statement));
await button(p, "Looks right").waitFor({ timeout: 120000 });
await button(p, "Looks right").click(); await button(p, "Continue").click();
await button(p, "Make my PDF").click();
await button(p, "Save PDF").waitFor({ timeout: 180000 });
await p.waitForTimeout(5000);
// Bring the result to the top of the app's own scrolling area
// The live app also scrolls the whole page here (found 1 Dec 2026), hiding its header, so the page goes back to the top
await p.evaluate(() => {
  document.querySelector("[class*=_result_]")?.scrollIntoView({ block: "start" });
  scrollTo(0, 0);
});
await p.waitForTimeout(600);
await save(p, "export-light");
await p.context().close();

p = await page(390, 844, "dark");
await p.goto(`${BASE}/canada-ircc`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
await save(p, "ircc-mobile-dark");
await p.context().close();
await browser.close();
