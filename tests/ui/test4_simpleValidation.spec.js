const { test, expect } = require('@playwright/test');

test('Verify Text Box page loaded correctly', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  // 1. URL validation (routing check)
  await expect(page).toHaveURL(/text-box/);

  // 2. Functional readiness check (most stable element)
  const fullNameInput = page.locator('#userName');

  await expect(fullNameInput).toBeVisible();
});
