// Fresh stills for the Full story's phone section, from the same local copy and demo data as the clips.
// Run with SO_SLOW=1 (nothing moves, so the page needn't be slowed).
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BASE, device, launch, PEOPLE, signIn } from "./lib.mjs";

const DIR = fileURLToPath(new URL("../../../public/images/work/sojourn-orders", import.meta.url));
const browser = await launch();
const settle = (page) => page.evaluate(() => document.fonts.ready).then(() => page.waitForTimeout(1200));
const shot = async (page, name) => {
  await settle(page);
  await page.screenshot({ path: path.join(DIR, `${name}.jpg`), type: "jpeg", quality: 82 });
  console.log(name);
};

// Site staff: sign-in, the first-time tips, New order, suggestions, Home and an approved order
{
  const { page } = await device(browser);
  await page.goto(`${BASE}/signin`);
  await page.getByLabel("Your mobile number").fill(PEOPLE.dave);
  await shot(page, "signin");
  await page.getByRole("button", { name: "Text me a code" }).click();
  await page.getByLabel("Enter the code").fill("123456");
  await page.getByRole("button", { name: "Skip" }).waitFor();
  await shot(page, "tips");
  await page.getByRole("button", { name: "Skip" }).click();
  await page.getByRole("heading", { name: "Your orders" }).waitFor();
  await shot(page, "home");
  await page.goto(`${BASE}/new`);
  await page.getByRole("group", { name: "Order again" }).waitFor();
  await shot(page, "new-empty");
  await page.getByLabel("What do you need?").pressSequentially("tim", { delay: 80 });
  await page.waitForTimeout(1200);
  await shot(page, "new-suggest");
  await page.goto(`${BASE}/`);
  await page.getByRole("link", { name: /20 bags of cement/ }).first().click();
  await page.getByText("PO number").first().waitFor();
  await shot(page, "order");
  await page.context().close();
}

// An approver in dark mode
{
  const { page } = await device(browser, { theme: "dark" });
  await signIn(page, "mark");
  await page.goto(`${BASE}/approvals`);
  await page.locator("li", { hasText: "Copper pipe" }).first().waitFor();
  await shot(page, "approvals-dark");
  await page.context().close();
}

// The admin's People, grouped by role
{
  const { page } = await device(browser);
  await signIn(page, "sam");
  await page.goto(`${BASE}/admin/people`);
  await page.getByText("Authorizers").first().waitFor();
  await shot(page, "people");
  await page.context().close();
}
await browser.close();
