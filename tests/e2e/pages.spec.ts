import { expect, test } from "@playwright/test";
import { publicPages } from "./helpers";

// Every page loads, has the basic structure screen readers and search engines rely on,
// fits the screen without sideways scrolling, and runs without errors.
for (const path of publicPages) {
  test(`page ${path} loads cleanly`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main")).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
    expect(await page.title()).toContain("Speak Like a Leader");

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "page is wider than the screen").toBeLessThanOrEqual(0);

    // Every image has a text alternative (or is marked decorative).
    expect(await page.locator("img:not([alt])").count()).toBe(0);
    expect(errors).toEqual([]);
  });
}

test("unknown address shows the branded 404 page", async ({ page }) => {
  const res = await page.goto("/this-page-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
});

test("unknown programme shows the not-found page and is hidden from search", async ({ page }) => {
  await page.goto("/programmes/not-a-real-programme");
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  await expect(page.getByRole("link", { name: /programmes/i }).first()).toBeVisible();
});
