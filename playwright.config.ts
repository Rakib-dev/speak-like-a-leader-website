import { defineConfig, devices } from "@playwright/test";

/*
 * End-to-end tests: they start the built site and use it in a real browser, like a visitor.
 * Run with:  npm run test:e2e   (builds the site first)
 * The email and newsletter services are replaced by a local stand-in (tests/e2e/mock-provider.mjs),
 * so no real emails are sent and no keys are needed. The keys below are fake placeholders.
 */
const PORT = 3100;
const MOCK_PORT = 3201;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, trace: "off" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: [
    {
      command: `node tests/e2e/mock-provider.mjs ${MOCK_PORT}`,
      port: MOCK_PORT,
      reuseExistingServer: false,
    },
    {
      command: `npx next start -p ${PORT}`,
      port: PORT,
      reuseExistingServer: false,
      env: {
        RESEND_API_KEY: "test-placeholder",
        RESEND_API_URL: `http://localhost:${MOCK_PORT}`,
        CONTACT_TO_EMAIL: "owner@example.com",
        CONTACT_FROM_EMAIL: "Website <site@example.com>",
        MAILERLITE_API_KEY: "test-placeholder",
        MAILERLITE_API_URL: `http://localhost:${MOCK_PORT}`,
      },
    },
  ],
});
