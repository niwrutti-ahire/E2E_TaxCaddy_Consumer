// @ts-check
const { defineConfig } = require('@playwright/test');
//const dotenv = require('dotenv');
const path = require('path');

// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  retries: 2,
  workers: 2,

  reporter: [
    ['html'],
    ['allure-playwright', { outputFolder: 'allure-results' }]
    
    
  ],
  // reporter: 'html',

  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    trace: 'retain-on-failure',
    viewport: null, // Uses full screen size
    launchOptions: {
      args: ["--start-maximized"],
    },

  },

  projects: [
    // All tests share a logged-in browser context created once per worker
    // by the `authedPage` worker fixture in tests/utils/auth.js
    { name: 'chromium' },
  ],
});

module.exports = config;
