import { test, expect } from '@playwright/test';

test('Dark mode toggle works', async ({ page }) => {
  await page.goto('http://localhost:4200');

  await page.locator('button:has-text("🌙")').click();

  const bodyClass = await page.locator('body').getAttribute('class');

  expect(bodyClass).toContain('dark-mode');
});
