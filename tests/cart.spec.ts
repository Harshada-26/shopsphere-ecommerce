import { test, expect } from '@playwright/test';

test('Add product to cart', async ({ page }) => {
  await page.goto('http://localhost:4200/products');

  await page.locator('text=Add to Cart').first().click();

  page.on('dialog', async (dialog) => {
    await dialog.accept();
  });

  await page.goto('http://localhost:4200/cart');

  await expect(page.locator('body')).toContainText('₹');
});
