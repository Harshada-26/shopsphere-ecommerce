import { test, expect } from '@playwright/test';

test('Search products', async ({ page }) => {
  await page.goto('http://localhost:4200/products');

  await page.fill('input[placeholder="Search products..."]', 'Laptop');

  await expect(page.locator('.card-title')).toContainText('Laptop');
});
