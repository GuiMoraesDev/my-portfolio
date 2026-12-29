import { defineConfig, devices } from "@playwright/test";

const PORT = 4310;
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./src/tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    trace: "on-first-retry",
    baseURL: BASE_URL,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
    {
      name: "mobile_chrome",
      use: { ...devices["Galaxy S8"] },
    },
    {
      name: "mobile_safari",
      use: { ...devices["iPhone 14"] },
    },
    {
      name: "tablet_safari",
      use: { ...devices["iPad Pro 11 landscape"] },
    },
  ],
  webServer: {
    command: `npm run build && npm run start -- -p ${PORT}`,
    url: BASE_URL,
    timeout: 180_000,
    env: {
      NEXT_PUBLIC_VERCEL_ENV: "preview",
      NEXT_PUBLIC_POSTHOG_KEY: "test",
      SENTRY_AUTH_TOKEN: "",
    },
  },
});
