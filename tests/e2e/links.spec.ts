import { expect, test } from "@playwright/test";
import { publicPages } from "./helpers";

// Follows every link on every page: internal pages must exist, and "#section" links must
// point at a real section. Runs once (desktop) because the links are the same on mobile.
test("no broken internal links or anchors", async ({ page, request }, info) => {
  test.skip(info.project.name !== "desktop", "same links on every device");
  test.setTimeout(120_000);
  const checked = new Map<string, number>();
  const problems: string[] = [];

  for (const path of publicPages) {
    await page.goto(path);
    const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")!));
    for (const href of new Set(hrefs)) {
      if (/^(mailto:|tel:|https?:)/.test(href)) continue;
      const url = new URL(href, `http://localhost${path}`);
      const target = url.pathname;
      if (!checked.has(target)) checked.set(target, (await request.get(target)).status());
      if (checked.get(target) !== 200) problems.push(`${path} → ${href} (${checked.get(target)})`);
      if (url.hash) {
        const id = decodeURIComponent(url.hash.slice(1));
        const html = target === path ? await page.content() : await (await request.get(target)).text();
        if (!html.includes(`id="${id}"`)) problems.push(`${path} → ${href} (missing #${id})`);
      }
    }
  }
  expect(problems).toEqual([]);
});

test("external links open safely in a new tab", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "same links on every device");
  for (const path of publicPages) {
    await page.goto(path);
    const unsafe = await page.$$eval('a[href^="http"]', (as) =>
      as
        .filter((a) => !a.getAttribute("href")!.startsWith(location.origin))
        .filter((a) => a.getAttribute("target") !== "_blank" || !/noopener|noreferrer/.test(a.getAttribute("rel") ?? ""))
        .map((a) => a.getAttribute("href")),
    );
    expect(unsafe, `on ${path}`).toEqual([]);
  }
});
