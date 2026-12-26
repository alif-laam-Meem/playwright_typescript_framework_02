import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  fullyParallel: true,
  //workers: 2,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { outputFolder: 'reports/html', open: 'never' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test', // attribute used by saucedemo.com
    trace: 'retain-on-failure',
    //trace: 'on',
    screenshot: 'only-on-failure',
    //launchOptions:{slowMo: 1000},
  },
  projects: [
    // Logs in once and saves the session for the ui project.
    { name: 'setup', testDir: './scripts', testMatch: 'auth.setup.ts' },
    {
      name: 'api',
      testMatch: 'api.spec.ts',
      use: { baseURL: 'https://jsonplaceholder.typicode.com' },
    },
    {
      name: 'ui',
      testIgnore: 'api.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json', // written by scripts/auth.setup.ts
      },
      dependencies: ['setup'],
    },
    {
      name: 'firefox',
      testIgnore: 'api.spec.ts',
      use: {
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },

  ],
});
