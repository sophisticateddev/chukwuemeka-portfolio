// Fresh stills of the current game for the full story's Mobile and Web sections.
import { mkdirSync } from "node:fs";
import path from "node:path";
import { account, answerRows, answerTo, BADGES, BASE, device, ffmpeg, fresh, launch, league, OUT, regular, resetDaily, sql, STILLS, tap, wait } from "./lib.mjs";

const DIR = path.resolve(STILLS, "../screens");
mkdirSync(DIR, { recursive: true });
const browser = await launch();
let session = await account("Ada");
await league(session);
// After the league, so the streak shown is the one set here
await resetDaily(session.user.id, { streak: 4 });
// No pile of unread notifications from earlier recordings
await sql`DELETE FROM notifications WHERE user_id = ${session.user.id}`;
session = await fresh(session);
const storage = regular({ achievements: BADGES });

async function shot(page, name, ms = 3500) {
  await wait(page, ms);
  const png = path.join(OUT, `${name}.png`);
  await page.mouse.move(0, 0);
  await page.screenshot({ path: png });
  ffmpeg(["-i", png, "-q:v", "3", path.join(DIR, `${name}.jpg`)]);
  console.log(name, (await page.locator("body").innerText()).replace(/\n+/g, " | ").slice(0, 200));
}

for (const [width, height, kind, themes] of [[390, 844, "mobile", ["dark", "light"]], [1280, 800, "desktop", ["dark", "light"]]]) {
  for (const theme of themes) {
    const { page, context } = await device(browser, { session, theme, width, height, storage });
    const nav = async (name) => {
      const item = page.getByRole("button", { name: new RegExp(`^${name}`, "i") }).or(page.getByRole("link", { name: new RegExp(`^${name}`, "i") })).locator("visible=true").first();
      await item.click();
    };
    await page.goto(`${BASE}/play/bible`);
    await page.getByText("4 days in a row").waitFor();
    await shot(page, `map-${kind}-${theme}`);
    if (theme === "dark") {
      if (kind === "mobile") { await nav("league"); await shot(page, "league-mobile-dark"); }
      await nav("multiplayer"); await shot(page, `lobby-${kind}-dark`);
      if (kind === "mobile") await nav("more");
      await nav("achievements"); await shot(page, `achievements-${kind}-dark`);
      if (kind === "mobile") await nav("more");
      await nav("settings"); await shot(page, `settings-${kind}-dark`);
      await page.goto(`${BASE}/play/bible`);
    }
    await page.getByRole("button").filter({ hasText: /Learner I(?!I)/ }).first().click();
    await page.getByText(/^Question 1 of/).waitFor();
    await shot(page, `question-${kind}-${theme}`);
    await answerRows(page).filter({ hasText: (await answerTo(page)).answer }).first().click();
    await shot(page, `answer-${kind}-${theme}`, 2500);
    await context.close();
  }
}
await browser.close();
await sql.end();
