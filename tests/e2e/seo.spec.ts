import { expect, test } from "@playwright/test";
import { publicPages } from "./helpers";

test.skip(({ isMobile }) => isMobile, "same output on every device");

test("robots.txt allows the site and points to the sitemap", async ({ request }) => {
  const txt = await (await request.get("/robots.txt")).text();
  expect(txt).toContain("Allow: /");
  expect(txt).toContain("Disallow: /api/");
  expect(txt).toMatch(/Sitemap: .*\/sitemap\.xml/);
});

test("sitemap lists every public page (testimonials only once there are some)", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const expected = publicPages.filter((p) => p !== "/testimonials");
  expect(listed.sort()).toEqual(expected.sort());
});

test("titles are unique and every page has complete sharing details", async ({ page }) => {
  const titles = new Set<string>();
  for (const path of publicPages) {
    await page.goto(path);
    const title = await page.title();
    expect(titles.has(title), `duplicate title: ${title}`).toBe(false);
    titles.add(title);
    const meta = (p: string) => page.locator(`meta[property="${p}"], meta[name="${p}"]`).first().getAttribute("content");
    expect(await meta("og:title")).toBe(title);
    expect(await meta("og:url")).toMatch(new RegExp(`${path === "/" ? "" : path}$`));
    expect(await meta("og:image")).toMatch(/opengraph-image$/);
    expect(await meta("twitter:card")).toBe("summary_large_image");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https?:\/\//);
  }
});

test("share images and icons are real PNG images", async ({ request }) => {
  for (const path of ["/opengraph-image", "/programmes/communicate-to-lead/opengraph-image", "/resources/feedback-that-helps/opengraph-image", "/icon", "/apple-icon"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["content-type"]).toBe("image/png");
  }
});

test("structured data is valid JSON and matches the page type", async ({ page }) => {
  const expectTypes: Record<string, string[]> = {
    "/": ["EducationalOrganization", "WebSite"],
    "/about": ["Person", "BreadcrumbList"],
    "/programmes/communicate-to-lead": ["Course", "BreadcrumbList"],
    "/resources/feedback-that-helps": ["Article", "BreadcrumbList"],
  };
  for (const [path, types] of Object.entries(expectTypes)) {
    await page.goto(path);
    const blocks = await page.$$eval('script[type="application/ld+json"]', (s) => s.map((x) => x.textContent ?? ""));
    const found = blocks.flatMap((b) => {
      const j = JSON.parse(b);
      return (j["@graph"] ?? [j]).map((n: { "@type": string }) => n["@type"]);
    });
    expect(found, path).toEqual(expect.arrayContaining(types));
  }
});
