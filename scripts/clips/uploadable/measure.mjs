// Real results for the playable part of the case study: the same test statements, built for each destination
// by the app itself, saved to results.json (copy changes into components/case-study/playable/fit-data.ts),
// with pictures of each kind of first page.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { BASE, ffmpeg, launch, OUT, statement } from "./lib.mjs";

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
const FILES = (process.env.UP_FILES ?? "eStatement Jan 2024.pdf").split(",");
const IDS = ["ircc-4mb", "immiaccount", "uk-visa", "us-nvc", "uscis", "schengen", "mortgage-rental", "custom"];
// "Your own limit", set small enough to show what happens when colour can't be kept
const CUSTOM_MB = process.env.UP_CUSTOM ?? "0.5";
const PICTURES = { "ircc-4mb": "smaller", "us-nvc": "tight", uscis: "original", custom: "bw" };
const images = path.join(ROOT, "public/images/work/uploadable/results");
mkdirSync(images, { recursive: true });
mkdirSync(OUT, { recursive: true });

const browser = await launch();
const results = [];
for (const id of IDS) {
  // Normal speed: nothing is filmed here
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block", locale: "en-GB" });
  await context.route("**/*", (route) => {
    const url = new URL(route.request().url());
    return url.hostname === "localhost" || ["data:", "blob:"].includes(url.protocol) ? route.continue() : route.abort();
  });
  const page = await context.newPage();
  const button = (name) => page.getByRole("button", { name, exact: true }).last();
  await page.goto(`${BASE}/app?preset=${id}`);
  await page.locator("input[type=file]").first().setInputFiles(FILES.map(statement));
  await button("Looks right").or(button("Continue")).first().waitFor();
  if (await button("Looks right").count()) await button("Looks right").click();
  if (id === "custom") {
    await page.getByRole("radio", { name: "Destination", exact: true }).click();
    await page.getByRole("textbox", { name: /limit/i }).or(page.getByRole("spinbutton", { name: /limit/i })).first().fill(CUSTOM_MB);
    await page.keyboard.press("Tab");
  }
  await button("Continue").click();
  if (id === "custom" && !(await button("Make my PDF").count())) await button("Continue").click();
  await button("Make my PDF").waitFor();
  const warning = (await page.getByText(/probably turn black/).allInnerTexts())[0] ?? null;
  await button("Make my PDF").click();
  const result = page.locator("[class*=_result_]").first();
  await result.locator("img").waitFor({ timeout: 180000 });
  await page.waitForTimeout(5000); // the "Added" note clears
  const text = await result.innerText();
  const shot = path.join(OUT, `result-${id}.png`);
  await result.locator("img").screenshot({ path: shot });
  // One picture for each distinct result: the others look the same
  if (PICTURES[id]) ffmpeg(["-i", shot, "-q:v", "3", path.join(images, `${PICTURES[id]}.jpg`)]);
  const destination = (await page.getByRole("button", { name: /^Destination:/ }).getAttribute("aria-label")) ?? "";
  results.push({ id, destination, warning, text: text.split("\n").map((l) => l.trim()).filter(Boolean) });
  console.log(id, JSON.stringify(results.at(-1)));
  await context.close();
}
writeFileSync(path.join(OUT, "results.json"), JSON.stringify({ files: FILES, results }, null, 2));
await browser.close();
