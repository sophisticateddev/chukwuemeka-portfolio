// The case study's cover (and, cropped from it, the link-preview image): the app on a wide window with the phone
// result on top, in the product's own light theme, drawn in a browser so every curved edge is anti-aliased.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import path from "node:path";
import { BASE, ffmpeg, launch, noteClears, OUT, statement } from "./lib.mjs";

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
const DIR = path.join(ROOT, "public/images/work/uploadable");
const browser = await launch();

// The window: nine statements in month order, with May missing
const shot = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, colorScheme: "light", locale: "en-GB", serviceWorkers: "block" });
await shot.route("**/*", (r) => (new URL(r.request().url()).hostname === "localhost" ? r.continue() : r.abort()));
const p = await shot.newPage();
await p.goto(`${BASE}/app`);
await p.locator("input[type=file]").first().setInputFiles(["eStatement Jan 2024.pdf", "02_2024_statement.pdf", "Current Account March 2024.pdf", "stmt-202404.pdf", "Jun-24 statement.pdf", "Bank statement 28.07.2024.pdf", "Statement_2024-08.pdf", "eStatement Sep 2024.pdf", "10_2024_statement.pdf"].map(statement));
await p.getByRole("button", { name: "Looks right", exact: true }).last().waitFor({ timeout: 120000 });
await p.getByRole("button", { name: "Looks right", exact: true }).last().click();
await p.getByText(/Missing May 2024/).waitFor();
await noteClears(p).catch(() => {});
await p.getByRole("button", { name: /Mar 2024/ }).first().click();
await p.waitForTimeout(3500);
await p.mouse.move(2, 2);
const windowPng = path.join(OUT, "cover-window.png");
await p.screenshot({ path: windowPng });
await shot.close();

const url = (file) => `data:image/${file.endsWith("png") ? "png" : "jpeg"};base64,${readFileSync(file).toString("base64")}`;
const page = await (await browser.newContext({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 2 })).newPage();
await page.setContent(`<!doctype html><style>
  *{box-sizing:border-box;margin:0}
  body{width:1200px;height:750px;background:#E9F0FA;position:relative;overflow:hidden}
  .win{position:absolute;left:50px;top:100px;width:880px;height:550px;border-radius:20px;overflow:hidden;border:1px solid rgba(60,66,82,.22);background:#f5f6f8}
  .win img{width:100%;height:100%;display:block}
  .phone{position:absolute;left:890px;top:150px;width:277px;height:579px;border-radius:58px;background:#050506;padding:9px;outline:2px solid rgba(255,255,255,.85);outline-offset:0}
  .phone .screen{width:100%;height:100%;border-radius:49px;overflow:hidden;background:#f5f6f8}
  .phone img{width:100%;height:100%;display:block}
</style><div class="win"><img src="${url(windowPng)}"></div><div class="phone"><div class="screen"><img src="${url(path.join(DIR, "export-light.jpg"))}"></div></div>`);
const png = path.join(OUT, "cover.png");
await page.screenshot({ path: png });
ffmpeg(["-i", png, "-q:v", "2", path.join(DIR, "cover.jpg")]);
// The link preview is the cover filled into 1200 x 630 from the top edge, as scripts/og-images.py does
ffmpeg(["-i", png, "-vf", "scale=1200:-2:flags=lanczos,crop=1200:630:0:0", "-q:v", "3", path.join(ROOT, "public/og/work/uploadable.jpg")]);
console.log("cover and link preview written");
await browser.close();
