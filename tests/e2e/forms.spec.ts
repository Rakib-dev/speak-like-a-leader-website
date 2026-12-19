import { expect, test } from "@playwright/test";
import { marker, sent, visitor } from "./helpers";

// A person takes a few seconds to fill a form; the site ignores anything faster than 2s as a bot.
const humanPause = (page: import("@playwright/test").Page) => page.waitForTimeout(2100);

test.beforeEach(async ({ page }) => {
  await page.setExtraHTTPHeaders(visitor());
});

test("contact form delivers a readable email with reply-to set", async ({ page, request }) => {
  const id = marker("contact");
  await page.goto("/contact");
  await page.getByLabel("Full name").fill("Test Visitor");
  await page.getByLabel("Email", { exact: false }).first().fill("visitor@example.com");
  await page.getByLabel("I am a…").selectOption("student");
  await page.getByLabel("I'm interested in").selectOption("communicate-to-lead");
  await page.getByLabel("Message").fill(`Hello ${id}`);
  await page.getByRole("checkbox", { name: /I agree/ }).check();
  await humanPause(page);
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByText("Your message has been sent")).toBeVisible();
  const [mail] = await sent(request, id);
  expect(mail.path).toBe("/emails");
  expect(mail.body.reply_to).toBe("visitor@example.com");
  expect(mail.body.subject).toBe("New enquiry: Communicate to Lead from Test Visitor");
  expect(mail.body.text).toContain("Describes themselves as: Student");
});

test("programme page enquiry pre-selects that programme", async ({ page }) => {
  await page.goto("/programmes/speak-with-confidence#enquire");
  await expect(page.locator('#enquire select[name="interest"]')).toHaveValue("speak-with-confidence");
});

test("corporate enquiry includes the chosen training areas", async ({ page, request }) => {
  const id = marker("corp");
  await page.goto("/corporate-training#enquire");
  const form = page.locator("form", { has: page.locator('[name="organisation"]') });
  await form.getByLabel("Full name").fill("Corp Visitor");
  await form.getByLabel("Job title").fill("L&D Manager");
  await form.getByLabel("Organisation").fill(id);
  await form.getByLabel("Work email").fill("corp@example.com");
  await form.locator('select[name="teamSize"]').selectOption("26-50");
  await form.locator('input[name="areas"][value="meetings"]').check();
  await form.locator('input[name="areas"][value="executive-presence"]').check();
  await form.locator('textarea[name="message"]').fill("We would like a workshop.");
  await form.getByRole("checkbox", { name: /I agree/ }).check();
  await humanPause(page);
  await form.getByRole("button", { name: /send|enquiry/i }).click();

  await expect(page.getByText("Your enquiry has been received")).toBeVisible();
  const [mail] = await sent(request, id);
  expect(mail.body.text).toContain("Areas: Effective meetings, Executive presence");
  expect(mail.body.text).toContain("Participants: 26–50 people");
});

test("newsletter sign-up reaches the newsletter service", async ({ page, request }) => {
  const email = `${marker("news")}@example.com`;
  await page.goto("/");
  await page.getByLabel("Email address").fill(email);
  await humanPause(page);
  await page.getByRole("button", { name: "Subscribe" }).click();
  await expect(page.getByText("Thank you for subscribing")).toBeVisible();
  const [entry] = await sent(request, email);
  expect(entry.path).toBe("/api/subscribers");
});

test("server-side errors appear next to the field and focus it", async ({ page }) => {
  await page.goto("/contact");
  await page.locator("form").first().evaluate((f) => f.setAttribute("novalidate", ""));
  await page.getByLabel("Phone / WhatsApp").fill("call me maybe");
  await humanPause(page);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please check the highlighted fields.")).toBeVisible();
  await expect(page.getByText("Please use only numbers")).toBeVisible();
  await expect(page.getByLabel("Full name")).toBeFocused();
  await expect(page.getByLabel("Phone / WhatsApp")).toHaveAttribute("aria-invalid", "true");
});

test("visitors are told honestly when sending fails", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Full name").fill("Failure Test");
  await page.getByLabel("Email", { exact: false }).first().fill("visitor@example.com");
  await page.getByLabel("I am a…").selectOption("other");
  await page.getByLabel("I'm interested in").selectOption("general");
  await page.getByLabel("Message").fill("simulate-failure");
  await page.getByRole("checkbox", { name: /I agree/ }).check();
  await humanPause(page);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("we couldn't send your message")).toBeVisible();
  await expect(page.getByLabel("Message")).toHaveValue("simulate-failure"); // their text isn't lost
});

test.describe("spam protection (API)", () => {
  test.skip(({ isMobile }) => isMobile, "server behaviour, run once");
  const valid = (extra: object) => ({
    name: "Bot",
    email: "bot@example.com",
    role: "other",
    interest: "general",
    message: "hello",
    consent: "yes",
    elapsedMs: 5000,
    ...extra,
  });

  test("hidden trap field: looks successful, nothing is sent", async ({ request }) => {
    const id = marker("honeypot");
    const res = await request.post("/api/contact", { headers: visitor(), data: valid({ message: id, website: "x" }) });
    expect(res.status()).toBe(200);
    expect(await sent(request, id)).toHaveLength(0);
  });

  test("instant submission: looks successful, nothing is sent", async ({ request }) => {
    const id = marker("fast");
    const res = await request.post("/api/contact", { headers: visitor(), data: valid({ message: id, elapsedMs: 200 }) });
    expect(res.status()).toBe(200);
    expect(await sent(request, id)).toHaveLength(0);
  });

  test("more than 5 submissions in 10 minutes are refused", async ({ request }) => {
    const headers = visitor();
    const codes = [];
    for (let i = 0; i < 7; i++) codes.push((await request.post("/api/subscribe", { headers, data: { email: "x" } })).status());
    expect(codes.slice(0, 5).every((c) => c === 422)).toBe(true);
    expect(codes.slice(5)).toEqual([429, 429]);
  });

  test("invalid choices are rejected", async ({ request }) => {
    const res = await request.post("/api/corporate", {
      headers: visitor(),
      data: { name: "A", jobTitle: "B", organisation: "C", email: "a@b.co", teamSize: "huge", areas: ["x"], message: "m", consent: "yes" },
    });
    expect(res.status()).toBe(422);
    const body = await res.json();
    expect(Object.keys(body.errors)).toEqual(expect.arrayContaining(["teamSize", "areas"]));
  });

  test("only POST is accepted", async ({ request }) => {
    expect((await request.get("/api/contact")).status()).toBe(405);
  });
});
