const { defineConfig } = require('@playwright/test');
const { getSettings } = require('./utils/configReader');

const settings = getSettings();

module.exports = defineConfig({
  testDir: './tests',

  fullyParallel: settings.executionMode === 'parallel',

  workers: settings.executionMode === 'parallel'
    ? settings.workers
    : 1,

  use: {
    browserName: 'chromium',
    headless: settings.headless,
     viewport: { width: 1920, height: 1080 },
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  launchOptions: {
    args: ['--disable-notifications', '--disable-extensions']
  }

  },

  reporter: [['html', { open: 'never' }]]
});
