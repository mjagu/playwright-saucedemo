import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

// Local dev: load BASE_URL (and any future secrets) from .env.
// CI: env vars are set directly by the pipeline, so there's no .env file to load.
if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Firefox crashed on launch on macOS 27 ("sandbox_extension_issue_file_to_process
    // failed ... Operation not permitted"). Fixed after updating to Playwright 1.66.1
    // and running `npx playwright install` (2026-12-22).
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
