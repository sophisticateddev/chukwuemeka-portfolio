// Send to my adviser: a client opens their adviser's link, adds files and sends them locked; the adviser's inbox
// (a second phone, on the same clock) shows them. The adviser made the link and the inbox beforehand, off camera.
import { createRequire } from "node:module";
import path from "node:path";
import { APP_DIR, BASE, device, launch, OUT, publish, Recorder, tap, wait, noteClears } from "./lib.mjs";

const { PDFDocument, StandardFonts } = createRequire(path.join(APP_DIR, "package.json"))("pdf-lib");
/** A one-page PDF of made-up text, small enough to send in a moment */
async function pdf(name, lines) {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595, 842]);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  lines.forEach((text, i) => page.drawText(text, { x: 50, y: 780 - i * 22, size: 12, font }));
  return { name, mimeType: "application/pdf", buffer: Buffer.from(await doc.save()) };
}

const browser = await launch();
const adviser = await device(browser, { realDate: true });
const client = await device(browser);
const [a, c] = [adviser.page, client.page];

// Off camera: the adviser sets up an inbox once and makes a link for a client.
await a.goto(`${BASE}/for-consultants/link`);
await a.getByLabel("Your name or firm (optional)").fill("Example Advisers");
await a.getByLabel("Months of bank statements (optional)").fill("2");
await a.getByLabel("Other documents (optional)").fill("Passport, Payslips");
await a.getByRole("radio", { name: "Into my locked inbox" }).click();
await a.getByRole("button", { name: "Set up my inbox" }).click();
await a.getByLabel("A note for this client (optional)").fill("Client file 123");
const link = await a.getByLabel("The link", { exact: true }).inputValue();
await a.goto(`${BASE}/inbox`);
await a.getByText("No files yet").waitFor();
await c.goto(link);
await c.getByRole("region", { name: /needs \d+ things? from you/ }).waitFor();
await Promise.all([a, c].map((p) => p.evaluate(() => document.fonts.ready)));
await wait(c, 1500);

const files = [
  await pdf("Statement Jun 2025.pdf", ["Example Bank", "Statement, June 2025"]),
  await pdf("Statement Jul 2025.pdf", ["Example Bank", "Statement, July 2025"]),
  await pdf("Passport.pdf", ["Example passport"]),
];
const ra = new Recorder(a, "adviser-inbox"), rc = new Recorder(c, "adviser-client");
await Promise.all([ra.open(), rc.open()]);
await wait(c, 300);
// Both phones are cut at the same moments, so they stay in step
const start = (earlier = 0) => { rc.start(earlier); ra.shots.push(rc.shots.at(-1)); };
const stop = () => rc.stop();

start(); // The client adds their files
await wait(c, 2200);
const picker = c.waitForEvent("filechooser");
await tap(c, c.getByRole("button", { name: /Add more files|Add your documents/ }).first());
(await picker).setFiles(files);
stop();
await c.getByRole("button", { name: "Looks right" }).waitFor();
await noteClears(c);

start(0.4); // Checks them, then on to sending
await wait(c, 1300);
await tap(c, c.getByRole("button", { name: "Looks right" }));
await wait(c, 2200); // "All added" and the ticks
await tap(c, c.getByRole("region", { name: "Save" }).getByRole("button", { name: "Next: check your files" }));
stop();
await c.getByTestId("send-box").waitFor({ timeout: 90000 });
await c.waitForTimeout(1500);

start(0.4); // Ticks that they know who it's from, and sends
await wait(c, 2600);
await tap(c, c.getByLabel("I know who made this link and want to send them my files"));
await wait(c, 800);
await tap(c, c.getByRole("button", { name: /^Send \d+ files? to Example Advisers$/ }));
stop();
await c.getByTestId("sent").waitFor({ timeout: 60000 });
await c.waitForTimeout(1500);

start(0.4); // Sent. The adviser checks the inbox and opens the message
await wait(c, 2600);
await tap(a, a.getByRole("button", { name: "Check now" }).or(a.getByText("Check now")).first());
await a.getByTestId("message").waitFor({ timeout: 30000 });
await wait(a, 2000);
await tap(a, a.getByTestId("message"));
await wait(a, 3600);
stop();

await Promise.all([ra.close(), rc.close()]);
for (const x of [adviser, client]) if (x.blocked.length) console.log("blocked requests:", x.blocked);
publish("adviser-client", rc.join(path.join(OUT, "adviser-client.master.mp4")), { still: 99 });
publish("adviser-inbox", ra.join(path.join(OUT, "adviser-inbox.master.mp4")), { still: 99 });
await browser.close();
