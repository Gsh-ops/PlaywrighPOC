const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/HomePage');

test('Open DemoQA home page and verify title', async ({ page }) => {
  const home = new HomePage(page);

  await home.open();

  const title = await home.getTitle();
  expect(title).toContain('DEMOQA');
});
