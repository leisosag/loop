import { test, expect } from '@playwright/test';

test('home page loads and shows the setup check', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Loop — project setup' }),
  ).toBeVisible();
  await expect(page.getByTestId('primevue-button')).toBeVisible();
});
