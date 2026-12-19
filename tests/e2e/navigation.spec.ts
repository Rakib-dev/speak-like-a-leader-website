import { expect, test } from "@playwright/test";

test.describe("desktop navigation", () => {
  test.skip(({ isMobile }) => isMobile, "desktop only");

  test("main menu reaches every section", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: /main/i });
    for (const [label, path] of [
      ["About", "/about"],
      ["Corporate Training", "/corporate-training"],
      ["Resources", "/resources"],
      ["Contact", "/contact"],
    ] as const) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(path);
      await expect(nav.getByRole("link", { name: label, exact: true })).toHaveAttribute("aria-current", "page");
    }
  });

  test("programmes dropdown works with mouse and keyboard", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: /programmes/i }).first();
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();

    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("link", { name: "Communicate to Lead" }).first().click();
    await expect(page).toHaveURL("/programmes/communicate-to-lead");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("skip link jumps to the main content", async ({ page }) => {
    await page.goto("/about");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to main content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });

  test("keyboard focus is always visible", async ({ page }) => {
    await page.goto("/");
    for (let i = 0; i < 25; i++) {
      await page.keyboard.press("Tab");
      const outline = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement;
        const s = getComputedStyle(el);
        const after = getComputedStyle(el, "::after");
        return s.outlineStyle !== "none" || after.outlineStyle !== "none" || s.boxShadow !== "none";
      });
      expect(outline, `focus ring on tab stop ${i + 1}`).toBe(true);
    }
  });
});

test.describe("mobile navigation", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("menu opens, traps nothing, and closes on Escape and on navigation", async ({ page }) => {
    await page.goto("/");
    const open = page.getByRole("button", { name: /menu/i });
    await open.click();
    await expect(open).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(open).toHaveAttribute("aria-expanded", "false");

    await open.click();
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL("/about");
    await expect(open).toHaveAttribute("aria-expanded", "false");
  });

  test("bottom action bar offers an enquiry link", async ({ page }) => {
    await page.goto("/about");
    const enquire = page.getByRole("link", { name: /enquire/i }).last();
    await expect(enquire).toBeVisible();
    await enquire.click();
    await expect(page).toHaveURL(/contact|enquire/);
  });
});
