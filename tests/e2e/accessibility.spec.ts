import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { publicPages } from "./helpers";

// Automated accessibility check (WCAG 2.2 AA rules) on every page, on desktop and mobile.
// Automated tools catch roughly a third of issues; the keyboard tests in navigation.spec.ts add more.
for (const path of publicPages) {
  test(`accessibility: ${path}`, async ({ page }) => {
    await page.goto(path);
    // Show content that normally fades in on scroll, so it is checked in its final state.
    await page.addStyleTag({ content: ".reveal{opacity:1!important;transform:none!important;transition:none!important}" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const summary = results.violations.map(
      (v) => `${v.id} (${v.impact}): ${v.help} → ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`,
    );
    expect(summary).toEqual([]);
  });
}
