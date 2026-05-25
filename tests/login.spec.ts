import { test, expect } from '@playwright/test';

test('Login page loads', async ({ page }) => {
  await page.goto('http://localhost:4200/login');

  await expect(page.locator('h2')).toContainText('Login');
});
